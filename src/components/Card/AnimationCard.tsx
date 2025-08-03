"use client";
import React, { useState, useEffect } from "react";
import { Code } from "lucide-react";

interface DynamicComponentProps {
  isActive: boolean;
}

interface AnimationDataProps {
  id: number;
  name: string;
  description: string;
  level: string;
  component: React.ComponentType<DynamicComponentProps>;
  code: string;
}

interface AnimationCardProps {
  animation?: AnimationDataProps;
}

export default function AnimationCard({ animation }: AnimationCardProps) {
  const [isActive, setIsActive] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const Component = animation && animation.component;

  useEffect(() => {
    const interval = setInterval(() => {
      setIsActive((prev) => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Basic":
        return "bg-green-100 text-green-800";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800";
      case "Advanced":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-[#D2B48C] rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6">
      <div className="flex justify-between items-start mb-4">
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(
            animation ? animation.level : ""
          )}`}
        >
          {animation ? animation.level : ""}
        </span>
        <button
          onClick={() => setShowCode(!showCode)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Code size={16} />
        </button>
      </div>

      <div className="flex flex-col items-center mb-4">
        <div className="mb-4 flex items-center justify-center h-20">
          {Component && <Component isActive={isActive} />}
        </div>
        <h3 className="text-lg font-semibold text-[#8b4513] mb-2">
          {animation ? animation.name : ""}
        </h3>
        <p className="text-[#8b4513] text-sm text-center">
          {animation ? animation.description : ""}
        </p>
      </div>

      {showCode && (
        <div className="bg-gray-900 text-gray-100 p-3 rounded-lg text-sm font-mono">
          <pre className="whitespace-pre-wrap">
            {animation ? animation.code : ""}
          </pre>
        </div>
      )}
    </div>
  );
}
