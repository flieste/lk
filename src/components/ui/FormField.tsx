import React from "react";

interface FormFieldProps {
  label: string;
  htmlFor?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}

export function FormField({
  label,
  htmlFor,
  required,
  hint,
  error,
  children,
}: FormFieldProps) {
  return (
    <div className="space-y-1">
      <label
        htmlFor={htmlFor}
        className="block text-[13px] font-medium text-black/75"
      >
        {label}
        {required && <span className="ml-0.5 text-[#0A66C2]">*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-black/55">{hint}</p>}
      {error && <p className="text-xs font-medium text-[#CC1016]">{error}</p>}
    </div>
  );
}
