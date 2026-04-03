package com.talentai.portal.dto;

import lombok.Data;

import java.util.List;

@Data
public class UpdateProfileRequest {
    private String       name;
    private String       location;
    private String       bio;
    private String       experience;
    private String       education;
    private String       resumeUrl;
    private List<String> skills;

    // Recruiter fields
    private String companyName;
    private String companyWebsite;
}
