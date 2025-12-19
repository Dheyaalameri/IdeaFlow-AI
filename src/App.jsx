import React from 'react';
import { MindMapProvider } from './context/MindMapContext';
import MindMapCanvas from './components/MindMap/MindMapCanvas';
import InputOverlay from './components/UI/InputOverlay';
import ExportControls from './components/UI/ExportControls';
import './index.css';

function App() {
  return (
    <MindMapProvider>
      <div className="relative w-screen h-screen overflow-hidden bg-nebula-bg text-white">
        <InputOverlay />
        <MindMapCanvas />
        <ExportControls />

        {/* Ambient Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-purple/20 rounded-full blur-[120px] animate-pulse-slow"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-cyan/20 rounded-full blur-[120px] animate-pulse-slow delay-1000"></div>
        </div>
      </div>
    </MindMapProvider>
  );
}

export default App;
