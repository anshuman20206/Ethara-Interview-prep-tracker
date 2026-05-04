package com.ethara.interviewprep.dto;

import jakarta.validation.constraints.NotBlank;

public class ResumeAnalyzeRequest {
    private Long userId;

    @NotBlank
    private String resumeText;

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getResumeText() {
        return resumeText;
    }

    public void setResumeText(String resumeText) {
        this.resumeText = resumeText;
    }
}
