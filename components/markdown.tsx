import Link from "next/link";
import React, { memo } from "react";

const NonMemoizedMarkdown = ({ children }: { children: string }) => {
  // Simple text formatting without external dependencies
  const formatText = (text: string) => {
    // Handle basic markdown-like formatting
    return text
      .split('\n')
      .map((line, index) => {
        if (line.startsWith('**') && line.endsWith('**')) {
          return <strong key={index}>{line.slice(2, -2)}</strong>;
        }
        if (line.startsWith('*') && line.endsWith('*')) {
          return <em key={index}>{line.slice(1, -1)}</em>;
        }
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-xl font-semibold mt-6 mb-2">{line.slice(4)}</h3>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-2xl font-semibold mt-6 mb-2">{line.slice(3)}</h2>;
        }
        if (line.startsWith('# ')) {
          return <h1 key={index} className="text-3xl font-semibold mt-6 mb-2">{line.slice(2)}</h1>;
        }
        if (line.trim() === '') {
          return <br key={index} />;
        }
        return <p key={index} className="mb-2">{line}</p>;
      });
  };

  return (
    <div className="prose prose-sm max-w-none">
      {formatText(children)}
    </div>
  );
};

export const Markdown = memo(
  NonMemoizedMarkdown,
  (prevProps, nextProps) => prevProps.children === nextProps.children,
);
