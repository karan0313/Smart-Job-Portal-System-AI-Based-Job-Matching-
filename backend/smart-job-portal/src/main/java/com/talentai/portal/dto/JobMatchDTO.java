package com.talentai.portal.dto;

import com.talentai.portal.model.Job;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class JobMatchDTO {
    private Job    job;
    private double matchScore;      // 0–100
    private int    matchedSkills;
    private int    totalSkills;
}
