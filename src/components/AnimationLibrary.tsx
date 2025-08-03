"use client";
import React, { useState, useEffect } from "react";
import { Filter, Search, Play, Code } from "lucide-react";
import { animations } from "@/lib/animations";
import AnimationCard from "./Card/AnimationCard";
import Loading from "./loading";

export default function AnimationLibrary() {
  const [selectedLevel, setSelectedLevel] = useState<string>("All");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("name");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeLoading, setActiveLoading] = useState<boolean>(false);

  const levels = ["All", "Basic", "Intermediate", "Advanced"];

  const filteredAnimations = animations
    .filter(
      (animation) =>
        (selectedLevel === "All" || animation.level === selectedLevel) &&
        animation.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "level") return a.level.localeCompare(b.level);
      return 0;
    });

  useEffect(() => {
    setTimeout(() => {
      setActiveLoading(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    }, 2000);
  }, []);

  return (
    <>
      {isLoading && <Loading active={activeLoading} />}
      <div className="min-h-screen bg-[#FFF8DC]">
        {/* Header */}
        <header className="">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-[#333333] mb-2">
                Animation Guide
              </h1>
              <p className="text-[#333333]">
                Discover and learn CSS animations with interactive examples
              </p>
            </div>
          </div>
        </header>

        {/* Controls */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-[#D2B48C] rounded-xl shadow-md p-6 mb-8">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8B4513]"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search animations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full text-[#FFF8DC] pl-10 pr-4 py-2 border border-[#8B4513] rounded-lg focus:outline-0 "
                />
              </div>

              {/* Level Filter */}
              <div className="flex gap-2 flex-wrap">
                {levels.map((level) => (
                  <button
                    key={level}
                    onClick={() => setSelectedLevel(level)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedLevel === level
                        ? "bg-[#8B4513] text-[#FFF8DC]"
                        : "bg-[#D2B48C] text-[#8B4513] border border-[#8B4513] hover:bg-[#8B4513] hover:text-[#FFF8DC]"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-[#8B4513] rounded-lg focus:outline-0 text-[#8B4513]"
              >
                <option value="name">Sort by Name</option>
                <option value="level">Sort by Level</option>
              </select>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <div className="bg-[#8B4513] text-[#FFF8DC] backdrop-blur-3xl backdrop-saturate-200 rounded-lg p-6 text-center shadow-md">
              <div className="text-2xl font-bold text-blue-600">
                {filteredAnimations.length}
              </div>
              <div>Total</div>
            </div>
            <div className="bg-[#8B4513] text-[#FFF8DC] backdrop-blur-3xl backdrop-saturate-200 rounded-lg p-6 text-center shadow-md">
              <div className="text-2xl font-bold text-green-600">
                {animations.filter((a) => a.level === "Basic").length}
              </div>
              <div>Basic</div>
            </div>
            <div className="bg-[#8B4513] text-[#FFF8DC] backdrop-blur-3xl backdrop-saturate-200 rounded-lg p-6 text-center shadow-md">
              <div className="text-2xl font-bold text-yellow-600">
                {animations.filter((a) => a.level === "Intermediate").length}
              </div>
              <div>Intermediate</div>
            </div>
            <div className="bg-[#8B4513] text-[#FFF8DC] backdrop-blur-3xl backdrop-saturate-200 rounded-lg p-6 text-center shadow-md">
              <div className="text-2xl font-bold text-red-600">
                {animations.filter((a) => a.level === "Advanced").length}
              </div>
              <div>Advanced</div>
            </div>
          </div>

          {/* Animation Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAnimations.map((animation) => (
              <AnimationCard key={animation.id} animation={animation} />
            ))}
          </div>

          {filteredAnimations.length === 0 && (
            <div className="text-center py-12">
              <div className="text-[#333333] text-lg">
                No animations found matching your criteria
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="bg-[#FFF8DC] mt-16 border-2 border-[#8B4513] rounded-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-[#333333]">
              <p>&copy; 2025 MyWebsite Arthit</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
