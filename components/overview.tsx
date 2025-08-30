"use client";

import Link from "next/link";

import { HeartIcon, ActivityIcon, BrainIcon } from "./icons";

export const Overview = () => {
  return (
    <div
      key="overview"
      className="max-w-4xl mx-auto md:mt-20 px-4 animate-fade-in"
    >
      <div className="text-center mb-12">
        <h1 
          className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-cyan-600 to-green-600 bg-clip-text text-transparent animate-slide-up"
        >
          Your Health Companion
        </h1>
        <p 
          className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed animate-slide-up-delayed"
        >
          AI-powered guidance for health, fitness, and wellness.
        </p>
      </div>
    </div>
  );
};
