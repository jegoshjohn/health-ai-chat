"use client";

import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { SendIcon, PaperclipIcon, XIcon } from "./icons";
import React, { useState, useRef } from "react";
import { PreviewAttachment } from "./preview-attachment";
import { Message } from "ai";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputSubmit,
} from '@/components/prompt-input';

interface MultimodalInputProps {
  chatId: string;
  input: string;
  setInput: (value: string) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
  stop: () => void;
  messages: Message[];
  setMessages: (messages: Message[]) => void;
  append: (message: Message) => void;
}

export function MultimodalInput({
  chatId,
  input,
  setInput,
  handleSubmit,
  isLoading,
  stop,
  messages,
  setMessages,
  append,
}: MultimodalInputProps) {
  const [attachments, setAttachments] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setAttachments((prev: File[]) => [...prev, ...files]);
  };

  const removeAttachment = (index: number) => {
    setAttachments((prev: File[]) => prev.filter((_: File, i: number) => i !== index));
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim() || attachments.length > 0) {
      handleSubmit(e);
      setAttachments([]);
    }
  };

  return (
    <div className="w-full">
      {attachments.length > 0 && (
        <div className="flex gap-2 mb-3 overflow-x-auto pb-2">
          {attachments.map((file: File, index: number) => (
            <PreviewAttachment
              key={index}
              file={file}
              onRemove={() => removeAttachment(index)}
            />
          ))}
        </div>
      )}
      
      <PromptInput onSubmit={handleFormSubmit} className="flex gap-3 items-end">
        <div className="flex-1 relative">
          <PromptInputTextarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                if (input.trim() || attachments.length > 0) {
                  handleFormSubmit(e as any);
                  setAttachments([]);
                }
              }
            }}
            placeholder="Ask me about your wellness..."
            className="health-input min-h-[60px] max-h-[200px] resize-none pr-20"
            disabled={isLoading}
          />
          <div className="absolute right-3 bottom-3 flex gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="p-2 h-8 w-8 rounded-lg hover:bg-blue-50 hover:text-blue-600"
              disabled={isLoading}
            >
              <PaperclipIcon className="w-4 h-4 -rotate-45" />
            </Button>
          </div>
        </div>
        
        <PromptInputSubmit
          status={isLoading ? 'streaming' : 'ready'}
          disabled={isLoading || (!input.trim() && attachments.length === 0)}
          className="health-button h-[60px] px-6"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Analyzing...</span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <SendIcon className="w-4 h-4" />
              <span>Send</span>
            </div>
          )}
        </PromptInputSubmit>
      </PromptInput>
      
      <input
        ref={fileInputRef}
        type="file"
        multiple
        onChange={handleFileSelect}
        className="hidden"
        accept="image/*,.pdf,.doc,.docx,.txt"
      />
      
      {isLoading && (
        <div className="mt-3 text-center">
          <Button
            onClick={stop}
            variant="outline"
            size="sm"
            className="rounded-xl border-red-200 text-red-600 hover:bg-red-50"
          >
            <XIcon className="w-4 h-4 mr-2" />
            Stop Generation
          </Button>
        </div>
      )}
    </div>
  );
}
