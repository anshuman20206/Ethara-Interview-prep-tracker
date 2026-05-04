package com.ethara.interviewprep.controller;

import com.ethara.interviewprep.dto.TopicRequest;
import com.ethara.interviewprep.entity.Topic;
import com.ethara.interviewprep.service.TopicService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/topics")
public class TopicController {
    private final TopicService topicService;

    public TopicController(TopicService topicService) {
        this.topicService = topicService;
    }

    @GetMapping
    public List<Topic> getTopics(@RequestParam Long userId) {
        return topicService.getTopics(userId);
    }

    @PostMapping
    public Topic createTopic(@Valid @RequestBody TopicRequest request) {
        return topicService.createTopic(request);
    }

    @PutMapping("/{id}")
    public Topic updateTopic(@PathVariable Long id, @Valid @RequestBody TopicRequest request) {
        return topicService.updateTopic(id, request);
    }

    @DeleteMapping("/{id}")
    public Map<String, String> deleteTopic(@PathVariable Long id, @RequestParam Long userId) {
        topicService.deleteTopic(id, userId);
        return Map.of("message", "Topic deleted");
    }
}
