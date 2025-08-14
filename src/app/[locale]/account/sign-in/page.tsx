"use client";

import { useState } from "react";

const SimpleSubmit = () => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Submitted value: ${inputValue}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 min-h-[100vh] flex flex-col items-center justify-center max-w-[300px] mx-auto"
    >
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter text"
        className="input"
      />
      <button type="submit" className="cursor-pointer">
        Submit
      </button>
    </form>
  );
};

export default SimpleSubmit;
