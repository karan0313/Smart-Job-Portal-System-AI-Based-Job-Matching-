package com.talentai.portal.service;

import com.talentai.portal.dto.UpdateProfileRequest;
import com.talentai.portal.model.Role;
import com.talentai.portal.model.User;
import com.talentai.portal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    // ── Get current user ──────────────────────────────────────────────────────
    public User getByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public User getById(String id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // ── Update profile ────────────────────────────────────────────────────────
    public User updateProfile(String email, UpdateProfileRequest request) {
        User user = getByEmail(email);

        if (request.getName()          != null) user.setName(request.getName());
        if (request.getLocation()      != null) user.setLocation(request.getLocation());
        if (request.getBio()           != null) user.setBio(request.getBio());
        if (request.getExperience()    != null) user.setExperience(request.getExperience());
        if (request.getEducation()     != null) user.setEducation(request.getEducation());
        if (request.getResumeUrl()     != null) user.setResumeUrl(request.getResumeUrl());
        if (request.getSkills()        != null) user.setSkills(request.getSkills());
        if (request.getCompanyName()   != null) user.setCompanyName(request.getCompanyName());
        if (request.getCompanyWebsite()!= null) user.setCompanyWebsite(request.getCompanyWebsite());

        return userRepository.save(user);
    }

    // ── Admin: list all users ─────────────────────────────────────────────────
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public List<User> getUsersByRole(String role) {
        return userRepository.findByRole(Role.valueOf(role.toUpperCase()));
    }

    // ── Admin: suspend / activate ─────────────────────────────────────────────
    public User toggleUserStatus(String id) {
        User user = getById(id);
        user.setActive(!user.isActive());
        log.info("User {} status changed to active={}", user.getEmail(), user.isActive());
        return userRepository.save(user);
    }

    // ── Admin: delete ─────────────────────────────────────────────────────────
    public void deleteUser(String id) {
        userRepository.deleteById(id);
        log.info("User {} deleted", id);
    }
}
