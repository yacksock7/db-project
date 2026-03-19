package com.artive.web.dto.admin;

import com.artive.web.dto.applicant.ApplicantResponse;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardResponse {
    private long totalCount;
    private long todayCount;
    private long weekCount;
    private long monthCount;
    private Map<String, Long> categoryStats;
    private Map<String, Long> statusStats;
    private List<ApplicantResponse> recentApplicants;
}
