import React from 'react';

export const ViteEagerButton = ({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) => {
  console.log('ViteEagerButton component loaded via dynamic import');
  return (
    <button 
      onClick={onClick}
      style={{ 
        padding: '10px 20px', 
        backgroundColor: '#6f42c1', 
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