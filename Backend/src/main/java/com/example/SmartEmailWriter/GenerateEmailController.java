package com.example.SmartEmailWriter;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin("https://mail.google.com")
@RestController
@RequestMapping("/api/email")

public class GenerateEmailController {

    @Autowired
    private GenerateEmailService emailservice;

    @PostMapping("/generate")
    public ResponseEntity<String> generateEmail(@RequestBody EmailRequestModel emailRequest){
        System.out.println(emailRequest);
        String response = emailservice.generateReply(emailRequest);

        return ResponseEntity.ok(response);
    }
}
