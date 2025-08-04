package com.example.SmartEmailWriter;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

@Service
public class GenerateEmailService {

    private final WebClient webClient; // Renamed to webClient for consistency with Spring naming conventions
    private final ObjectMapper objectMapper; // Added ObjectMapper instance

    @Value("${gemini.api.url}")
    private String geminiApiUrl;
    @Value("${gemini.api.key}")
    private String geminiApiKey;

    public GenerateEmailService(WebClient.Builder webClientBuilder, ObjectMapper objectMapper) {
        this.webClient = webClientBuilder.build();
        this.objectMapper = objectMapper; // Inject ObjectMapper
    }

    public String generateReply(EmailRequestModel emailRequest) {

        System.out.println("In service file: " + emailRequest);

        // Validate input to avoid null pointer issues
        if (emailRequest == null || emailRequest.getEmail() == null) {
            return "{\"error\":\"EmailRequestModel or email content cannot be null\"}";
        }

        // Generate prompt
        String prompt = createPrompt(emailRequest);
        System.out.println("Generated Prompt: " + prompt);

        // Generate request body using ObjectMapper
        String requestBody;
        try {
            requestBody = generateRequestBody(prompt);
            System.out.println("Generated Request Body: " + requestBody);
        } catch (Exception e) {
            return "{\"error\":\"Failed to construct request body: " + e.getMessage() + "\"}";
        }


        // Make the API call
        String response;
        try {
            response = webClient.post()
                    .uri(geminiApiUrl)
                    .header("Content-Type", "application/json")
                    .header("X-goog-api-key", geminiApiKey)
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block(); // Blocking call, consider using reactive approach in a larger app

            System.out.println("API Response: " + response); // Log the full API response
        } catch (WebClientResponseException e) {
            // Catch specific WebClient exceptions to get more details on 4xx/5xx errors
            System.err.println("WebClient Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            return "{\"error\":\"API call failed: " + e.getStatusCode() + " - " + e.getResponseBodyAsString().replace("\"", "\\\"") + "\"}";
        } catch (Exception e) {
            System.err.println("Error during API call: " + e.getMessage());
            return "{\"error\":\"Error during API call: " + e.getMessage().replace("\"", "\\\"") + "\"}";
        }

        try {
            // Parse the JSON response
            JsonNode jsonNode = objectMapper.readTree(response);

            // Extract the text field from candidates[0].content.parts[0].text
            String text = jsonNode
                    .path("candidates")
                    .path(0)
                    .path("content")
                    .path("parts")
                    .path(0)
                    .path("text")
                    .asText();

            return text;
        } catch (Exception e) {
            // Handle JSON parsing errors or unexpected response structure
            System.err.println("Failed to parse response: " + e.getMessage());
            return "{\"error\":\"Failed to parse response from Gemini API: " + e.getMessage().replace("\"", "\\\"") + ". Response was: " + response.replace("\"", "\\\"") + "\"}";
        }
    }

    private String createPrompt(EmailRequestModel emailRequest) {
        // No need to escape quotes here, ObjectMapper will handle it when creating JSON
        String emailContent = emailRequest.getEmail();
        String userRequest = emailRequest.getUserRequest() != null && !emailRequest.getUserRequest().isEmpty()
                ? emailRequest.getUserRequest()
                : "";

        StringBuilder prompt = new StringBuilder();
        prompt.append("You are an AI assistant that writes professional, concise, and contextually appropriate email replies. ");
        prompt.append("Don't write subject(most important thing).Based on the provided EmailRequestModel, generate a reply for the email content: \"").append(emailContent).append("\". ");
        prompt.append("The user's specific request is: \"").append(userRequest).append("\". ");
        prompt.append("If UserRequest is empty or null, craft a generic, polite acknowledgment email. ");
        prompt.append("Ensure the tone is professional and the content is clear. Return only the email reply string. Don't write the Subject. just give email don't give response to the user but give mail according to the userrequest");

        return prompt.toString();
    }

    // Updated method to generate request body using ObjectMapper
    private String generateRequestBody(String prompt) throws com.fasterxml.jackson.core.JsonProcessingException {
        ObjectNode rootNode = objectMapper.createObjectNode();
        ArrayNode contentsArray = rootNode.putArray("contents");
        ObjectNode contentNode = contentsArray.addObject();
        ArrayNode partsArray = contentNode.putArray("parts");
        ObjectNode partNode = partsArray.addObject();
        partNode.put("text", prompt); // ObjectMapper handles all escaping here

        return objectMapper.writeValueAsString(rootNode);
    }
}

