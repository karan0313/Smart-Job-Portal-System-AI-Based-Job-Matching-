package com.talentai.portal.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

import java.util.List;

@Data
public class JobRequest {

    @NotBlank(message = "Job title is required")
    private String title;

    @NotBlank(message = "Company name is required")
    private String company;

    @NotBlank(message = "Location is required")
    private String location;

    private String type;         // Full-time | Part-time | Contract | Remote | Hybrid
    private String salary;

    @NotBlank(message = "Job description is required")
    private String description;

    private String experience;   // e.g. "3+ years"

    @NotEmpty(message = "At least one skill is required")
    private List<String> skills;
}
