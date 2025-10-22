import React from 'react';

export const ViteGlobButton = ({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) => {
  console.log('ViteGlobButton component loaded via import.meta.glob');
  return (
    <button 
      onClick={onClick}
      style={{ 
        padding: '10px 20px', 
        backgroundColor: '#28a745', 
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