package com.ethara.interviewprep.service;

import com.ethara.interviewprep.dto.TopicRequest;
import com.ethara.interviewprep.entity.Topic;
import com.ethara.interviewprep.entity.User;
import com.ethara.interviewprep.repository.TopicRepository;
import com.ethara.interviewprep.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class TopicService {
    private final TopicRepository topicRepository;
    private final UserRepository userRepository;

    public TopicService(TopicRepository topicRepository, UserRepository userRepository) {
        this.topicRepository = topicRepository;
        this.userRepository = userRepository;
    }

    public List<Topic> getTopics(Long userId) {
        return topicRepository.findByUserId(userId);
    }

    public Topic createTopic(TopicRequest request) {
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        Topic topic = new Topic();
        topic.setUser(user);
        topic.setTopicName(request.getTopicName());
        topic.setStatus(request.getStatus());
        return topicRepository.save(topic);
    }

    public Topic updateTopic(Long id, TopicRequest request) {
        Topic topic = topicRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Topic not found"));
        if (!topic.getUser().getId().equals(request.getUserId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Topic does not belong to user");
        }
        topic.setTopicName(request.getTopicName());
        topic.setStatus(request.getStatus());
        return topicRepository.save(topic);
    }

    public void deleteTopic(Long id, Long userId) {
        Topic topic = topicRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Topic not found"));
        if (!topic.getUser().getId().equals(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Topic does not belong to user");
        }
        topicRepository.delete(topic);
    }
}
