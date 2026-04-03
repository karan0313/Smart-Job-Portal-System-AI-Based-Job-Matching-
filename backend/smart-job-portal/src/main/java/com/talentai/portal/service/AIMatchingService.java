package com.talentai.portal.service;

import com.talentai.portal.dto.JobMatchDTO;
import com.talentai.portal.model.Job;
import com.talentai.portal.model.User;
import com.talentai.portal.repository.JobRepository;
import com.talentai.portal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@Slf4j
@Service
@RequiredArgsConstructor
public class AIMatchingService {

    private final UserRepository userRepository;
    private final JobRepository  jobRepository;

    // ── Scoring weights (must sum to 1.0) ─────────────────────────────────────
    private static final double SKILL_WEIGHT      = 0.60;
    private static final double EXPERIENCE_WEIGHT = 0.25;
    private static final double KEYWORD_WEIGHT    = 0.15;

    // ── Minimum match threshold to include in results ─────────────────────────
    private static final double MIN_MATCH_THRESHOLD = 30.0;

    // ── Common English stop words to ignore in keyword matching ───────────────
    private static final Set<String> STOP_WORDS = Set.of(
            "with", "that", "this", "have", "from", "they", "will", "your",
            "what", "when", "make", "like", "time", "just", "know", "take",
            "into", "year", "good", "some", "could", "about", "their", "there",
            "which", "would", "other", "after", "first", "well", "also", "more",
            "very", "than", "then", "only", "most", "over", "such", "both"
    );

    // ─────────────────────────────────────────────────────────────────────────
    // Public API
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * Returns all active jobs sorted by match score for the authenticated seeker.
     * Jobs below MIN_MATCH_THRESHOLD are excluded.
     */
    public List<JobMatchDTO> getMatchedJobs(String seekerEmail) {
        User seeker = userRepository.findByEmail(seekerEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Job> allJobs = jobRepository.findByActiveTrue();

        return allJobs.stream()
                .map(job -> buildMatchDTO(seeker, job))
                .filter(dto -> dto.getMatchScore() >= MIN_MATCH_THRESHOLD)
                .sorted(Comparator.comparingDouble(JobMatchDTO::getMatchScore).reversed())
                .collect(Collectors.toList());
    }

    /**
     * Computes a single match score between a seeker email and a job.
     * Used by ApplicationService when saving an application.
     */
    public double computeMatchScore(String seekerEmail, Job job) {
        return userRepository.findByEmail(seekerEmail)
                .map(seeker -> computeScore(seeker, job))
                .orElse(0.0);
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Private helpers
    // ─────────────────────────────────────────────────────────────────────────

    private JobMatchDTO buildMatchDTO(User seeker, Job job) {
        List<String> seekerSkills = Optional.ofNullable(seeker.getSkills())
                .orElse(Collections.emptyList());
        List<String> jobSkills    = Optional.ofNullable(job.getSkills())
                .orElse(Collections.emptyList());

        long matchedCount = seekerSkills.stream()
                .map(String::toLowerCase)
                .filter(s -> jobSkills.stream()
                        .map(String::toLowerCase)
                        .anyMatch(s::equals))
                .count();

        double score = computeScore(seeker, job);

        return new JobMatchDTO(job, score, (int) matchedCount, jobSkills.size());
    }

    /**
     * Weighted composite score:
     *   60% skill overlap  (Jaccard similarity)
     *   25% experience fit
     *   15% keyword overlap (bio vs job description)
     */
    private double computeScore(User seeker, Job job) {
        double skillScore  = skillOverlapScore(seeker.getSkills(), job.getSkills());
        double expScore    = experienceScore(seeker.getExperience(), job.getExperience());
        double kwScore     = keywordScore(seeker.getBio(), job.getDescription());

        double raw = (skillScore * SKILL_WEIGHT)
                   + (expScore   * EXPERIENCE_WEIGHT)
                   + (kwScore    * KEYWORD_WEIGHT);

        // Round to 2 decimal places
        return Math.round(raw * 100.0) / 100.0;
    }

    // ── 1. Skill overlap — Jaccard similarity ─────────────────────────────────
    private double skillOverlapScore(List<String> seekerSkills, List<String> jobSkills) {
        if (isEmpty(seekerSkills) || isEmpty(jobSkills)) return 0.0;

        Set<String> s = toLowerSet(seekerSkills);
        Set<String> j = toLowerSet(jobSkills);

        long intersection = s.stream().filter(j::contains).count();
        long union        = Stream.concat(s.stream(), j.stream())
                                  .collect(Collectors.toSet()).size();

        return union == 0 ? 0.0 : (double) intersection / union * 100.0;
    }

    // ── 2. Experience level fit ───────────────────────────────────────────────
    private double experienceScore(String seekerExp, String jobExp) {
        if (seekerExp == null || jobExp == null) return 50.0; // neutral when missing

        int seekerYears   = extractYears(seekerExp);
        int requiredYears = extractYears(jobExp);

        if (seekerYears >= requiredYears)           return 100.0;
        if (seekerYears == requiredYears - 1)       return 75.0;
        if (seekerYears == requiredYears - 2)       return 50.0;
        return 25.0;
    }

    private int extractYears(String exp) {
        if (exp == null) return 0;
        Matcher m = Pattern.compile("(\\d+)").matcher(exp);
        return m.find() ? Integer.parseInt(m.group(1)) : 0;
    }

    // ── 3. Keyword overlap — bio vs job description ───────────────────────────
    private double keywordScore(String bio, String description) {
        if (bio == null || description == null) return 0.0;

        Set<String> bioWords  = tokenize(bio);
        Set<String> descWords = tokenize(description);

        if (descWords.isEmpty()) return 0.0;

        long matches = bioWords.stream().filter(descWords::contains).count();
        return Math.min((double) matches / descWords.size() * 100.0, 100.0);
    }

    private Set<String> tokenize(String text) {
        return Arrays.stream(
                text.toLowerCase()
                    .replaceAll("[^a-z0-9 ]", " ")
                    .trim()
                    .split("\\s+"))
                .filter(w -> w.length() > 3)
                .filter(w -> !STOP_WORDS.contains(w))
                .collect(Collectors.toSet());
    }

    // ── Utilities ─────────────────────────────────────────────────────────────
    private boolean isEmpty(List<String> list) {
        return list == null || list.isEmpty();
    }

    private Set<String> toLowerSet(List<String> list) {
        return list.stream()
                   .map(String::toLowerCase)
                   .collect(Collectors.toSet());
    }
}
