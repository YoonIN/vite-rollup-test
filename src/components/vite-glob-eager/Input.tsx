import React from 'react';

export const ViteEagerInput = ({ 
  placeholder, 
  value, 
  onChange 
}: { 
  placeholder?: string; 
  value?: string; 
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  console.log('ViteEagerInput component loaded via dynamic import');
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        padding: '8px 12px',
        border: '2px solid #6f42c1',
        borderRadius: '4px',
        fontSize: '14px'
      }}
    />
  );
};