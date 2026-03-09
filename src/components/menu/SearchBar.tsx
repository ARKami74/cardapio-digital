"use client";

import { useRef, useState, useEffect } from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "Buscar prato...",
}: SearchBarProps) {
  const [inputValue, setInputValue] = useState(value);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  // Sync from parent (e.g., when filters cleared externally)
  useEffect(() => {
    setInputValue(value);
  }, [value]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.value;
    setInputValue(newValue);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      // Only fire onChange for 0 chars (clear) or 2+ chars (minimum for search)
      if (newValue.length === 0 || newValue.length >= 2) {
        onChange(newValue);
      }
    }, 300);
  }

  return (
    <div className="relative">
      <span
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        aria-hidden="true"
      >
        🔍
      </span>
      <input
        type="search"
        value={inputValue}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label="Buscar prato"
        className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
        data-testid="search-bar"
      />
    </div>
  );
}
