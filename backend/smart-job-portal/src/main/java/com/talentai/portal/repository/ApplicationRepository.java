package com.talentai.portal.repository;

import com.talentai.portal.model.Application;
import com.talentai.portal.model.ApplicationStatus;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ApplicationRepository extends MongoRepository<Application, String> {

    List<Application> findBySeekerId(String seekerId);

    List<Application> findByJobId(String jobId);

    List<Application> findByJobIdOrderByMatchScoreDesc(String jobId);

    List<Application> findByStatus(ApplicationStatus status);

    boolean existsByJobIdAndSeekerId(String jobId, String seekerId);

    long countByStatus(ApplicationStatus status);

    long countBySeekerId(String seekerId);

    long countByJobId(String jobId);
}
