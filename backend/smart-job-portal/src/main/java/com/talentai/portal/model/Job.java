package com.talentai.portal.model;

import lombok.*;
import org.springframework.data.annotation.*;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Document(collection = "jobs")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Job {

    @Id
    private String id;

    private String title;
    private String company;
    private String location;
    private String type;         // Full-time | Part-time | Contract | Remote | Hybrid
    private String salary;
    private String description;
    private String experience;   // e.g. "3+ years"

    @Builder.Default
    private List<String> skills = new ArrayList<>();

    private String  recruiterId;

    @Builder.Default
    private boolean active = true;

    @CreatedDate
    private LocalDateTime postedAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
