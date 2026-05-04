package com.ethara.interviewprep.dto;

import com.ethara.interviewprep.entity.PracticeStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class QuestionRequest {
    @NotNull
    private Long userId;

    @NotBlank
    private String question;

    private PracticeStatus status = PracticeStatus.NOT_PRACTICED;

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public PracticeStatus getStatus() {
        return status;
    }

    public void setStatus(PracticeStatus status) {
        this.status = status;
    }
}
