import React from 'react';

// Vite import.meta.glob 패턴 - 모든 .tsx 파일을 동적으로 import
const modules = import.meta.glob('./*.tsx', { eager: true });

// 모든 export된 컴포넌트들을 다시 export
const components: Record<string, unknown> = {};

Object.entries(modules).forEach(([path, module]) => {
  const moduleName = path.replace('./', '').replace('.tsx', '');
  console.log(`Loading module: ${moduleName}`, module);
  
  // 각 모듈의 모든 named export를 추출
  Object.entries(module as Record<string, unknown>).forEach(([exportName, exportValue]) => {
    if (typeof exportValue === 'function' || typeof exportValue === 'object') {
      components[exportName] = exportValue;
    }
  });
});

// 타입 안전한 re-export
export const ViteGlobButton = components.ViteGlobButton as React.FC<{ children: React.ReactNode; onClick?: () => void }>;
export const ViteGlobInput = components.ViteGlobInput as React.FC<{ placeholder?: string; value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }>;