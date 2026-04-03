package com.talentai.portal.controller;

import com.talentai.portal.dto.UpdateProfileRequest;
import com.talentai.portal.model.User;
import com.talentai.portal.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    /**
     * GET /api/users/me
     * Returns the authenticated user's profile.
     */
    @GetMapping("/me")
    public ResponseEntity<User> getMyProfile(Authentication auth) {
        User user = userService.getByEmail(auth.getName());
        user.setPassword(null); // never expose password hash
        return ResponseEntity.ok(user);
    }

    /**
     * PUT /api/users/me
     * Updates the authenticated user's profile.
     */
    @PutMapping("/me")
    public ResponseEntity<User> updateMyProfile(
            @RequestBody UpdateProfileRequest request,
            Authentication auth) {
        User updated = userService.updateProfile(auth.getName(), request);
        updated.setPassword(null);
        return ResponseEntity.ok(updated);
    }

    /**
     * GET /api/users/{id}
     * View any user profile (authenticated users).
     */
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable String id) {
        User user = userService.getById(id);
        user.setPassword(null);
        return ResponseEntity.ok(user);
    }
}
