import { useState } from "react";
import PromptForm from "../components/PromptForm";
import Loader from "../components/Loader";
import ImageCard from "../components/ImageCard";
import api from "../Services/api";

const suggestions = [
  "Astronaut riding a horse",
  "Cyberpunk city at night",
  "Dragon flying over mountains",
  "Futuristic AI robot",
  "Luxury villa on Mars",
];

const Home = () => {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState("");
  const [lastPrompt, setLastPrompt] = useState("");
  const [generationTime, setGenerationTime] = useState(null);

  const generateImage = async () => {
    if (!prompt.trim()) {
      alert("Please enter a prompt");
      return;
    }

    try {
      setImage("");
      setLoading(true);

      const start = Date.now();

      const response = await api.post("/generate", {
        prompt,
      });

      setImage(response.data.imageUrl);
      setLastPrompt(prompt);

      setGenerationTime(
        ((Date.now() - start) / 1000).toFixed(1)
      );
    } catch (error) {
      console.error(error);
      alert("Failed to generate image");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white">

      <div className="max-w-6xl mx-auto px-4 py-12">

        <div className="text-center mb-12">

          <div className="inline-flex items-center gap-2 bg-slate-800/70 border border-slate-700 px-5 py-2 rounded-full mb-6">
            ✨ Create Anything You Imagine
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Generate Stunning
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              {" "}AI Images
            </span>
          </h1>

          <p className="text-slate-400 text-lg">
            Describe your vision and let AI bring it to life
          </p>

        </div>

        <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-3xl p-8 shadow-2xl">

          <PromptForm
            prompt={prompt}
            setPrompt={setPrompt}
            generateImage={generateImage}
          />

          <div className="flex flex-wrap gap-3 mt-6">

            {suggestions.map((item) => (
              <button
                key={item}
                onClick={() => setPrompt(item)}
                className="px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 transition"
              >
                {item}
              </button>
            ))}

          </div>

        </div>

        {loading && (
          <div className="mt-10 flex flex-col items-center">
            <Loader />
            <p className="mt-4 text-slate-400">
              Generating your masterpiece...
            </p>
          </div>
        )}

        {!loading && image && (

          <div className="mt-12">

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

              <h2 className="text-xl font-semibold mb-2">
                Generated Image
              </h2>

              <p className="text-slate-400 mb-4">
                {lastPrompt}
              </p>

              {generationTime && (
                <p className="text-green-400 mb-6">
                  Generated in {generationTime}s
                </p>
              )}

              <ImageCard image={image} />
              <button
  onClick={() => {
    setImage("");
    setPrompt("");
  }}
  className="
    mt-4
    border
    border-purple-600
    px-6
    py-3
    rounded-xl
    hover:bg-purple-900/20
  "
>
  Generate Another
</button>

              <div className="flex justify-center mt-6">

                <a
                  href={image}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
                >
                  Download Image
                </a>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  );
};

export default Home;