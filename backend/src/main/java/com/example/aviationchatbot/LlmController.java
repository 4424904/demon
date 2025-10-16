package com.example.aviationchatbot;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class LlmController {

    @PostMapping("/ask")
    public Map<String, Object> askQuestion(@RequestBody Map<String, String> body) {
        String question = body.get("question");
        String theme = body.get("theme");

        // Flask 서버 주소
        String flaskUrl = "http://localhost:5000/ask";

        // Flask로 보낼 데이터 (theme 포함)
        Map<String, String> request = new HashMap<>();
        request.put("question", question);
        request.put("theme", theme);

        // Flask 요청
        RestTemplate restTemplate = new RestTemplate();
        ResponseEntity<Map> response =
                restTemplate.postForEntity(flaskUrl, request, Map.class);

        return response.getBody();
    }
}
