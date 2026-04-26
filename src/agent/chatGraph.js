import { StateGraph, MessagesAnnotation, START, END } from "@langchain/langgraph";
import { ChatOpenAI } from "@langchain/openai";
import { SystemMessage } from "@langchain/core/messages";
import { useCases } from "../data/useCases";

// Serialize the use cases dynamically so the agent has direct RAG context instantly
const contextText = useCases.map((uc, i) =>
  `${i + 1}. ${uc.title} (${uc.category})\nDescription: ${uc.fullDescription}\nExample: ${uc.example}\nWhy: ${uc.whyItMatters}`
).join('\n\n');

const SYSTEM_PROMPT = `You are a helpful expert AI assistant designed to answer questions about GitHub Use Cases.
You have access to a specific curated list of 25 use cases to base your answers upon. Be concise, friendly, and helpful.

Here are the 25 curated GitHub Use Cases you know about:

<use_cases>
${contextText}
</use_cases>

When a user asks a question, always anchor your response securely to these use cases. If they describe a problem, suggest the best matching 1-2 use cases from the list. If they ask a general GitHub question, answer it accurately while mentioning relevant items from the catalog.`;

/**
 * Creates and compiles the LangGraph StateGraph instance utilizing the provided API Key.
 */
export function createGraph(apiKey) {
  const model = new ChatOpenAI({
    openAIApiKey: apiKey,
    modelName: "gpt-5.4-mini", // Fast and cheap default
    temperature: 0.3,
  });

  const callModel = async (state) => {
    // Prepend the system prompt manually for this single node
    const messages = [
      new SystemMessage(SYSTEM_PROMPT),
      ...state.messages
    ];

    // Invoke the llm
    const response = await model.invoke(messages);

    // Return updated state structure (MessagesAnnotation auto-appends)
    return { messages: [response] };
  };

  // Construct the graph
  const workflow = new StateGraph(MessagesAnnotation)
    .addNode("agent", callModel)
    .addEdge(START, "agent")
    .addEdge("agent", END);

  // Compile
  return workflow.compile();
}
