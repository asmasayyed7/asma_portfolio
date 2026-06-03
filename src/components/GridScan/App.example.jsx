import GridScan from './GridScan';

/**
 * Example usage of the optimized, high-performance GridScan component
 * in a portfolio landing page or sections.
 */
export function GridScanDemo() {
  return (
    <div className="relative min-h-screen bg-black flex flex-col items-center justify-center p-8 overflow-hidden">
      
      {/* Title/Header telemetry style */}
      <div className="absolute top-12 left-12 font-mono text-xs text-purple-accent/60 tracking-wider">
        SYSTEM_SCANNER: INERTIAL_GRID_V2.0
      </div>

      <div className="relative z-10 text-center max-w-xl mb-8 space-y-4">
        <h1 className="text-4xl font-light text-white tracking-wide">
          Cyberpunk Grid Scanner
        </h1>
        <p className="text-muted-foreground text-sm font-mono leading-relaxed">
          Hover your mouse to skew, rotate, and interact with the dimensional grid. Click anywhere within the grid boundary to trigger a sonar pulse scan.
        </p>
      </div>

      {/* GridScan Container */}
      <div 
        className="relative w-full max-w-4xl h-[600px] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
        style={{ position: 'relative' }}
      >
        <GridScan
          sensitivity={0.55}
          lineThickness={1}
          linesColor="#2F293A"
          gridScale={0.1}
          scanColor="#FF9FFC"
          scanOpacity={0.4}
          enablePost={true}
          bloomIntensity={0.6}
          chromaticAberration={0.002}
          noiseIntensity={0.01}
          lineJitter={0.1}
          scanGlow={0.5}
          scanSoftness={2}
          enableWebcam={false} // Deprecated/Removed, kept for backward compatibility
          showPreview={false}   // Deprecated/Removed, kept for backward compatibility
        />

        {/* Dynamic HUD telemetry overlay inside the container */}
        <div className="absolute bottom-6 left-6 font-mono text-[9px] text-purple-accent/60 tracking-wider z-20 bg-black/40 px-2 py-1 rounded backdrop-blur-sm border border-purple-accent/10">
          GRID_RESOLUTION: HIGH // COORD_LOC: INTERACTIVE
        </div>
        
        <div className="absolute bottom-6 right-6 font-mono text-[9px] text-white/40 tracking-wider z-20 bg-black/40 px-2 py-1 rounded backdrop-blur-sm border border-white/5">
          RENDERER: THREE_WEBGL_2.0
        </div>
      </div>
    </div>
  );
}

export default GridScanDemo;
