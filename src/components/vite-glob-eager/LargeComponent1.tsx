import React from 'react';

// 큰 컴포넌트를 시뮬레이션하기 위한 많은 데이터
const LARGE_DATA = Array.from({ length: 1000 }, (_, i) => ({
  id: i,
  name: `Item ${i}`,
  description: `This is a long description for item ${i} with lots of text to make the bundle larger`,
  metadata: {
    created: new Date().toISOString(),
    modified: new Date().toISOString(),
    tags: [`tag-${i}`, `category-${i % 10}`, `type-${i % 5}`]
  }
}));

const LARGE_FUNCTIONS = {
  processData: (data: typeof LARGE_DATA) => {
    return data.map(item => ({
      ...item,
      processed: true,
      hash: btoa(JSON.stringify(item)).slice(0, 10)
    }));
  },
  
  filterData: (data: typeof LARGE_DATA, query: string) => {
    return data.filter(item => 
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase())
    );
  },
  
  sortData: (data: typeof LARGE_DATA, field: keyof typeof LARGE_DATA[0]) => {
    return [...data].sort((a, b) => {
      const aVal = a[field];
      const bVal = b[field];
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return aVal.localeCompare(bVal);
      }
      return 0;
    });
  }
};

const LargeComponent1: React.FC = () => {
  console.log('🔵 LargeComponent1 loaded!');
  const [processedData, setProcessedData] = React.useState<any[]>([]);

  React.useEffect(() => {
    console.log('🔵 LargeComponent1 processing large data...');
    const processed = LARGE_FUNCTIONS.processData(LARGE_DATA);
    setProcessedData(processed.slice(0, 10)); // 처음 10개만 표시
  }, []);

  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #2196F3', 
      borderRadius: '8px',
      backgroundColor: '#E3F2FD'
    }}>
      <h3>🔵 Large Component 1 (Chunk 1)</h3>
      <p>This is a large component with lots of data processing.</p>
      <p>Data processed: {processedData.length} items</p>
      
      <div style={{ marginTop: '10px', maxHeight: '200px', overflowY: 'auto' }}>
        {processedData.map((item, index) => (
          <div key={item.id} style={{ 
            padding: '5px', 
            margin: '2px 0', 
            backgroundColor: '#BBDEFB',
            borderRadius: '4px',
            fontSize: '12px'
          }}>
            <strong>{item.name}</strong> - {item.hash}
          </div>
        ))}
      </div>
      
      <button 
        onClick={() => {
          const filtered = LARGE_FUNCTIONS.filterData(LARGE_DATA, 'Item 1');
          console.log('🔵 Filtered results:', filtered.length);
          alert(`Found ${filtered.length} items matching "Item 1"`);
        }}
        style={{
          marginTop: '10px',
          padding: '8px 16px',
          backgroundColor: '#2196F3',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Filter Large Data
      </button>
    </div>
  );
};

export default LargeComponent1;