package com.talentai.portal.model;

import lombok.*;
import org.springframework.data.annotation.*;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Document(collection = "applications")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Application {

    @Id
    private String id;

    private String jobId;
    private String seekerId;
    private String coverLetter;

    @Builder.Default
    private ApplicationStatus status = ApplicationStatus.PENDING;

    private double matchScore; // AI-computed 0–100

    @CreatedDate
    private LocalDateTime appliedAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
