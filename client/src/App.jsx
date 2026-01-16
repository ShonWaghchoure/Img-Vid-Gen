import { useState } from "react";
import UploadImage from "./components/UploadImage";
import Controls from "./components/Controls";
import { generateVideo } from "./api";

function App() {
  const [image, setImage] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [duration, setDuration] = useState("short");
  const [videoUrl, setVideoUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!image) return;
    setLoading(true);
    setVideoUrl(null);

    const blob = await generateVideo(image, prompt, duration);
    setVideoUrl(URL.createObjectURL(blob));
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white flex flex-col items-center justify-center px-4">
      <h1 className="text-3xl font-bold mb-6">Image → Video AI Agent</h1>

      <UploadImage setImage={setImage} />
      <Controls
        prompt={prompt}
        setPrompt={setPrompt}
        duration={duration}
        setDuration={setDuration}
      />

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="mt-6 px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded disabled:opacity-50"
      >
        {loading ? "Generating..." : "Generate Video"}
      </button>

      {videoUrl && (
        <video
          src={videoUrl}
          controls
          className="mt-6 w-full max-w-md rounded-lg border border-gray-700"
        />
      )}
    </div>
  );
}

export default App;
