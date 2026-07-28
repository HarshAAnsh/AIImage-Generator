import React from 'react';

const ImageCard = ({ image }) => {
  if (!image) return null;

  return (
    <div className="mt-12 flex flex-col items-center max-w-xl mx-auto px-4">
      <div className="p-2 bg-[#120e24] border border-purple-950/40 rounded-2xl shadow-2xl">
        <img
          src={image}
          alt="generated result"
          className="rounded-xl w-full object-cover max-h-[500px]"
        />
      </div>

      <a
        href={image}
        download="ai-generated-image.png"
        className="mt-5 inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-medium px-6 py-2.5 rounded-xl text-sm transition-all shadow-lg shadow-emerald-950/40"
      >
        📥 Download Image
      </a>
    </div>
  );
};

export default ImageCard;