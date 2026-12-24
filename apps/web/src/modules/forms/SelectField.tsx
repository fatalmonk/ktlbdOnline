import React from "react";

interface SelectFieldProps {
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: Array<{ value: string; label: string }>;
  label?: string;
  required?: boolean;
  error?: string;
  className?: string;
}

const SelectField: React.FC<SelectFieldProps> = ({
  id,
  name,
  value,
  onChange,
  options,
  label,
  required = false,
  error,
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
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-lg border bg-neutral-950/80 px-4 py-3.5 text-body leading-snug text-white transition-all focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/60 ${
          error ? "border-red-400" : "border-white/30 hover:border-white/45"
        }`}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="bg-neutral-900 text-white"
          >
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-caption text-red-300">
          {error}
        </p>
      )}
    </div>
  );
};

export default SelectField;
