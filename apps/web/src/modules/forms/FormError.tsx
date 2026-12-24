import React, { Suspense } from "react";
import { createLazyIcon } from "@/lib/lucide-icons";

const AlertCircle = createLazyIcon("AlertCircle");

interface FormErrorProps {
  message: string;
  className?: string;
}

const FormError: React.FC<FormErrorProps> = ({ message, className = "" }) => {
  return (
    <div
      role="alert"
      className={`mb-6 flex items-start gap-3 rounded-lg border border-red-400/60 bg-red-500/20 p-4 ${className}`}
    >
      <Suspense fallback={<div className="mt-0.5 h-5 w-5 flex-shrink-0" />}>
        <AlertCircle className="mt-0.5 flex-shrink-0 text-red-300" size={20} />
      </Suspense>
      <p className="text-caption font-medium text-red-100">{message}</p>
    </div>
  );
};

export default FormError;
