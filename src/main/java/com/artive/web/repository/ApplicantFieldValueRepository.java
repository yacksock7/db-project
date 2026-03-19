package com.artive.web.repository;

import com.artive.web.domain.ApplicantFieldValue;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ApplicantFieldValueRepository extends JpaRepository<ApplicantFieldValue, Long> {
    List<ApplicantFieldValue> findByApplicantId(Long applicantId);
}
