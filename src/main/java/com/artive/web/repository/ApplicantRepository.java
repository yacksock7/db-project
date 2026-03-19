package com.artive.web.repository;

import com.artive.web.domain.Applicant;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface ApplicantRepository extends JpaRepository<Applicant, Long> {
    List<Applicant> findAllByOrderByCreatedAtDesc();
    Page<Applicant> findAllByOrderByCreatedAtDesc(Pageable pageable);
    Page<Applicant> findByCategoryIdOrderByCreatedAtDesc(Long categoryId, Pageable pageable);
    Page<Applicant> findByStatusOrderByCreatedAtDesc(String status, Pageable pageable);
    Page<Applicant> findByCategoryIdAndStatusOrderByCreatedAtDesc(Long categoryId, String status, Pageable pageable);
    long countByCategoryId(Long categoryId);
    long countByStatus(String status);
    long countByCreatedAtAfter(LocalDateTime dateTime);
}
