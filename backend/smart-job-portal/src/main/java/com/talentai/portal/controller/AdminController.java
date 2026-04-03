package com.talentai.portal.controller;

import com.talentai.portal.dto.AnalyticsResponse;
import com.talentai.portal.model.*;
import com.talentai.portal.repository.*;
import com.talentai.portal.service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final UserService           userService;
    private final JobService            jobService;
    private final ApplicationService    applicationService;
    private final UserRepository        userRepository;
    private final JobRepository         jobRepository;
    private final ApplicationRepository applicationRepository;

    // ── Analytics ─────────────────────────────────────────────────────────────

    /**
     * GET /api/admin/analytics
     * Returns platform-wide statistics.
     */
    @GetMapping("/analytics")
    public ResponseEntity<AnalyticsResponse> getAnalytics() {
        AnalyticsResponse analytics = AnalyticsResponse.builder()
                .totalUsers(userRepository.count())
                .totalSeekers(userRepository.countByRole(Role.SEEKER))
                .totalRecruiters(userRepository.countByRole(Role.RECRUITER))
                .totalJobs(jobRepository.count())
                .activeJobs(jobRepository.countByActiveTrue())
                .totalApplications(applicationRepository.count())
                .pendingApplications(
                        applicationRepository.countByStatus(ApplicationStatus.PENDING))
                .shortlistedApplications(
                        applicationRepository.countByStatus(ApplicationStatus.SHORTLISTED))
                .hiredApplications(
                        applicationRepository.countByStatus(ApplicationStatus.HIRED))
                .build();

        return ResponseEntity.ok(analytics);
    }

    // ── User management ───────────────────────────────────────────────────────

    /**
     * GET /api/admin/users
     */
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userService.getAllUsers();
        users.forEach(u -> u.setPassword(null)); // strip passwords
        return ResponseEntity.ok(users);
    }

    /**
     * GET /api/admin/users?role=SEEKER
     */
    @GetMapping("/users/role/{role}")
    public ResponseEntity<List<User>> getUsersByRole(@PathVariable String role) {
        List<User> users = userService.getUsersByRole(role);
        users.forEach(u -> u.setPassword(null));
        return ResponseEntity.ok(users);
    }

    /**
     * PATCH /api/admin/users/{id}/status
     * Toggles active/suspended.
     */
    @PatchMapping("/users/{id}/status")
    public ResponseEntity<User> toggleUserStatus(@PathVariable String id) {
        User updated = userService.toggleUserStatus(id);
        updated.setPassword(null);
        return ResponseEntity.ok(updated);
    }

    /**
     * DELETE /api/admin/users/{id}
     */
    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable String id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

    // ── Job management ────────────────────────────────────────────────────────

    /**
     * GET /api/admin/jobs
     */
    @GetMapping("/jobs")
    public ResponseEntity<List<Job>> getAllJobs() {
        return ResponseEntity.ok(jobRepository.findAll());
    }

    /**
     * DELETE /api/admin/jobs/{id}
     * Admin force-removes a fake/spam job.
     */
    @DeleteMapping("/jobs/{id}")
    public ResponseEntity<Void> removeJob(@PathVariable String id) {
        jobService.adminDeleteJob(id);
        return ResponseEntity.noContent().build();
    }

    // ── Application management ────────────────────────────────────────────────

    /**
     * GET /api/admin/applications
     */
    @GetMapping("/applications")
    public ResponseEntity<List<Application>> getAllApplications() {
        return ResponseEntity.ok(applicationService.getAllApplications());
    }
}
