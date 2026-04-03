package com.talentai.portal.service;

import com.talentai.portal.dto.JobRequest;
import com.talentai.portal.model.Job;
import com.talentai.portal.model.User;
import com.talentai.portal.repository.JobRepository;
import com.talentai.portal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class JobService {

    private final JobRepository  jobRepository;
    private final UserRepository userRepository;

    // ── Public: list & search ─────────────────────────────────────────────────
    public List<Job> getAllActiveJobs() {
        return jobRepository.findByActiveTrue();
    }

    public Job getById(String id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));
    }

    public List<Job> search(String keyword, String type) {
        if (keyword != null && !keyword.isBlank()) {
            List<Job> results = jobRepository.searchByKeyword(keyword);
            if (type != null && !type.isBlank()) {
                return results.stream()
                        .filter(j -> j.getType() != null &&
                                j.getType().equalsIgnoreCase(type))
                        .toList();
            }
            return results;
        }
        if (type != null && !type.isBlank()) {
            return jobRepository.findByTypeLike(type);
        }
        return getAllActiveJobs();
    }

    // ── Recruiter: CRUD ───────────────────────────────────────────────────────
    public Job createJob(JobRequest request, String recruiterEmail) {
        User recruiter = userRepository.findByEmail(recruiterEmail)
                .orElseThrow(() -> new RuntimeException("Recruiter not found"));

        Job job = Job.builder()
                .title(request.getTitle())
                .company(request.getCompany() != null
                        ? request.getCompany()
                        : (recruiter.getCompanyName() != null
                                ? recruiter.getCompanyName() : "Unknown"))
                .location(request.getLocation())
                .type(request.getType())
                .salary(request.getSalary())
                .description(request.getDescription())
                .skills(request.getSkills())
                .experience(request.getExperience())
                .recruiterId(recruiter.getId())
                .build();

        Job saved = jobRepository.save(job);
        log.info("Job created: '{}' by {}", saved.getTitle(), recruiterEmail);
        return saved;
    }

    public Job updateJob(String jobId, JobRequest request, String recruiterEmail) {
        Job job = getById(jobId);
        assertOwnership(job, recruiterEmail);

        if (request.getTitle()       != null) job.setTitle(request.getTitle());
        if (request.getCompany()     != null) job.setCompany(request.getCompany());
        if (request.getLocation()    != null) job.setLocation(request.getLocation());
        if (request.getType()        != null) job.setType(request.getType());
        if (request.getSalary()      != null) job.setSalary(request.getSalary());
        if (request.getDescription() != null) job.setDescription(request.getDescription());
        if (request.getSkills()      != null) job.setSkills(request.getSkills());
        if (request.getExperience()  != null) job.setExperience(request.getExperience());

        return jobRepository.save(job);
    }

    public void deleteJob(String jobId, String recruiterEmail) {
        Job job = getById(jobId);
        assertOwnership(job, recruiterEmail);
        job.setActive(false); // soft delete
        jobRepository.save(job);
        log.info("Job soft-deleted: '{}' by {}", job.getTitle(), recruiterEmail);
    }

    public List<Job> getRecruiterJobs(String recruiterEmail) {
        User recruiter = userRepository.findByEmail(recruiterEmail)
                .orElseThrow(() -> new RuntimeException("Recruiter not found"));
        return jobRepository.findByRecruiterIdAndActiveTrue(recruiter.getId());
    }

    // ── Admin ─────────────────────────────────────────────────────────────────
    public void adminDeleteJob(String jobId) {
        Job job = getById(jobId);
        job.setActive(false);
        jobRepository.save(job);
    }

    // ── Helper ────────────────────────────────────────────────────────────────
    private void assertOwnership(Job job, String recruiterEmail) {
        User recruiter = userRepository.findByEmail(recruiterEmail)
                .orElseThrow(() -> new RuntimeException("Recruiter not found"));
        if (!job.getRecruiterId().equals(recruiter.getId())) {
            throw new RuntimeException("You are not authorized to modify this job");
        }
    }
}
