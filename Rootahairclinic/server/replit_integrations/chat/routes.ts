import type { Express, Request, Response } from "express";
import OpenAI from "openai";
import { chatStorage } from "./storage";
import { requireAuth, type AuthenticatedRequest } from "../../auth";
import { structuredLog } from "../../logger";

function getOpenAIClient(): OpenAI | null {
  const apiKey = process.env.AI_INTEGRATIONS_OPENAI_API_KEY;
  if (!apiKey) return null;
  return new OpenAI({
    apiKey,
    baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  });
}

export function registerChatRoutes(app: Express): void {
  app.get("/api/conversations", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const conversations = await chatStorage.getAllConversations();
      res.json(conversations);
    } catch (error) {
      structuredLog("error", "Error fetching conversations", "chat", { error: String(error) });
      res.status(500).json({ error: "Failed to fetch conversations" });
    }
  });

  app.get("/api/conversations/:id", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const id = parseInt(req.params.id as string);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid conversation ID" });
      }
      const conversation = await chatStorage.getConversation(id);
      if (!conversation) {
        return res.status(404).json({ error: "Conversation not found" });
      }
      const messages = await chatStorage.getMessagesByConversation(id);
      res.json({ ...conversation, messages });
    } catch (error) {
      structuredLog("error", "Error fetching conversation", "chat", { error: String(error) });
      res.status(500).json({ error: "Failed to fetch conversation" });
    }
  });

  app.post("/api/conversations", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { title } = req.body;
      if (title !== undefined) {
        if (typeof title !== "string" || title.length > 200) {
          return res.status(400).json({ error: "Title must be a string with max 200 characters" });
        }
      }
      const conversation = await chatStorage.createConversation(title || "New Chat");
      res.status(201).json(conversation);
    } catch (error) {
      structuredLog("error", "Error creating conversation", "chat", { error: String(error) });
      res.status(500).json({ error: "Failed to create conversation" });
    }
  });

  app.delete("/api/conversations/:id", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const id = parseInt(req.params.id as string);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid conversation ID" });
      }
      await chatStorage.deleteConversation(id);
      res.status(204).send();
    } catch (error) {
      structuredLog("error", "Error deleting conversation", "chat", { error: String(error) });
      res.status(500).json({ error: "Failed to delete conversation" });
    }
  });

  app.post("/api/conversations/:id/messages", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const conversationId = parseInt(req.params.id as string);
      if (isNaN(conversationId)) {
        return res.status(400).json({ error: "Invalid conversation ID" });
      }
      const { content } = req.body;

      if (!content || typeof content !== "string" || content.trim().length === 0) {
        return res.status(400).json({ error: "Content must be a non-empty string" });
      }
      if (content.length > 10000) {
        return res.status(400).json({ error: "Content must not exceed 10000 characters" });
      }

      const openai = getOpenAIClient();
      if (!openai) {
        return res.status(503).json({ error: "AI chat is not configured. Please set the OpenAI API key." });
      }

      await chatStorage.createMessage(conversationId, "user", content);

      const messages = await chatStorage.getMessagesByConversation(conversationId);
      const systemMessage = {
        role: "system" as const,
        content: "You are Roota Hair Clinic's AI assistant. Help patients with questions about hair treatment, at-home service, booking process, and general hair care advice. Be professional, empathetic, and encourage booking a free assessment. Key facts: Roota Hair offers at-home technician visits for hair assessment, clinical-grade diagnosis, personalized treatment plans from board-certified dermatologists, and treatment delivery to your door. The initial assessment is free.",
      };
      const chatMessages = [
        systemMessage,
        ...messages.map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      ];

      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");

      const aiModel = process.env.AI_CHAT_MODEL || "gpt-4o-mini";

      const stream = await openai.chat.completions.create({
        model: aiModel,
        messages: chatMessages,
        stream: true,
        max_completion_tokens: 8192,
      });

      let fullResponse = "";

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || "";
        if (content) {
          fullResponse += content;
          res.write(`data: ${JSON.stringify({ content })}\n\n`);
        }
      }

      await chatStorage.createMessage(conversationId, "assistant", fullResponse);

      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    } catch (error) {
      structuredLog("error", "Error sending message", "chat", { error: String(error) });
      if (res.headersSent) {
        res.write(`data: ${JSON.stringify({ error: "Failed to send message" })}\n\n`);
        res.end();
      } else {
        res.status(500).json({ error: "Failed to send message" });
      }
    }
  });
}
