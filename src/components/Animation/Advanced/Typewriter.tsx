import React, { useState, useEffect } from "react";
interface TypewriterProps {
  isActive: boolean;
}

export default function Typewriter({ isActive }: TypewriterProps) {
  const [text, setText] = useState("");
  const fullText = "Hello!";

  useEffect(() => {
    if (isActive) {
      let i = 0;
      const interval = setInterval(() => {
        setText(fullText.slice(0, i + 1));
        i++;
        if (i >= fullText.length) {
          clearInterval(interval);
        }
      }, 200);
      return () => clearInterval(interval);
    } else {
      setText("");
    }
  }, [isActive]);

  return (
    <div className="w-16 h-16 bg-gray-800 rounded-lg flex items-center justify-center">
      <span className="text-green-400 text-xs font-mono">{text}</span>
    </div>
  );
}
