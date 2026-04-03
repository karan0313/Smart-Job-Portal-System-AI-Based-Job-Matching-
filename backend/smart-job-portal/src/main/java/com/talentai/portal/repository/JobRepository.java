package com.talentai.portal.repository;

import com.talentai.portal.model.Job;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobRepository extends MongoRepository<Job, String> {

    List<Job> findByActiveTrue();

    List<Job> findByRecruiterId(String recruiterId);

    List<Job> findByRecruiterIdAndActiveTrue(String recruiterId);

    long countByActiveTrue();

    // Full-text search across title, company, and location
    @Query("{ 'active': true, $or: [ " +
           "{ 'title':    { $regex: ?0, $options: 'i' } }, " +
           "{ 'company':  { $regex: ?0, $options: 'i' } }, " +
           "{ 'location': { $regex: ?0, $options: 'i' } } ] }")
    List<Job> searchByKeyword(String keyword);

    // Filter by type
    @Query("{ 'active': true, 'type': { $regex: ?0, $options: 'i' } }")
    List<Job> findByTypeLike(String type);

    // Filter by skill presence
    @Query("{ 'active': true, 'skills': { $in: ?0 } }")
    List<Job> findBySkillsIn(List<String> skills);
}
