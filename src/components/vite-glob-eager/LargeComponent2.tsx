import React from 'react';

// 큰 컴포넌트를 시뮬레이션하기 위한 많은 차트 데이터
const CHART_DATA = Array.from({ length: 500 }, (_, i) => ({
  id: i,
  value: Math.random() * 100,
  label: `Point ${i}`,
  category: `Category ${i % 20}`,
  timestamp: new Date(Date.now() - i * 60000).toISOString()
}));

const CHART_UTILS = {
  calculateStats: (data: typeof CHART_DATA) => {
    const values = data.map(d => d.value);
    return {
      min: Math.min(...values),
      max: Math.max(...values),
      avg: values.reduce((a, b) => a + b, 0) / values.length,
      total: values.reduce((a, b) => a + b, 0)
    };
  },
  
  generateChart: (data: typeof CHART_DATA) => {
    return data.map(point => ({
      ...point,
      normalized: (point.value / 100) * 50, // 정규화
      color: point.value > 50 ? '#4CAF50' : '#F44336'
    }));
  },
  
  groupByCategory: (data: typeof CHART_DATA) => {
    const groups: Record<string, typeof CHART_DATA> = {};
    data.forEach(item => {
      if (!groups[item.category]) {
        groups[item.category] = [];
      }
      groups[item.category].push(item);
    });
    return groups;
  }
};

interface ProcessedData {
  id: number;
  value: number;
  label: string;
  category: string;
  timestamp: string;
  normalized: number;
  color: string;
}

const LargeComponent2: React.FC = () => {
  console.log('🟢 LargeComponent2 loaded!');
  const [chartData, setChartData] = React.useState<ProcessedData[]>([]);
  const [stats, setStats] = React.useState<any>(null);

  React.useEffect(() => {
    console.log('🟢 LargeComponent2 processing chart data...');
    const processed = CHART_UTILS.generateChart(CHART_DATA);
    const calculatedStats = CHART_UTILS.calculateStats(CHART_DATA);
    
    setChartData(processed.slice(0, 20)); // 처음 20개만 표시
    setStats(calculatedStats);
  }, []);

  const handleAnalyze = () => {
    const grouped = CHART_UTILS.groupByCategory(CHART_DATA);
    const categoryCount = Object.keys(grouped).length;
    console.log('🟢 Chart analysis:', { categoryCount, totalPoints: CHART_DATA.length });
    alert(`Chart Analysis: ${categoryCount} categories, ${CHART_DATA.length} total points`);
  };

  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #4CAF50', 
      borderRadius: '8px',
      backgroundColor: '#E8F5E8'
    }}>
      <h3>🟢 Large Component 2 (Chunk 2)</h3>
      <p>This is another large component with chart data processing.</p>
      
      {stats && (
        <div style={{ 
          padding: '10px', 
          backgroundColor: '#C8E6C9', 
          borderRadius: '4px', 
          marginBottom: '10px' 
        }}>
          <h4>Statistics:</h4>
          <p>Min: {stats.min.toFixed(2)} | Max: {stats.max.toFixed(2)} | Avg: {stats.avg.toFixed(2)}</p>
          <p>Total: {stats.total.toFixed(2)}</p>
        </div>
      )}
      
      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: '5px', 
        marginBottom: '10px',
        maxHeight: '200px',
        overflowY: 'auto'
      }}>
        {chartData.map((point) => (
          <div 
            key={point.id}
            style={{
              width: '30px',
              height: `${point.normalized}px`,
              backgroundColor: point.color,
              borderRadius: '2px',
              title: `${point.label}: ${point.value.toFixed(2)}`
            }}
            title={`${point.label}: ${point.value.toFixed(2)}`}
          />
        ))}
      </div>
      
      <button 
        onClick={handleAnalyze}
        style={{
          padding: '8px 16px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Analyze Chart Data
      </button>
    </div>
  );
};

export default LargeComponent2;