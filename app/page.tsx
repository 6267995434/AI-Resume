"use client";

import React, { useState } from "react";

export default function Home() {
  const [resume, setResume] = useState<File | null>(null);
  const [jobDesc, setJobDesc] = useState("");
  const [jobs, setJobs] = useState<string[]>([]);
  const [error, setError] = useState<string>("");

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setResume(file);
  };

  const handleSearch = () => {
    if (!resume || jobDesc.trim() === "") {
      setError("⚠️ Please upload your resume and enter a job description.");
      setJobs([]);
      return;
    }

    setError("");
    const dummyJobs = Array.from({ length: 10 }, (_, i) => `Matched Job ${i + 1}`);
    setJobs(dummyJobs);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-white via-[#fff8e1] to-[#f7d774] text-gray-900">
      
      {/* Sparkle glow effects */}
      <div className="absolute top-[-150px] left-[-100px] w-[300px] h-[300px] bg-yellow-200 opacity-30 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-150px] right-[-100px] w-[350px] h-[350px] bg-amber-400 opacity-25 blur-3xl rounded-full"></div>

      {/* Header */}
      <header className="absolute top-10 text-center">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-400 drop-shadow-lg">
          LiveResume
        </h1>
        <p className="text-gray-700 font-medium mt-2 italic">
          Powered by <span className="text-yellow-600 font-semibold">AI ✨</span>
        </p>
      </header>

      {/* Main Card */}
      <div className="backdrop-blur-xl bg-white/70 border border-yellow-200/60 shadow-[0_0_40px_rgba(255,215,0,0.25)] rounded-3xl p-10 mt-32 w-full max-w-lg transition transform hover:scale-[1.01]">
        <h2 className="text-3xl font-semibold text-center mb-8 text-yellow-700">
          Resume & Job Matcher
        </h2>

        {/* Upload Resume */}
        <div className="mb-6">
          <label className="block text-yellow-800 font-medium mb-2">
            Upload Resume (PDF, DOC, DOCX)
          </label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            id="resumeInput"
            onChange={handleFileUpload}
            className="block w-full text-sm border border-yellow-300 rounded-lg cursor-pointer bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400"
          />
          {resume && (
            <p className="text-sm text-green-700 mt-2 font-medium">
              📄 {resume.name}
            </p>
          )}
        </div>

        {/* Job Description */}
        <div className="mb-6">
          <label className="block text-yellow-800 font-medium mb-2">
            Job Description
          </label>
          <textarea
            value={jobDesc}
            onChange={(e) => setJobDesc(e.target.value)}
            placeholder="Enter or paste your job description..."
            className="w-full border border-yellow-300 rounded-lg p-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 resize-none bg-white/90"
            rows={5}
          />
        </div>

        {/* Button */}
        <button
          onClick={handleSearch}
          className="w-full bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-[0_0_15px_rgba(255,215,0,0.5)] transition duration-300 transform hover:scale-[1.03]"
        >
          Search Matching Jobs
        </button>

        {/* Error Message */}
        {error && (
          <p className="text-red-600 mt-4 text-center font-medium animate-pulse">
            {error}
          </p>
        )}
      </div>

      {/* Results */}
      {jobs.length > 0 && (
  <div className="bg-white/80 shadow-[0_0_25px_rgba(255,215,0,0.3)] rounded-3xl mt-10 w-full max-w-3xl p-8 backdrop-blur-md border border-yellow-200/70">
    <h2 className="text-2xl font-bold text-yellow-800 mb-4">
      Matching Jobs ({jobs.length})
    </h2>

    {/* Scrollable list area */}
    <div className="max-h-[400px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-yellow-400 scrollbar-track-yellow-100 rounded-lg">
      <ul className="divide-y divide-yellow-200">
        {jobs.map((job, index) => (
          <li
            key={index}
            className="flex items-center justify-between py-3 hover:bg-yellow-50 px-3 rounded-lg transition"
          >
            <span className="text-gray-800 font-medium">{job}</span>
            <button className="bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white text-sm px-4 py-2 rounded-lg shadow-sm transition">
              View Details
            </button>
          </li>
        ))}
      </ul>
    </div>
  </div>
)}

      {/* Footer */}
      <footer className="absolute bottom-5 text-yellow-700 text-sm italic">
        © {new Date().getFullYear()} LiveResume AI — Shaping Careers with Intelligence ✨
      </footer>
    </div>
  );
}
