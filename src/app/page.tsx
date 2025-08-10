import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import MemeGenerator from "@/components/MemeGenerator";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white flex flex-col items-center px-4 py-12">
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
        MemeForge
      </h1>
      <p className="text-lg md:text-xl text-gray-300 max-w-2xl text-center mb-8">
        Create hilarious memes instantly. Just enter your prompt, and watch the
        magic happen!
      </p>

      {/* Input + Button */}
      <MemeGenerator />
    </div>
  );
}
