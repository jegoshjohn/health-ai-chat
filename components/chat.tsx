"use client";

import { Overview } from "@/components/overview";
import { ToolInvocation, Message } from "ai";
import { useChat } from "ai/react";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from '@/components/conversation';
import { Message as AIMessage, MessageContent } from '@/components/message';
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputSubmit,
} from '@/components/prompt-input';
import { Response } from '@/components/response';

export function Chat() {
  const chatId = "001";
  const [isClient, setIsClient] = useState(false);
  const [userId] = useState(() => {
    // Generate a consistent user ID for this session
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('health-chat-user-id');
      if (stored) return stored;
      const newId = `user_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('health-chat-user-id', newId);
      return newId;
    }
    return 'default_user';
  });

  // Ensure we're on the client side before using useChat
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Always call useChat, but handle the case when not on client
  const chatHook = useChat({
    api: "/api/chat",
    maxSteps: 4,
    onError: (error: Error) => {
      if (error.message.includes("Too many requests")) {
        toast.error(
          "You are sending too many messages. Please try again later.",
        );
      }
    },
  });

  // Destructure with safe defaults when not on client
  const {
    messages = [],
    setMessages = () => {},
    handleSubmit = () => {},
    input = "",
    setInput = () => {},
    append = () => {},
    isLoading = false,
    stop = () => {},
  } = isClient ? chatHook : {};

  // Don't render until we're on the client
  if (!isClient) {
    return (
      <div className="flex flex-col min-w-0 h-[calc(100dvh-52px)] bg-background">
        <div className="flex flex-col min-w-0 gap-6 flex-1 overflow-y-scroll pt-4 px-4">
          <Overview />
        </div>
      </div>
    );
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      handleSubmit(e);
    }
  };

  return (
    <div className="flex flex-col min-w-0 h-[calc(100dvh-52px)] bg-background">
      <div className="flex flex-col min-w-0 flex-1 overflow-hidden pt-4 px-4">
        {messages.length === 0 && <Overview />}

        {messages.length > 0 && (
          <Conversation className="relative w-full flex-1">
            <ConversationContent>
              {messages.map((message: Message, index: number) => (
                <AIMessage from={message.role} key={message.id}>
                  <MessageContent from={message.role}>
                    {message.content && (
                      <Response>{message.content}</Response>
                    )}
                    {isLoading && messages.length - 1 === index && (
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                        <span className="text-gray-600">Analyzing your health data...</span>
                      </div>
                    )}
                  </MessageContent>
                </AIMessage>
              ))}
            </ConversationContent>
            <ConversationScrollButton />
          </Conversation>
        )}
      </div>

      <div className="border-t border-white/20 bg-white/50 backdrop-blur-sm">
        <div className="flex mx-auto px-4 py-4 gap-3 w-full md:max-w-4xl">
          <PromptInput onSubmit={onSubmit} className="w-full">
            <PromptInputTextarea
              value={input}
              placeholder="Ask me about your health..."
              onChange={(e) => setInput(e.currentTarget.value)}
              className="pr-12"
            />
            <PromptInputSubmit
              status={isLoading ? 'streaming' : 'ready'}
              disabled={!input.trim()}
              className="absolute bottom-1 right-1"
            />
          </PromptInput>
        </div>
      </div>
    </div>
  );
}
