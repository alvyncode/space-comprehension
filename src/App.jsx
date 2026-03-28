import React from 'react';
import GridBackground from './components/GridBackground';

function App() {
  return (
    <div className="app-container">
      <GridBackground />
      
      <main style={{ position: 'relative', zIndex: 1, padding: '50px', color: '#333' }}>
        
      </main>
    </div>
  );
}

export default App;