import React from 'react';

// 동일한 Button 컴포넌트 (re-export와 비교용)
export const Button = ({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) => {
  console.log('Button component loaded (from glob-export)');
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

// 사용하지 않는 Input 컴포넌트
export const Input = ({ 
  placeholder, 
  value, 
  onChange 
}: { 
  placeholder?: string; 
  value?: string; 
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  console.log('Input component loaded (from glob-export)');
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        padding: '8px 12px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '14px'
      }}
    />
  );
};
