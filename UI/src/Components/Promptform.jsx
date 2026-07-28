import React from 'react';

const PromptForm = ({ prompt, setPrompt, generateImage }) => {
  const maxLength = 500;

  const suggestions = [
    { label: '🌅 Sunset over mountains', text: 'Sunset over mountains' },
    { label: '🏙️ Futuristic city', text: 'Futuristic city' },
    { label: '🌲 Enchanted forest', text: 'Enchanted forest' },
    { label: '🚀 Astronaut in space', text: 'Astronaut in space' }
  ];

  return (
    <div className="w-full max-w-3xl mx-auto px-4 mt-12 text-center">
      {/* Dynamic Sub-badge */}
      <div className="inline-flex items-center gap-1.5 bg-purple-950/40 border border-purple-800/30 text-purple-300 text-xs px-3 py-1 rounded-full mb-4">
        <span>🖼️</span> Create anything you imagine
      </div>

      {/* Hero Typography */}
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-3">
        Generate Stunning <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">AI Images</span>
      </h1>
      <p className="text-gray-400 text-sm md:text-base mb-8 max-w-md mx-auto">
        Describe your vision in words and let AI bring it to life.
      </p>

      {/* Text Area Card Block */}
      <div className="bg-[#120e24] border border-purple-950/40 rounded-2xl p-6 shadow-2xl text-left">
        <div className="relative border border-purple-500/30 rounded-xl bg-[#16112e] focus-within:border-purple-500 transition-colors p-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value.slice(0, maxLength))}
            placeholder="🪄 Describe the image you want..."
            className="w-full h-32 bg-transparent text-gray-200 placeholder-gray-500 resize-none outline-none text-sm leading-relaxed"
          />
          <div className="absolute bottom-3 right-4 text-xs text-gray-500">
            {prompt?.length || 0}/{maxLength}
          </div>
        </div>

        {/* Suggestion Tokens */}
        <div className="flex flex-wrap items-center gap-2 mt-4 text-xs md:text-sm">
          <span className="text-gray-400 font-medium mr-1">Try these:</span>
          {suggestions.map((item, index) => (
            <button
              key={index}
              onClick={() => setPrompt(item.text)}
              className="bg-purple-950/30 hover:bg-purple-900/40 text-gray-300 px-3 py-1.5 rounded-lg border border-purple-900/30 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Button & Feature Footers */}
      <div className="mt-6 flex flex-col items-center gap-4">
        <button 
          onClick={generateImage}
          className="w-full max-w-md flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-purple-950/50 transition-all"
        >
          <span>✨</span> Generate Image
        </button>

        <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-xs text-gray-500 font-medium">
          <span className="flex items-center gap-1">🛡️ 100% Free</span>
          <span className="flex items-center gap-1">• No sign up required</span>
          <span className="flex items-center gap-1">• Unlimited creativity</span>
        </div>
      </div>
    </div>
  );
};

export default PromptForm;