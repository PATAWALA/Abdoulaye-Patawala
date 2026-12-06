import React from 'react';

interface SubmitButtonProps {
  loading: boolean;
  label: string;
}

const SubmitButton: React.FC<SubmitButtonProps> = ({ loading, label }) => (
  <button type="submit" disabled={loading} className="btn-primary disabled:opacity-60">
    {loading ? 'Enregistrement…' : label}
  </button>
);

export default SubmitButton;
