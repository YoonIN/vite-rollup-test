import { Suspense, useState } from 'react'
import './App.css'

// Re-export 패턴 - 명시적 import (트리쉐이킹 효과적)
import { Button as ReButton } from './components/re-export'

// Glob export 패턴 - 전체 모듈 import 
import { Button as GlobButton } from './components/glob-export'

// Vite import.meta.glob 패턴 - 동적 import (eager: true)
import { ViteGlobButton } from './components/vite-glob'

// Vite import.meta.glob 패턴 - 동적 import (eager: false + async/await)  
import { moduleLoaders } from './components/vite-glob-eager'
import React from 'react'

const LazyButton = React.lazy(async () => {
  const module = await moduleLoaders['./Button.tsx']() as any;
  console.log('🔥 Suspense loaded: ViteEagerButton from ./EagerButton.tsx');
  return { 
    default: module.ViteEagerButton || (() => <div>Component not found</div>)
  };
});

const LazyInput = React.lazy(async () => {
  const module = await moduleLoaders['./Input.tsx']() as any;
  console.log('🔥 Suspense loaded: ViteEagerInput from ./EagerInput.tsx');
  return { 
    default: module.ViteEagerInput || (() => <div>Component not found</div>)
  };
});

// 🚀 큰 컴포넌트들 - 별도 청크의 진정한 이점을 보여줌
const LazyLargeComponent1 = React.lazy(async () => {
  console.log('🔵 Loading Large Component 1... (별도 청크)');
  const module = await moduleLoaders['./LargeComponent1.tsx']() as any;
  return { 
    default: module.default || (() => <div>Large Component 1 not found</div>)
  };
});

const LazyLargeComponent2 = React.lazy(async () => {
  console.log('🟢 Loading Large Component 2... (별도 청크)');
  const module = await moduleLoaders['./LargeComponent2.tsx']() as any;
  return { 
    default: module.default || (() => <div>Large Component 2 not found</div>)
  };
});

function App() {
  const [reCount, setReCount] = useState(0)
  const [globCount, setGlobCount] = useState(0)
  const [viteGlobCount, setViteGlobCount] = useState(0)
  const [viteEagerCount, setViteEagerCount] = useState(0)
  const [inputValue, setInputValue] = useState('')
  const [showInput, setShowInput] = useState(false)
  const [showLargeComponent1, setShowLargeComponent1] = useState(false)
  const [showLargeComponent2, setShowLargeComponent2] = useState(false)

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>🌳 Tree-shaking 비교 테스트</h1>
      
      <div style={{ marginBottom: '30px' }}>
        <h2>📦 Re-export 패턴 (명시적 import)</h2>
        <p><strong>import &#123; Button &#125; from './components/re-export'</strong></p>
        <p>Button만 명시적으로 import하여 사용</p>
        <ReButton onClick={() => setReCount(reCount + 1)}>
          Re-export Button - 클릭 횟수: {reCount}
        </ReButton>
        <p style={{ fontSize: '14px', color: '#007bff', marginTop: '10px' }}>
          ✅ 필요한 Button 컴포넌트만 번들에 포함 (가장 효율적)
        </p>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h2>🔄 Static Glob export 패턴</h2>
        <p><strong>export * from './AllComponents'</strong></p>
        <p>Button만 사용하지만 export * 패턴 사용</p>
        <GlobButton onClick={() => setGlobCount(globCount + 1)}>
          Static Glob Button - 클릭 횟수: {globCount}
        </GlobButton>
        <p style={{ fontSize: '14px', color: '#ff6600', marginTop: '10px' }}>
          ⚠️ 트리쉐이킹으로 제거되지만 명시적이지 않음
        </p>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h2>🎯 Vite import.meta.glob 패턴 (eager: true)</h2>
        <p><strong>import.meta.glob('./*.tsx', &#123; eager: true &#125;)</strong></p>
        <p>ViteGlobButton만 사용하지만 동적 glob import 사용</p>
        <ViteGlobButton onClick={() => setViteGlobCount(viteGlobCount + 1)}>
          Vite Glob Button - 클릭 횟수: {viteGlobCount}
        </ViteGlobButton>
        <p style={{ fontSize: '14px', color: '#dc3545', marginTop: '10px' }}>
          🚨 UnusedViteComponent1, UnusedViteComponent2도 번들에 포함될 가능성 높음
        </p>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h2>⚡ Vite import.meta.glob 패턴 (eager: false + 별도 청크)</h2>
        <p><strong>각 컴포넌트를 별도 청크로 분리해서 진짜 동적 로딩 테스트</strong></p>
        <p>Button은 즉시 로드, Input은 조건부 로드</p>
        
        <div style={{ marginBottom: '15px' }}>
          <Suspense fallback={
            <div style={{ 
              padding: '8px 16px', 
              backgroundColor: '#fff3cd', 
              border: '1px solid #ffeaa7',
              borderRadius: '4px',
              color: '#856404'
            }}>
              ⏳ Button 청크 로딩 중...
            </div>
          }>
            <LazyButton onClick={() => setViteEagerCount(viteEagerCount + 1)}>
              Lazy Button - 클릭 횟수: {viteEagerCount}
            </LazyButton>
          </Suspense>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <button 
            onClick={() => setShowInput(!showInput)}
            style={{
              padding: '8px 16px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {showInput ? '❌ Input 숨기기 (청크 해제)' : '📥 Input 보이기 (청크 로드)'}
          </button>
        </div>

        {showInput && (
          <Suspense fallback={
            <div style={{ 
              padding: '8px 16px', 
              backgroundColor: '#fff3cd', 
              border: '1px solid #ffeaa7',
              borderRadius: '4px',
              color: '#856404'
            }}>
              ⏳ Input 청크 로딩 중...
            </div>
          }>
            <LazyInput 
              placeholder="별도 청크에서 로드된 Input"
              value={inputValue}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
            />
          </Suspense>
        )}

        <p style={{ fontSize: '14px', color: '#28a745', marginTop: '10px' }}>
          🎯 <strong>진짜 청크 분리!</strong> Network 탭에서 확인:
          <br />
          • eager-button-*.js (Button 클릭 시)
          <br />
          • eager-input-*.js (Input 보기 클릭 시)
        </p>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h2>🚀 대용량 컴포넌트 별도 청크 테스트</h2>
        <p><strong>큰 컴포넌트들을 개별 청크로 분리하여 진정한 동적 로딩 이점 확인</strong></p>
        
        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          <button 
            onClick={() => setShowLargeComponent1(!showLargeComponent1)}
            style={{
              padding: '10px 20px',
              backgroundColor: showLargeComponent1 ? '#2196F3' : '#ccc',
              color: showLargeComponent1 ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {showLargeComponent1 ? '🔵 Hide Large Component 1' : '🔵 Load Large Component 1'}
          </button>
          
          <button 
            onClick={() => setShowLargeComponent2(!showLargeComponent2)}
            style={{
              padding: '10px 20px',
              backgroundColor: showLargeComponent2 ? '#4CAF50' : '#ccc',
              color: showLargeComponent2 ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {showLargeComponent2 ? '🟢 Hide Large Component 2' : '🟢 Load Large Component 2'}
          </button>
        </div>

        {showLargeComponent1 && (
          <Suspense fallback={<div style={{ padding: '10px', backgroundColor: '#E3F2FD' }}>🔵 Loading Large Component 1...</div>}>
            <LazyLargeComponent1 />
          </Suspense>
        )}

        {showLargeComponent2 && (
          <Suspense fallback={<div style={{ padding: '10px', backgroundColor: '#E8F5E8' }}>🟢 Loading Large Component 2...</div>}>
            <LazyLargeComponent2 />
          </Suspense>
        )}

        <p style={{ fontSize: '14px', color: '#ff6b35', marginTop: '10px' }}>
          🎯 <strong>대용량 청크 분리 확인!</strong> Network 탭에서 확인:
          <br />
          • large-component-1-*.js (Component 1 로드 시 - 큰 크기)
          <br />
          • large-component-2-*.js (Component 2 로드 시 - 큰 크기)
        </p>
      </div>

      <div style={{ 
        backgroundColor: '#f0f8ff', 
        padding: '20px', 
        borderRadius: '8px',
        border: '1px solid #007bff'
      }}>
        <h3>🔍 번들 분석 결과 확인 방법:</h3>
        <ol>
          <li><code>npx vite build --config vite.config.dev.ts</code> 명령으로 빌드</li>
          <li>개발자 도구 콘솔에서 로딩 메시지 확인</li>
          <li>dist/assets/ 폴더에서 각 청크 크기 비교</li>
        </ol>
        <p><strong>예상 결과:</strong></p>
        <ul>
          <li><strong>Re-export:</strong> ~538 bytes (Button만 포함) ✅</li>
          <li><strong>Static Glob:</strong> ~559 bytes (Button만 포함, 트리쉐이킹 성공) ✅</li>
          <li><strong>Vite glob (eager: true):</strong> ~2,831 bytes (모든 컴포넌트 포함!) 🚨</li>
          <li><strong>Vite glob (eager: false):</strong> 작은 크기 (동적 로딩으로 최적화!) ✅</li>
          <li><strong>결론:</strong> eager: false가 가장 효율적인 트리쉐이킹!</li>
        </ul>
      </div>
    </div>
  )
}

export default App
