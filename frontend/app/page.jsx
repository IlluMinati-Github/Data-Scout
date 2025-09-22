'use client';

import SearchInput from "./components/SearchInput";
import Scene from "./components/three/Scene";

export default function Home() {
  return (
    <div className="relative flex-grow flex flex-col items-center justify-center text-center">
      {/* The 3D background scene */}
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>

      {/* The foreground content */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full px-4">
        <div className="max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 text-white">
            Data-Scout
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12">
            Your AI-Powered Research Compass. 
            <br />
            From question to structured data in seconds.
          </p>
          <div className="w-full max-w-2xl">
            <SearchInput />
          </div>
        </div>
      </div>
    </div>
  );
}