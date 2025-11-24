import React, { useEffect } from "react";
import { Search } from "lucide-react";

type SearchInputProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  className?: string;
};

export function SearchInput({
  value,
  onChange,
  placeholder = "Search (Ctrl+/)",
}: SearchInputProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "/") {
        document.getElementById("search-input")?.focus();
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div className="relative w-full">
      <span className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
        <Search size={20} className="text-black-500" />
      </span>
      <input
        id="search-input"
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="!bg-white !border-0 !pl-[28px] !py-[6px]"
      />
    </div>
  );
}
