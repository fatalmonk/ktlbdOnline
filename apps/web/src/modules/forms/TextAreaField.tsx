import React from "react";

interface TextAreaFieldProps {
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  label?: string;
  required?: boolean;
  error?: string;
  rows?: number;
  className?: string;
}

const TextAreaField: React.FC<TextAreaFieldProps> = ({
  id,
  name,
  value,
  onChange,
  placeholder,
  label,
  required = false,
  error,
  rows = 5,
  className = "",
}) => {
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      {label && (
        <label
          htmlFor={id}
          className="mb-2 block text-caption font-semibold text-white"
        >
          {label}{" "}
          {required && (
            <span className="text-red-300" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <textarea
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        rows={rows}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`w-full resize-y rounded-lg border bg-neutral-950/80 px-4 py-3.5 text-body leading-relaxed text-white placeholder:text-neutral-300/75 transition-all focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/60 ${
          error ? "border-red-400" : "border-white/30 hover:border-white/45"
        }`}
        placeholder={placeholder}
      />
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-caption text-red-300">
          {error}
        </p>
      )}
    </div>
  );
};

export default TextAreaField;
