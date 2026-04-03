package com.talentai.portal.controller;

import com.talentai.portal.dto.*;
import com.talentai.portal.model.Job;
import com.talentai.portal.service.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
public class JobController {

    private final JobService        jobService;
    private final AIMatchingService aiMatchingService;

    /**
     * GET /api/jobs
     * Public — list all active jobs with optional search/filter.
     */
    @GetMapping
    public ResponseEntity<List<Job>> getAllJobs(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String type) {
        return ResponseEntity.ok(jobService.search(keyword, type));
    }

    /**
     * GET /api/jobs/{id}
     * Public — get single job.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Job> getJob(@PathVariable String id) {
        return ResponseEntity.ok(jobService.getById(id));
    }

    /**
     * GET /api/jobs/matches
     * SEEKER — returns jobs ranked by AI match score.
     */
    @GetMapping("/matches")
    @PreAuthorize("hasRole('SEEKER')")
    public ResponseEntity<List<JobMatchDTO>> getMatches(Authentication auth) {
        return ResponseEntity.ok(aiMatchingService.getMatchedJobs(auth.getName()));
    }

    /**
     * GET /api/jobs/my
     * RECRUITER — list recruiter's own job postings.
     */
    @GetMapping("/my")
    @PreAuthorize("hasRole('RECRUITER')")
    public ResponseEntity<List<Job>> getMyJobs(Authentication auth) {
        return ResponseEntity.ok(jobService.getRecruiterJobs(auth.getName()));
    }

    /**
     * POST /api/jobs
     * RECRUITER — create a new job posting.
     */
    @PostMapping
    @PreAuthorize("hasRole('RECRUITER')")
    public ResponseEntity<Job> createJob(
            @Valid @RequestBody JobRequest request,
            Authentication auth) {
        return ResponseEntity.ok(jobService.createJob(request, auth.getName()));
    }

    /**
     * PUT /api/jobs/{id}
     * RECRUITER — update own job posting.
     */
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('RECRUITER')")
    public ResponseEntity<Job> updateJob(
            @PathVariable String id,
            @RequestBody JobRequest request,
            Authentication auth) {
        return ResponseEntity.ok(jobService.updateJob(id, request, auth.getName()));
    }

    /**
     * DELETE /api/jobs/{id}
     * RECRUITER — soft-delete own job posting.
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('RECRUITER')")
    public ResponseEntity<Void> deleteJob(
            @PathVariable String id,
            Authentication auth) {
        jobService.deleteJob(id, auth.getName());
        return ResponseEntity.noContent().build();
    }
}
