import React, { useEffect, useState } from "react";

const messages = [
  "🧠 AI is thinking...",
  "🎨 Painting pixels...",
  "✨ Creating masterpiece...",
  "🚀 Rendering image...",
];

const Loader = () => {

  const [message, setMessage] =
    useState(messages[0]);

  useEffect(() => {

    const interval = setInterval(() => {

      setMessage(
        messages[
          Math.floor(
            Math.random() * messages.length
          )
        ]
      );

    }, 2000);

    return () => clearInterval(interval);

  }, []);

  return (
    <div className="mt-16 flex flex-col items-center gap-4">

      <div className="relative w-20 h-20">

        <div className="absolute inset-0 rounded-full border-4 border-purple-950/40"></div>

        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-purple-500 border-r-blue-500 animate-spin"></div>

      </div>

      <p className="text-purple-300 text-sm animate-pulse">
        {message}
      </p>

    </div>
  );
};

export default Loader;