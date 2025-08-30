"use client";

import { Button } from "./ui/button";
import { HeartIcon } from "./icons";
import Link from "next/link";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full border-b border-white/20 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500">
                <HeartIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                HealthAI
              </span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="https://www.who.int/health-topics" target="_blank">
              <Button variant="ghost" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl">
                Resources
              </Button>
            </Link>
            <Button className="health-button">
              Home
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
