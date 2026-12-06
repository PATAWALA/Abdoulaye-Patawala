import React from 'react';
import { field } from './ui';

interface FormFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: 'text' | 'email' | 'textarea' | 'url';
  required?: boolean;
  placeholder?: string;
  rows?: number;
  hint?: string;
}

const FormField: React.FC<FormFieldProps> = ({ label, name, value, onChange, type = 'text', required, placeholder, rows = 4, hint }) => (
  <div>
    <label htmlFor={name} className="label mb-2 block">
      {label}
      {required && <span className="text-accent"> *</span>}
    </label>
    {type === 'textarea' ? (
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        rows={rows}
        placeholder={placeholder}
        className={`${field} resize-y`}
      />
    ) : (
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className={field}
      />
    )}
    {hint && <p className="mt-1.5 text-sm text-ink-2">{hint}</p>}
  </div>
);

export default FormField;
