import React from 'react';

export const ViteGlobInput = ({ 
  placeholder, 
  value, 
  onChange 
}: { 
  placeholder?: string; 
  value?: string; 
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  console.log('ViteGlobInput component loaded via import.meta.glob');
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        padding: '8px 12px',
        border: '2px solid #28a745',
        borderRadius: '4px',
        fontSize: '14px'
      }}
    />
  );
};