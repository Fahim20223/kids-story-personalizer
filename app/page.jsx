"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [generatedImage, setGeneratedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setGeneratedImage(null);
      setError(null);
    }
  };

  const handleGenerate = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate image");
      }

      if (Array.isArray(data.output)) {
        setGeneratedImage(data.output[0]);
      } else {
        setGeneratedImage(data.output);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600 mb-4">
            Pickabook Magic
          </h1>
          <p className="text-gray-400 text-lg">
            Turn your child into a storybook hero!
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl">
              <h2 className="text-2xl font-semibold mb-4 text-purple-300">
                1. Upload Photo
              </h2>
              <div className="relative border-2 border-dashed border-gray-600 rounded-xl p-8 text-center hover:border-purple-500 transition-colors cursor-pointer group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                {preview ? (
                  <div className="relative h-64 w-full">
                    <Image
                      src={preview}
                      alt="Preview"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover rounded-lg"
                    />
                  </div>
                ) : (
                  <div className="text-gray-500 group-hover:text-purple-400 transition-colors">
                    <svg
                      className="mx-auto h-12 w-12 mb-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <p>Click or drag photo here</p>
                  </div>
                )}
              </div>
              
              <div className="mt-4 text-center">
                <button
                  onClick={async () => {
                    const response = await fetch("/sample.jpg");
                    const blob = await response.blob();
                    const file = new File([blob], "sample.jpg", { type: "image/jpeg" });
                    setFile(file);
                    setPreview(URL.createObjectURL(file));
                    setGeneratedImage(null);
                    setError(null);
                  }}
                  className="text-sm text-purple-400 hover:text-purple-300 underline"
                >
                  Or try with a sample photo
                </button>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!file || loading}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-[1.02] ${
                !file || loading
                  ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 shadow-lg shadow-purple-500/30"
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Creating Magic...
                </span>
              ) : (
                "Personalize Illustration ✨"
              )}
            </button>

            {error && (
              <div className="bg-red-900/50 border border-red-500 text-red-200 p-4 rounded-xl">
                {error}
              </div>
            )}
          </div>

          {/* Result Section */}
          <div className="space-y-6">
            <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl min-h-[500px] flex flex-col">
              <h2 className="text-2xl font-semibold mb-4 text-pink-300">
                2. Your Story
              </h2>
              <div className="flex-1 bg-gray-900 rounded-xl border border-gray-700 flex items-center justify-center overflow-hidden relative">
                {generatedImage ? (
                  <div className="relative w-full h-full min-h-[400px]">
                     <Image
                      src={generatedImage}
                      alt="Generated"
                      fill
                      className="object-contain"
                      unoptimized
                    />
                  </div>
                ) : (
                  <div className="text-center p-8">
                    <div className="relative w-64 h-64 mx-auto mb-4 opacity-50">
                       <Image
                        src="/template.png"
                        alt="Template"
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority
                        className="object-contain rounded-lg"
                      />
                    </div>
                    <p className="text-gray-500">
                      The magic will appear here...
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
