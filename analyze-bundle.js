#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🔍 Tree-shaking 분석 결과\n');

// 빌드된 파일들 분석
const distPath = path.join(__dirname, 'dist', 'assets');
const files = fs.readdirSync(distPath);

console.log('📦 번들 파일 크기:');
files.forEach(file => {
  if (file.endsWith('.js') && !file.endsWith('.map')) {
    const filePath = path.join(distPath, file);
    const stats = fs.statSync(filePath);
    const sizeKB = (stats.size / 1024).toFixed(2);
    console.log(`  ${file}: ${sizeKB} KB`);
  }
});

// 소스 코드에서 컴포넌트 사용 확인
const appPath = path.join(__dirname, 'src', 'App.tsx');
const appContent = fs.readFileSync(appPath, 'utf8');

console.log('\n🎯 실제 사용된 컴포넌트:');

// Re-export 패턴에서 사용된 컴포넌트
const reExportMatches = appContent.match(/import\s*{\s*([^}]+)\s*}\s*from\s*['"]\.\/components\/re-export['"]/);
if (reExportMatches) {
  const components = reExportMatches[1].split(',').map(c => c.trim());
  console.log('  Re-export 패턴:', components.join(', '));
}

// Glob export 패턴에서 사용된 컴포넌트
const globExportMatches = appContent.match(/import\s*{\s*([^}]+)\s*}\s*from\s*['"]\.\/components\/glob-export['"]/);
if (globExportMatches) {
  const components = globExportMatches[1].split(',').map(c => c.trim());
  console.log('  Glob export 패턴:', components.join(', '));
}

// Glob export에서 사용하지 않는 컴포넌트들
const allComponentsPath = path.join(__dirname, 'src', 'components', 'glob-export', 'AllComponents.tsx');
const allComponentsContent = fs.readFileSync(allComponentsPath, 'utf8');
const allExports = allComponentsContent.match(/export\s+const\s+(\w+)/g);

if (allExports) {
  const allComponentNames = allExports.map(match => match.match(/export\s+const\s+(\w+)/)[1]);
  const usedComponents = globExportMatches ? globExportMatches[1].split(',').map(c => c.trim()) : [];
  const unusedComponents = allComponentNames.filter(name => !usedComponents.includes(name));
  
  console.log('\n⚠️  사용하지 않지만 번들에 포함될 수 있는 컴포넌트:');
  console.log('  ', unusedComponents.join(', '));
}

console.log('\n💡 최적화 권장사항:');
console.log('  1. Re-export 패턴을 사용하여 필요한 컴포넌트만 명시적으로 export');
console.log('  2. export * 패턴 대신 개별 export 사용');
console.log('  3. 사이드 이펙트가 없는 순수 컴포넌트 작성');

console.log('\n📈 분석 도구:');
console.log('  - Visual Bundle Analyzer: open dist/stats.html');
console.log('  - Source Maps: 개발자 도구에서 실제 포함된 코드 확인');