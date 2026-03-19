package com.artive.web.controller;

import com.artive.web.dto.applicant.ApplicantRequest;
import com.artive.web.dto.applicant.ApplicantResponse;
import com.artive.web.service.ApplicantService;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/applicants")
@RequiredArgsConstructor
public class ApplicantController {

    private final ApplicantService applicantService;
    private final ObjectMapper objectMapper;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApplicantResponse> createWithFile(
            @RequestPart("data") String dataJson,
            @RequestPart(value = "profileImage", required = false) MultipartFile profileImage
    ) throws Exception {
        ApplicantRequest req = objectMapper.readValue(dataJson, ApplicantRequest.class);
        return ResponseEntity.ok(applicantService.create(req, profileImage));
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApplicantResponse> create(@RequestBody ApplicantRequest req) {
        return ResponseEntity.ok(applicantService.create(req, null));
    }
}
