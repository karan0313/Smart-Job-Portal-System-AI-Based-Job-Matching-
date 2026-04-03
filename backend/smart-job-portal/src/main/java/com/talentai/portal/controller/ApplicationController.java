package com.talentai.portal.controller;

import com.talentai.portal.dto.ApplicationRequest;
import com.talentai.portal.model.Application;
import com.talentai.portal.service.ApplicationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationController {

    private final ApplicationService applicationService;

    /**
     * POST /api/applications
     * SEEKER — submit a job application.
     */
    @PostMapping
    @PreAuthorize("hasRole('SEEKER')")
    public ResponseEntity<Application> apply(
            @Valid @RequestBody ApplicationRequest request,
            Authentication auth) {
        return ResponseEntity.ok(applicationService.apply(request, auth.getName()));
    }

    /**
     * GET /api/applications/my
     * SEEKER — list all of my applications.
     */
    @GetMapping("/my")
    @PreAuthorize("hasRole('SEEKER')")
    public ResponseEntity<List<Application>> myApplications(Authentication auth) {
        return ResponseEntity.ok(
                applicationService.getSeekerApplications(auth.getName()));
    }

    /**
     * GET /api/applications/job/{jobId}
     * RECRUITER — list applicants for a job, ordered by AI match score desc.
     */
    @GetMapping("/job/{jobId}")
    @PreAuthorize("hasRole('RECRUITER')")
    public ResponseEntity<List<Application>> jobApplications(
            @PathVariable String jobId,
            Authentication auth) {
        return ResponseEntity.ok(
                applicationService.getJobApplications(jobId, auth.getName()));
    }

    /**
     * PATCH /api/applications/{id}/status?status=SHORTLISTED
     * RECRUITER — update application status (PENDING | SHORTLISTED | REJECTED | HIRED).
     */
    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('RECRUITER')")
    public ResponseEntity<Application> updateStatus(
            @PathVariable String id,
            @RequestParam String status,
            Authentication auth) {
        return ResponseEntity.ok(
                applicationService.updateStatus(id, status, auth.getName()));
    }
}
