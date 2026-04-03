package com.talentai.portal.model;

import lombok.*;
import org.springframework.data.annotation.*;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Document(collection = "users")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    private String id;

    private String name;

    @Indexed(unique = true)
    private String email;

    private String password;

    private Role role; // SEEKER | RECRUITER | ADMIN

    // ── Seeker-specific ───────────────────────────────────────────────────────
    @Builder.Default
    private List<String> skills = new ArrayList<>();

    private String experience;   // e.g. "3 years", "5+ years"
    private String education;
    private String resumeUrl;
    private String location;
    private String bio;

    // ── Recruiter-specific ────────────────────────────────────────────────────
    private String companyName;
    private String companyWebsite;

    // ── Status ────────────────────────────────────────────────────────────────
    @Builder.Default
    private boolean active = true;

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
