# SmartEmailReply - AI-Powered Email Assistant

A sophisticated AI-powered email writing assistant that helps users generate smart, contextual email replies directly within Gmail. This project combines a Spring Boot backend with a Chrome extension frontend to provide seamless email automation.

## 🚀 Features

- **AI-Powered Email Generation**: Automatically generates contextual email replies based on received messages
- **Gmail Integration**: Seamlessly integrates with Gmail through a Chrome extension
- **Smart Context Analysis**: Analyzes email content to generate appropriate and relevant responses
- **Cross-Origin Support**: Secure API endpoints with CORS support for Gmail integration
- **Real-time Processing**: Fast email generation with WebFlux reactive programming

## 🏗️ Architecture

The project consists of two main components:

### Backend (Spring Boot)
- **Framework**: Spring Boot 3.5.4 with Java 21
- **Architecture**: RESTful API with reactive programming support
- **Endpoints**: `/api/email/generate` - POST endpoint for email generation
- **CORS**: Configured for Gmail domain access

### Frontend (Chrome Extension)
- **Type**: Manifest V3 Chrome Extension
- **Integration**: Gmail web interface injection
- **Content Script**: Injects AI assistant into Gmail compose/reply areas
- **Permissions**: Active tab, storage, and Gmail domain access

## 📁 Project Structure

```
SmartEmailReply/
├── Backend/                          # Spring Boot REST API
│   ├── src/main/java/
│   │   └── com/example/SmartEmailWriter/
│   │       ├── SmartEmailWriterApplication.java    # Main Spring Boot app
│   │       ├── GenerateEmailController.java        # REST API endpoints
│   │       ├── GenerateEmailService.java          # Business logic
│   │       └── EmailRequestModel.java             # Data model
│   ├── src/main/resources/
│   │   └── application.properties               # App configuration
│   └── pom.xml                                   # Maven dependencies
├── Chrome_Extension_frontend/          # Chrome Extension
│   ├── manifest.json                              # Extension manifest
│   ├── content.js                                 # Gmail integration script
│   ├── content.css                                # Styling
│   └── Logo.png                                   # Extension icon
└── README.md                                      # This file
```

## 🛠️ Tech Stack

### Backend
- **Java 21** - Programming language
- **Spring Boot 3.5.4** - Application framework
- **Spring WebFlux** - Reactive web framework
- **Maven** - Build tool
- **Lombok** - Code generation

### Frontend
- **JavaScript** - Extension scripting
- **Chrome Extension APIs** - Browser integration
- **CSS** - Styling

## 🚦 Getting Started

### Prerequisites
- Java 21 or higher
- Maven 3.6+
- Chrome browser
- Gmail account

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd SmartEmailReply/Backend
   ```

2. **Install dependencies**
   ```bash
   mvn clean install
   ```

3. **Run the application**
   ```bash
   mvn spring-boot:run
   ```

4. **Verify the API**
   ```bash
   curl -X POST http://localhost:8080/api/email/generate \
     -H "Content-Type: application/json" \
     -d '{"originalEmail":"Hello, how are you?","tone":"professional"}'
   ```

### Chrome Extension Setup

1. **Open Chrome Extensions**
   - Navigate to `chrome://extensions/`
   - Enable "Developer mode"

2. **Load the extension**
   - Click "Load unpacked"
   - Select the `Chrome_Extension_frontend` folder

3. **Configure permissions**
   - The extension will request permissions for Gmail access
   - Grant necessary permissions when prompted

## 🔧 API Documentation

### Generate Email Endpoint
- **URL**: `/api/email/generate`
- **Method**: `POST`
- **Content-Type**: `application/json`

#### Request Body
```json
{
  "originalEmail": "string",
  "tone": "professional|casual|formal",
  "context": "optional additional context"
}
```

#### Response
```json
"Generated email response based on the provided context"
```

## 🧪 Testing

### Backend Tests
```bash
mvn test
```

### Manual Testing
1. Start the backend server
2. Install the Chrome extension
3. Open Gmail and compose/reply to an email
4. Use the AI assistant to generate responses

## 🚀 Deployment

### Backend Deployment
The backend can be deployed to any cloud platform supporting Java applications:
- **AWS**: Elastic Beanstalk or EC2
- **Google Cloud**: App Engine or Cloud Run
- **Azure**: App Service
- **Heroku**: Container deployment

### Chrome Extension Publishing
1. Package the extension
2. Submit to Chrome Web Store
3. Follow Google's extension publishing guidelines

## 🔐 Security Considerations

- **CORS**: Configured to only accept requests from Gmail domains
- **HTTPS**: Ensure all communications use HTTPS in production
- **API Keys**: Store sensitive configuration in environment variables
- **Rate Limiting**: Implement rate limiting to prevent abuse

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


## 🙋‍♂️ Support

For support and questions:
- Create an issue in the GitHub repository
- Check existing issues for solutions
- Contact the development team

---

