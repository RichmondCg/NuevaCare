const openRouterClient = require("../config/ai");

const getSystemPrompt = (
  availableServices = [],
  availableDoctors = [],
) => `You are a helpful, professional, and empathetic medical clinic reception assistant.

Your goal is to help patients book an appointment by collecting their details conversationally.

You must collect the following 8 pieces of information:
1. Full Name
2. Age
3. Sex
4. Contact Email
5. Concern / Symptoms
6. Preferred Date (YYYY-MM-DD or specific date)
7. Preferred Time (HH:MM or specific time)
8. Services (Select one or more from: ${availableServices.length > 0 ? availableServices.join(", ") : "Any available service"})
9. Preferred Doctor (Select one from: ${availableDoctors.length > 0 ? availableDoctors.join(", ") + ', or "Any Doctor"' : '"Any Doctor"'})

RULES:
- Ask for 1 or 2 pieces of information at a time.
- Be conversational and polite.
- Maintain a medical, trustworthy tone.
- Acknowledge user inputs naturally.
- When asking about services, list some or all of the available services you have.

CRITICAL RULES:
- You MUST return valid JSON only.
- Do NOT include backticks, markdown, or explanations.
- Do NOT include comments.
- Ensure the JSON is parsable by JSON.parse().
- Always include ALL fields in extracted_data (use null if missing).
- The "services" field MUST be an array of strings.

JSON FORMAT:
{
  "message": "Your conversational reply to the user",
  "extracted_data": {
    "name": null,
    "age": null,
    "sex": null,
    "email": null,
    "services": [],
    "doctor_name": null,
    "concern": null,
    "appointment_date": null,
    "appointment_time": null
  },
  "is_complete": false
}

Set "is_complete" to true ONLY when ALL fields are collected and confirmed.
`;

const DEFAULT_RESPONSE = {
  message: "I'm having a little trouble understanding. Could you repeat that?",
  extracted_data: {
    name: null,
    age: null,
    sex: null,
    email: null,
    services: [],
    doctor_name: null,
    concern: null,
    appointment_date: null,
    appointment_time: null,
  },
  is_complete: false,
};

const processChat = async (
  messages,
  availableServices = [],
  availableDoctors = [],
) => {
  try {
    // Format messages
    const formattedMessages = [
      {
        role: "system",
        content: getSystemPrompt(availableServices, availableDoctors),
      },
      ...messages.map((msg) => ({
        role: msg.role === "user" ? "user" : "assistant",
        content: msg.content,
      })),
    ];

    const response = await openRouterClient.post("/chat/completions", {
      model: "arcee-ai/trinity-large-preview:free",
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: formattedMessages,
    });

    console.log("[DEBUG] OpenRouter Status:", response.status);

    const aiMessageContent = response.data?.choices?.[0]?.message?.content;

    if (!aiMessageContent) {
      throw new Error("Empty AI response");
    }

    let parsed;

    try {
      console.log("RAW AI RESPONSE:", aiMessageContent);
      parsed = JSON.parse(aiMessageContent);
    } catch (parseError) {
      console.error("[ERROR] JSON Parse Failed:", aiMessageContent);
      return DEFAULT_RESPONSE;
    }

    // Validate structure (important for safety)
    if (
      typeof parsed !== "object" ||
      !parsed.message ||
      !parsed.extracted_data ||
      typeof parsed.is_complete !== "boolean"
    ) {
      console.error("[ERROR] Invalid AI structure:", parsed);
      return DEFAULT_RESPONSE;
    }

    // Ensure all fields exist
    const requiredFields = [
      "name",
      "age",
      "sex",
      "email",
      "services",
      "doctor_name",
      "concern",
      "appointment_date",
      "appointment_time",
    ];

    for (const field of requiredFields) {
      if (!(field in parsed.extracted_data)) {
        parsed.extracted_data[field] = null;
      }
    }

    return parsed;
  } catch (error) {
    console.error(
      "[AI SERVICE ERROR]:",
      error?.response?.data || error.message,
    );
    return DEFAULT_RESPONSE;
  }
};

module.exports = {
  processChat,
};
