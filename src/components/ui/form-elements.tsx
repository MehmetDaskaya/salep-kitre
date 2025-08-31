import React from "react";

export const Input = ({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className={`w-full p-2 border border-gray-300 rounded-md ${
      className ?? ""
    }`}
    {...props}
  />
);

export const Textarea = ({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea
    className={`w-full p-2 border border-gray-300 rounded-md ${
      className ?? ""
    }`}
    {...props}
  />
);

export const Label = ({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) => (
  <label
    className={`block font-medium text-sm ${className ?? ""}`}
    {...props}
  />
);

export const Button = ({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    className={`px-4 py-2 text-white rounded-md bg-blue-600 hover:bg-blue-700 disabled:opacity-50 ${
      className ?? ""
    }`}
    {...props}
  />
);
