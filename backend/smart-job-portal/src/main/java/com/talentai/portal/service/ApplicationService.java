package com.talentai.portal.service;

import com.talentai.portal.dto.ApplicationRequest;
import com.talentai.portal.model.*;
import com.talentai.portal.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final JobRepository         jobRepository;
    private final UserRepository        userRepository;
    private final AIMatchingService     aiMatchingService;

    // ── Seeker: apply ─────────────────────────────────────────────────────────
    public Application apply(ApplicationRequest request, String seekerEmail) {
        User seeker = userRepository.findByEmail(seekerEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Job job = jobRepository.findById(request.getJobId())
                .orElseThrow(() -> new RuntimeException("Job not found"));

        if (!job.isActive()) {
            throw new IllegalArgumentException("This job is no longer active");
        }

        if (applicationRepository.existsByJobIdAndSeekerId(job.getId(), seeker.getId())) {
            throw new IllegalArgumentException("You have already applied for this job");
        }

        double matchScore = aiMatchingService.computeMatchScore(seekerEmail, job);

        Application application = Application.builder()
                .jobId(job.getId())
                .seekerId(seeker.getId())
                .coverLetter(request.getCoverLetter())
                .status(ApplicationStatus.PENDING)
                .matchScore(matchScore)
                .build();

        Application saved = applicationRepository.save(application);
        log.info("Application submitted: seeker={} job={} score={}",
                seekerEmail, job.getTitle(), matchScore);
        return saved;
    }

    // ── Seeker: view my applications ──────────────────────────────────────────
    public List<Application> getSeekerApplications(String seekerEmail) {
        User seeker = userRepository.findByEmail(seekerEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return applicationRepository.findBySeekerId(seeker.getId());
    }

    // ── Recruiter: view applicants for a job (sorted by AI score) ────────────
    public List<Application> getJobApplications(String jobId, String recruiterEmail) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        User recruiter = userRepository.findByEmail(recruiterEmail)
                .orElseThrow(() -> new RuntimeException("Recruiter not found"));

        if (!job.getRecruiterId().equals(recruiter.getId())) {
            throw new RuntimeException("Unauthorized");
        }

        return applicationRepository.findByJobIdOrderByMatchScoreDesc(jobId);
    }

    // ── Recruiter: update application status ─────────────────────────────────
    public Application updateStatus(String applicationId,
                                    String newStatus,
                                    String recruiterEmail) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        // Validate recruiter owns the job
        Job job = jobRepository.findById(application.getJobId())
                .orElseThrow(() -> new RuntimeException("Job not found"));
        User recruiter = userRepository.findByEmail(recruiterEmail)
                .orElseThrow(() -> new RuntimeException("Recruiter not found"));

        if (!job.getRecruiterId().equals(recruiter.getId())) {
            throw new RuntimeException("Unauthorized");
        }

        ApplicationStatus status;
        try {
            status = ApplicationStatus.valueOf(newStatus.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException(
                    "Invalid status. Use: PENDING, SHORTLISTED, REJECTED, HIRED");
        }

        application.setStatus(status);
        log.info("Application {} status → {}", applicationId, status);
        return applicationRepository.save(application);
    }

    // ── Admin: view all ───────────────────────────────────────────────────────
    public List<Application> getAllApplications() {
        return applicationRepository.findAll();
    }
}
