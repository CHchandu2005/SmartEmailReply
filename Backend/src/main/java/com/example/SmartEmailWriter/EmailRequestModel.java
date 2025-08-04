package com.example.SmartEmailWriter;

public class EmailRequestModel {
    private String email;
    private String userRequest;

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getUserRequest() {
        return userRequest;
    }

    public void setUserRequest(String userRequest) {
        this.userRequest = userRequest;
    }

    @Override
    public String toString() {
        return "EmailRequestModel{" +
                "email='" + email + '\'' +
                ", userRequest='" + userRequest + '\'' +
                '}';
    }
}
