import { Component, type ReactNode, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { PrecisionCore } from '../models/PrecisionCore';
import { CoreFallback } from './CoreFallback';

interface CoreCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isMobile: boolean;
  reducedMotion: boolean;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <CoreFallback />;
    }
    return this.props.children;
  }
}

export default function CoreCanvas({
  scrollProgressRef,
  isMobile,
  reducedMotion,
}: CoreCanvasProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const onVisibilityChange = () => {
      setIsVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  return (
    <CanvasErrorBoundary>
      <div
        className="pointer-events-none fixed inset-0 z-0 select-none opacity-85"
        aria-hidden="true"
      >
        <Canvas
          frameloop={isVisible ? 'always' : 'demand'}
          dpr={[1, isMobile ? 1.5 : 2]}
          camera={{ position: [0, 0.35, 6.2], fov: 38, near: 0.1, far: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[5, 7, 5]} intensity={1.7} color="#f3f1ec" />
          <directionalLight position={[-6, -3, 3]} intensity={0.85} color="#d4b483" />
          <pointLight position={[0, 2.5, -3]} intensity={0.95} color="#e2dfd7" />
          <pointLight position={[3, -3, 2]} intensity={0.65} color="#b39567" />

          <PrecisionCore
            scrollProgressRef={scrollProgressRef}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
