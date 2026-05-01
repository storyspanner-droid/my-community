"use client";

type Props = {
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  error?: string;
};

export default function RegisterInput({ placeholder, value, onChange, type = "text", error }: Props) {
  return (
    <div className="mb-3">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full bg-white border rounded-lg p-3 outline-none transition text-gray-900 placeholder:text-gray-400
          ${error
            ? "border-red-500 focus:border-red-400"
            : "border-gray-300 focus:border-blue-500"
          }`}
      />
      {error && <p className="text-red-400 text-xs mt-1 ml-1">{error}</p>}
    </div>
  );
}