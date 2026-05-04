package com.ethara.interviewprep.dto;

import com.ethara.interviewprep.entity.PrepStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class TopicRequest {
    @NotNull
    private Long userId;

    @NotBlank
    private String topicName;

    private PrepStatus status = PrepStatus.NOT_STARTED;

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getTopicName() {
        return topicName;
    }

    public void setTopicName(String topicName) {
        this.topicName = topicName;
    }

    public PrepStatus getStatus() {
        return status;
    }

    public void setStatus(PrepStatus status) {
        this.status = status;
    }
}
