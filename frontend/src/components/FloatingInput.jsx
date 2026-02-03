import { useState } from "react";

function FloatingInput({ label, type = "text", value, onChange }) {
  const [focused, setFocused] = useState(false);

  const shouldFloat = focused || (value && value.length > 0);

  return (
    <div className="relative">
      <input
        type={type}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="
          w-full
          bg-gray-50
          rounded-xl
          px-5
          pt-6
          pb-3
          text-gray-900
          border-b-2
          border-transparent
          focus:border-indigo-500
          focus:outline-none
          transition-colors
        "
      />

      <label
        className={`
          absolute
          left-5
          transition-all
          pointer-events-none
          ${shouldFloat ? "top-3 text-sm text-indigo-600" : "top-1/2 -translate-y-1/2 text-base text-gray-400"}
        `}
      >
        {label}
      </label>
    </div>
  );
}

export default FloatingInput;
