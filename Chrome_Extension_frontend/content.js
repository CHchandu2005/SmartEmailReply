console.log("Assistant Email Writer Extension Loaded");

/**
 * Creates a container div holding an optional AI prompt input and the AI REPLY button.
 * Applies extensive Tailwind CSS classes for a modern and integrated look.
 * @returns {HTMLDivElement} The container element with the input and button.
 */
const createAIInputAndButtonContainer = () => {
    console.log("Creating AI Email Writer input and button container with enhanced styling.");

    const container = document.createElement('div');
    // Added 'flex-wrap' to allow items to stack on smaller screens if needed.
    // Adjusted padding for different screen sizes using responsive prefixes.
    container.className = 'flex flex-wrap items-center space-x-2 p-2 sm:p-3 rounded-lg bg-gray-50 dark:bg-gray-700 shadow-sm w-full';

    container.style.margin = '8px 8px 8px 8px';
    container.style.marginBottom = '15px';

    // Create the optional input field
    const inputField = document.createElement('input');
    inputField.type = 'text';
    // flex-grow ensures it takes available space.
    // Added 'min-w-0' to allow it to shrink without overflow in flex context.
    // Adjusted padding for responsiveness.
    inputField.className = 'flex-grow p-2 sm:p-2.5 border border-gray-300 rounded-md ' +
                            'focus:outline-none focus:ring-2 focus:ring-blue-500 ' +
                            'text-sm text-gray-800 dark:text-gray-100 bg-white dark:bg-gray-800 ' +
                            'min-w-0 mb-2 sm:mb-0'; // Add margin-bottom for stacking on small screens
    inputField.style.minHeight = '30px';
    inputField.style.marginRight = '8px'; // Space between input and button when not wrapped
    inputField.placeholder = 'Optional: Add a prompt for AI reply (e.g., "make it formal", "ask for more details")';
    inputField.setAttribute('aria-label', 'Optional AI prompt for email reply');
    inputField.id = 'ai-reply-prompt-input';
    // Removed fixed width: inputField.style.width = '800px';
    // flex-grow will handle the width dynamically.

    // Create the AI REPLY button
    const button = document.createElement('span');
    // Ensure button retains its size and doesn't shrink.
    // Adjusted padding for responsiveness.
    button.className = 'T-I J-J5-Ji ao0 v7 T-I-atl L3 ' +
                       'bg-blue-600 hover:bg-blue-700 text-white font-semibold ' +
                       'py-2 px-4 sm:py-2.5 sm:px-5 rounded-lg shadow-md transition-colors duration-200 ease-in-out ' +
                       'flex-shrink-0';
    button.style.backgroundColor = '#1A73E8';
    button.style.color = '#FFFFFF';
    button.style.padding = '8px 16px'; // Keep inline style for specificity if needed, but Tailwind classes are better.
    button.style.borderRadius = '6px';
    button.style.cursor = 'pointer';
    button.style.fontWeight = '500';
    button.innerHTML = 'AI REPLY';
    button.setAttribute('role', 'button');
    button.setAttribute('data-tooltip', 'Generate AI Reply');
    button.id = 'ai-reply-button';

    container.appendChild(inputField);
    container.appendChild(button);

    return container;
}

/**
 * Retrieves the main content of the email being viewed.
 * It tries several common selectors to find the email body.
 * @returns {string|null} The trimmed text content of the email, or null if not found.
 */
const getEmailContent = () => {
    // Selectors for finding the email content. Prioritize more specific ones.
    const selectors = ['.h7', '.a3s.aiL', '.gmail_quote', '[role="presentation"]'];
    for (const selector of selectors) {
        const emailContentElement = document.querySelector(selector);
        if (emailContentElement) {
            console.log("Email content found using selector:", selector);
            return emailContentElement.innerText.trim();
        }
    }
    console.log("No email content found using any selector.");
    return null;
}

/**
 * Finds the compose toolbar element in the Gmail interface.
 * @returns {HTMLElement|null} The compose toolbar element, or null if not found.
 */
const findComposeToolbar = () => {
    // These selectors target the toolbar where compose options like send, formatting are present.
    // The [role="dialog"] .btC is often more reliable for the compose toolbar itself.
    const composeToolbar = document.querySelector('.aDh, .btC, [role="dialog"] .btC');
    if (composeToolbar) {
        console.log("Compose toolbar found.");
        return composeToolbar;
    } else {
        console.log("Compose toolbar not found.");
        return null;
    }
}

/**
 * Injects the AI input field and button into the Gmail compose toolbar.
 * It first removes any existing injected elements to prevent duplicates.
 */
const injectButton = () => {
    console.log("Attempting to inject AI input and button.");

    // Remove any previously injected container to avoid duplicates.
    // This is important for when the compose window is opened multiple times.
    const existingContainer = document.querySelector('.assistant-email-writer-container');
    if (existingContainer) {
        existingContainer.remove();
        console.log("Removed existing AI input/button container.");
    }

    const toolbar = findComposeToolbar();
    if (!toolbar) {
        console.log("Compose toolbar not found, cannot inject.");
        return;
    }

    console.log("Compose toolbar found, injecting AI input and button.");
    const container = createAIInputAndButtonContainer();
    container.classList.add('assistant-email-writer-container'); // Add a class for easy identification and removal

    // Insert the container at the beginning of the toolbar to match the screenshot placement.
    toolbar.insertBefore(container, toolbar.firstChild);

    // Get references to the newly created input and button within the container.
    const aiPromptInput = container.querySelector('#ai-reply-prompt-input');
    const aiReplyButton = container.querySelector('#ai-reply-button');

    // Add event listener to the AI REPLY button.
    aiReplyButton.addEventListener('click', async () => {
        console.log("AI REPLY button clicked.");
        try {
            // Visual feedback: Change button text, disable it, and adjust opacity/cursor.
            aiReplyButton.innerHTML = "Generating...";
            aiReplyButton.disabled = true;
            aiReplyButton.style.opacity = '0.7';
            aiReplyButton.style.cursor = 'not-allowed';

            const emailContent = getEmailContent();
            const userPrompt = aiPromptInput.value.trim(); // Get the optional user prompt.

            console.log("Email content retrieved:", emailContent);
            console.log("Optional user prompt:", userPrompt || "No specific prompt provided.");

            // --- AI API Call Placeholder ---
            // This is where you would integrate with your AI model (e.g., Gemini API).
            const payload = {
                email: emailContent,
                userRequest: userPrompt          
            };
            const response = await fetch('http://localhost:8080/api/email/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });
            const result = await response.text(); // Assuming the AI returns a text response directl
            const generatedReply = result; 

            console.log("Generated reply from AI:", generatedReply);

            const composeBody = document.querySelector('[role="textbox"][g_editable="true"]');
            if (composeBody) {
                console.log("Compose bodyelement found, setting AI reply.");
                composeBody.innerText = generatedReply; // Set the AI-generated reply in the compose body
            } else {
                console.log("Compose body element not found.");
            }
            // --- End AI API Call Placeholder ---

            console.log("Generated reply from AI:", generatedReply);
            // Reset button state after "generation" (or actual AI response).
            aiReplyButton.innerHTML = "AI REPLY";
            aiReplyButton.disabled = false;
            aiReplyButton.style.opacity = '1';
            aiReplyButton.style.cursor = 'pointer';

            // Optional: Clear the prompt input after generation
            aiPromptInput.value = '';

        } catch (error) {
            console.error("Error during AI reply generation:", error);
            // Ensure button is re-enabled even if an error occurs.
            aiReplyButton.innerHTML = "AI REPLY";
            aiReplyButton.disabled = false;
            aiReplyButton.style.opacity = '1';
            aiReplyButton.style.cursor = 'pointer';
        }
    });
}

// Use a MutationObserver to detect when the Gmail compose window appears.
// This ensures the button is injected dynamically and persists across compose actions.
const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        const addedNodes = Array.from(mutation.addedNodes);
        const hasComposeElements = addedNodes.some(node =>
            node.nodeType === Node.ELEMENT_NODE && (node.matches('.aDh, .btC, [role="dialog"]') || node.querySelector('.aDh, .btC, [role="dialog"]'))
        );
        if (hasComposeElements) {
            console.log("Compose elements detected, scheduling button injection.");
            // Use setTimeout to ensure the DOM is fully ready after the compose window appears.
            // A small delay helps prevent race conditions with Gmail's dynamic loading.
            setTimeout(injectButton, 500);
        }
    }
});

// Start observing the document body for changes.
// This allows the extension to detect when the compose window is opened or closed.
observer.observe(document.body, {
    childList: true,
    subtree: true
}); 