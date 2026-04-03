package com.talentai.portal.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class RegisterRequest {

    @NotBlank(message = "Name is required")
    private String name;

    @Email(message = "Invalid email format")
    @NotBlank(message = "Email is required")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;

    @NotBlank(message = "Role is required")
    @Pattern(regexp = "SEEKER|RECRUITER|ADMIN", flags = Pattern.Flag.CASE_INSENSITIVE,
             message = "Role must be SEEKER, RECRUITER, or ADMIN")
    private String role;

    // Optional fields for immediate profile setup
    private String companyName;    // for RECRUITER
    private String location;
    private String bio;
}
