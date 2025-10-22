import React from 'react';

export const Button = ({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) => {
  console.log('Button component loaded');
  return (
    <button 
      onClick={onClick}
      style={{ 
        padding: '10px 20px', 
        backgroundColor: '#007bff', 
        color: 'white', 
        border: 'none', 
        borderRadius: '4px',
        cursor: 'pointer'
      }}
    >
      {children}
    </button>
  );
};
