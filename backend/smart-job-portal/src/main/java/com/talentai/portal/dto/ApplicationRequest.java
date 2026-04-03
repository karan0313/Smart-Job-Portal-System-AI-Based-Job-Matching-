package com.talentai.portal.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ApplicationRequest {

    @NotBlank(message = "Job ID is required")
    private String jobId;

    private String coverLetter; // optional
}
