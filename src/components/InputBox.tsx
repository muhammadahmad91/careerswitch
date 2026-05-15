import { useState } from "react";

export default function InputBox({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="w-full">
      <label className="text-gray-300 text-sm">{label}</label>

      <input
        className="w-full mt-2 p-3 bg-gray-900 border border-gray-700 rounded-xl text-white outline-none focus:border-purple-500"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}