"use client";

import Image from "next/image";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import axios from "axios";
import { useState } from "react";
import { Loader2 } from "lucide-react";

const sample_memes = [
  "https://api.memegen.link/images/cb/I_fear/the_singularity.jpg",
  "https://api.memegen.link/images/rollsafe/Waiting_for_the_robots_to_rise_cant_be_unemployed_if_everyone_is/.jpg",
  "https://api.memegen.link/images/puffin/Im_worried_about/Skynet_becoming_real.jpg",
];

export default function MemeGenerator() {
  const [query, setQuery] = useState("");
  const [memesUrl, setMemesUrls] = useState<string[]>(sample_memes);
  const [isGenerating, setIsGenerating] = useState(false);

  const generate_meme = async () => {
    try {
      setIsGenerating(true);
      //   await delay2s();
      const result = await axios.post("http://127.0.0.1:8000/generate-meme", {
        query,
      });
      setMemesUrls(result.data.meme_urls || []);
    } catch (e) {
      console.log("Error generating meme", e);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full px-4 flex flex-col items-center">
      {/* Input + Button */}
      <div className="flex w-full max-w-md gap-2 mb-12">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter your meme prompt..."
          className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
        />
        <Button
          onClick={generate_meme}
          className="bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90"
        >
          {isGenerating ? <Loader2 className="animate-spin" /> : "Generate"}
        </Button>
      </div>

      {/* Sample / Generated Memes */}
      <h2 className="text-2xl font-semibold mb-6">
        {memesUrl.length > 0 && "Generated Memes"}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-6xl">
        {isGenerating ? (
          [1, 2, 3].map((i) => (
            <div key={i} className="aspect-square overflow-hidden">
              <Skeleton className="w-full h-full rounded-lg bg-gray-700 animate-pulse" />
            </div>
          ))
        ) : memesUrl.length === 0 ? (
          <></>
        ) : (
          memesUrl.map((url, index) => (
            <div
              key={index}
              className="rounded-lg overflow-hidden hover:scale-105 transition-transform duration-200 cursor-pointer"
            >
              <a href={url} download={`meme-${index + 1}.jpg`}>
                <Image
                  src={url}
                  alt={`Generated meme ${index + 1}`}
                  width={500}
                  height={500}
                  className="w-full h-auto object-contain rounded-lg"
                />
              </a>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
