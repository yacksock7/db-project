package com.artive.web.service;

import com.artive.web.domain.Consultation;
import com.artive.web.dto.ConsultationRequest;
import com.artive.web.dto.ConsultationResponse;
import com.artive.web.repository.ConsultationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ConsultationService {

    private final ConsultationRepository consultationRepository;

    @Transactional
    public ConsultationResponse create(ConsultationRequest request) {
        Consultation consultation = Consultation.builder()
                .name(request.getName())
                .phone(request.getPhone())
                .email(request.getEmail())
                .message(request.getMessage())
                .build();
        return ConsultationResponse.from(consultationRepository.save(consultation));
    }

    public List<ConsultationResponse> findAll() {
        return consultationRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(ConsultationResponse::from)
                .toList();
    }
}
