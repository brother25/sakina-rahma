'use client';

'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { virtualTourConfig, type VirtualTourScene, type HotspotInfo, type HotspotLink } from '@/lib/virtual-tour/config';
import { cn } from '@/lib/utils';
import { ChevronRight, X, Expand, RotateCcw, Compass, MapPin, Info } from 'lucide-react';
import { useTranslations } from 'next-intl';

declare global {
  interface Window {
    Marzipano: any;
  }
}

interface VirtualTourViewerProps {
  className?: string;
  onSceneChange?: (sceneId: string) => void;
}

export function VirtualTourViewer({ className, onSceneChange }: VirtualTourViewerProps) {
  const t = useTranslations('virtualTour');
  const viewerRef = useRef<HTMLDivElement>(null);
  const viewerInstance = useRef<any>(null);
  const currentScene = useRef<string>(virtualTourConfig.initialScene);
  const [isLoading, setIsLoading] = useState(true);
  const [showInfoPanel, setShowInfoPanel] = useState<HotspotInfo | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isAutoRotating, setIsAutoRotating] = useState(virtualTourConfig.autoRotate);
  const [isGyroEnabled, setIsGyroEnabled] = useState(virtualTourConfig.gyroscope);

  const getScene = useCallback((id: string) => {
    return virtualTourConfig.scenes.find((s) => s.id === id);
  }, []);

  const switchScene = useCallback((sceneId: string) => {
    const scene = getScene(sceneId);
    if (!scene || !viewerInstance.current) return;

    currentScene.current = sceneId;
    viewerInstance.current.switchScene(sceneId);
    onSceneChange?.(sceneId);
  }, [getScene, onSceneChange]);

  const handleHotspotClick = useCallback((hotspot: HotspotInfo | HotspotLink) => {
    if (hotspot.type === 'info') {
      setShowInfoPanel(hotspot);
    } else if (hotspot.type === 'link') {
      switchScene(hotspot.targetSceneId);
    }
  }, [switchScene]);

  useEffect(() => {
    if (!viewerRef.current || viewerInstance.current) return;

    const initViewer = async () => {
      try {
        const Marzipano = (await import('marzipano')).default;
        window.Marzipano = Marzipano;

        const viewer = new Marzipano.Viewer(viewerRef.current!, {
          controls: {
            mouseViewMode: 'drag',
            pinchZoom: true,
            friction: 0.3,
          },
        });

        const geometry = new Marzipano.EquirectGeometry([
          { width: 4096 },
          { width: 2048 },
          { width: 1024 },
          { width: 512 },
        ]);

        const limiter = Marzipano.RectilinearView.limit.traditional(1024, 120 * (Math.PI / 180));
        const view = new Marzipano.RectilinearView({ fov: 90 * (Math.PI / 180) }, limiter);

        const scenes: Record<string, any> = {};

        for (const sceneConfig of virtualTourConfig.scenes) {
          const source = Marzipano.ImageUrlSource.fromString(
            sceneConfig.panorama + 'level-{z}/{f}/{y}/{x}.jpg',
            { cubeMapPreviewUrl: sceneConfig.panorama + 'preview.jpg' }
          );

          const scene = viewer.createScene({
            source,
            geometry,
            view: view.clone(),
            pinFirstLevel: true,
          });

          const hotspotContainer = scene.hotspotContainer();

          for (const hotspot of sceneConfig.hotspots) {
            const hotspotElement = document.createElement('div');
            hotspotElement.className = cn(
              'virtual-tour-hotspot',
              hotspot.type === 'info' ? 'hotspot-info' : 'hotspot-link'
            );
            hotspotElement.setAttribute('role', 'button');
            hotspotElement.setAttribute('tabIndex', '0');
            hotspotElement.setAttribute('aria-label', hotspot.type === 'info' ? t('hotspot.info') : t('hotspot.navigate'));

            const icon = document.createElement('span');
            icon.className = 'hotspot-icon';
            icon.innerHTML = hotspot.type === 'info'
              ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>'
              : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';

            hotspotElement.appendChild(icon);

            if (hotspot.type === 'link' && hotspot.label) {
              const label = document.createElement('span');
              label.className = 'hotspot-label';
              label.textContent = hotspot.label.fr;
              hotspotElement.appendChild(label);
            }

            hotspotElement.addEventListener('click', () => handleHotspotClick(hotspot));
            hotspotElement.addEventListener('keydown', (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleHotspotClick(hotspot);
              }
            });

            const hotspotView = new Marzipano.RectilinearView({
              yaw: hotspot.position.yaw,
              pitch: hotspot.position.pitch,
              fov: 1.5,
            });

            hotspotContainer.createHotspot(hotspotView, hotspotElement);
          }

          scenes[sceneConfig.id] = scene;
        }

        viewerInstance.current = { viewer, scenes, switchScene: (id: string) => viewer.switchScene(scenes[id]) };

        const initialScene = scenes[virtualTourConfig.initialScene];
        viewer.switchScene(initialScene);

        if (virtualTourConfig.autoRotate) {
          viewer.startAutoRotate(virtualTourConfig.autoRotateSpeed, virtualTourConfig.autoRotateDelay);
        }

        setIsLoading(false);
      } catch (error) {
        console.error('Failed to initialize virtual tour:', error);
        setIsLoading(false);
      }
    };

    initViewer();

    return () => {
      if (viewerInstance.current) {
        viewerInstance.current.viewer.destroy();
        viewerInstance.current = null;
      }
    };
  }, [handleHotspotClick]);

  const toggleFullscreen = () => {
    if (!viewerRef.current) return;
    if (!isFullscreen) {
      viewerRef.current.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
    setIsFullscreen(!isFullscreen);
  };

  const toggleAutoRotate = () => {
    if (!viewerInstance.current) return;
    if (isAutoRotating) {
      viewerInstance.current.viewer.stopAutoRotate();
    } else {
      viewerInstance.current.viewer.startAutoRotate(virtualTourConfig.autoRotateSpeed, virtualTourConfig.autoRotateDelay);
    }
    setIsAutoRotating(!isAutoRotating);
  };

  const toggleGyro = () => {
    if (!viewerInstance.current) return;
    const newState = !isGyroEnabled;
    viewerInstance.current.viewer.setGyroscope(newState);
    setIsGyroEnabled(newState);
  };

  const currentSceneData = getScene(currentScene.current);

  if (isLoading) {
    return (
      <div
        ref={viewerRef}
        className={cn('relative w-full h-[600px] bg-sahara-100 rounded-2xl flex items-center justify-center', className)}
        role="img"
        aria-label={t('loading')}
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-terracotta-600 border-t-transparent mx-auto mb-4" />
          <p className="text-body text-sahara-600">{t('loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('relative w-full h-[600px] rounded-2xl overflow-hidden bg-sahara-100', className)}>
      <div ref={viewerRef} className="w-full h-full" role="application" aria-label={t('viewer')} />

      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {/* Top Controls */}
        <div className="absolute top-4 left-4 right-4 flex justify-between pointer-events-auto">
          <div className="flex gap-2">
            {virtualTourConfig.sceneSelector && (
              <SceneSelector
                scenes={virtualTourConfig.scenes}
                currentScene={currentScene.current}
                onSelect={switchScene}
              />
            )}
          </div>
          <div className="flex gap-2 justify-end">
            <ControlButton
              onClick={toggleGyro}
              isActive={isGyroEnabled}
              icon={<RotateCcw className="w-5 h-5" />}
              label={t('controls.gyroscope')}
            />
            <ControlButton
              onClick={toggleAutoRotate}
              isActive={isAutoRotating}
              icon={<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></svg>}
              label={t('controls.autoRotate')}
            />
            <ControlButton
              onClick={toggleFullscreen}
              isActive={isFullscreen}
              icon={isFullscreen ? <X className="w-5 h-5" /> : <Expand className="w-5 h-5" />}
              label={t('controls.fullscreen')}
            />
          </div>
        </div>

        {/* Scene Title */}
        {currentSceneData && (
          <div className="absolute top-20 left-4 pointer-events-auto">
            <div className="glass px-4 py-2 rounded-xl text-white text-body font-medium">
              {currentSceneData.name.fr}
            </div>
          </div>
        )}

        {/* Compass */}
        {virtualTourConfig.compass && (
          <CompassIndicator
            viewerInstance={viewerInstance.current}
            className="absolute top-20 right-4 pointer-events-auto"
          />
        )}

        {/* Bottom Controls */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between pointer-events-auto">
          <div className="flex gap-2">
            {virtualTourConfig.minimap && (
              <MinimapIndicator
                scenes={virtualTourConfig.scenes}
                currentScene={currentScene.current}
                onNavigate={switchScene}
              />
            )}
          </div>
        </div>
      </div>

      {/* Info Panel */}
      {showInfoPanel && (
        <InfoPanel
          hotspot={showInfoPanel}
          onClose={() => setShowInfoPanel(null)}
        />
      )}
    </div>
  );
}

function SceneSelector({
  scenes,
  currentScene,
  onSelect,
}: {
  scenes: typeof virtualTourConfig.scenes;
  currentScene: string;
  onSelect: (id: string) => void;
}) {
  const t = useTranslations('virtualTour');
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="glass px-4 py-2 rounded-xl flex items-center gap-2 text-white text-body font-medium pointer-events-auto"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <MapPin className="w-5 h-5" />
        <span>{t('sceneSelector')}</span>
        <ChevronRight className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-strong border border-sahara-100 py-2 animate-slide-down pointer-events-auto z-20" role="listbox">
          {scenes.map((scene) => (
            <button
              key={scene.id}
              onClick={() => {
                onSelect(scene.id);
                setIsOpen(false);
              }}
              role="option"
              aria-selected={scene.id === currentScene}
              className={`w-full px-4 py-3 text-left text-body font-medium transition-colors flex items-center gap-3 ${
                scene.id === currentScene
                  ? 'bg-terracotta-50 text-terracotta-600'
                  : 'text-sahara-700 hover:bg-sahara-50'
              }`}
            >
              <img
                src={scene.thumbnail}
                alt=""
                className="w-10 h-10 rounded-lg object-cover"
                loading="lazy"
              />
              <span>{scene.name.fr}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ControlButton({
  onClick,
  isActive,
  icon,
  label,
}: {
  onClick: () => void;
  isActive: boolean;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`glass px-3 py-2 rounded-xl flex items-center justify-center pointer-events-auto transition-all duration-200 ${
        isActive ? 'bg-terracotta-500/20 text-terracotta-400' : 'text-white hover:bg-white/10'
      }`}
      aria-pressed={isActive}
      aria-label={label}
    >
      {icon}
    </button>
  );
}

function CompassIndicator({
  viewerInstance,
  className,
}: {
  viewerInstance: any;
  className?: string;
}) {
  const [yaw, setYaw] = useState(0);

  useEffect(() => {
    if (!viewerInstance) return;
    const updateCompass = () => {
      const view = viewerInstance.viewer.view();
      if (view) setYaw(view.yaw);
    };
    updateCompass();
    const interval = setInterval(updateCompass, 100);
    return () => clearInterval(interval);
  }, [viewerInstance]);

  return (
    <div className={cn('glass p-2 rounded-xl pointer-events-auto', className)}>
      <Compass className="w-10 h-10 text-white" style={{ transform: `rotate(${yaw}rad)` }} />
    </div>
  );
}

function MinimapIndicator({
  scenes,
  currentScene,
  onNavigate,
}: {
  scenes: typeof virtualTourConfig.scenes;
  currentScene: string;
  onNavigate: (id: string) => void;
}) {
  const t = useTranslations('virtualTour');

  return (
    <div className="glass p-2 rounded-xl pointer-events-auto">
      <div className="flex items-center gap-2">
        <MapPin className="w-4 h-4 text-white/80" />
        <span className="text-white text-body-sm">{t('minimap')}</span>
      </div>
    </div>
  );
}

function InfoPanel({
  hotspot,
  onClose,
}: {
  hotspot: HotspotInfo;
  onClose: () => void;
}) {
  const t = useTranslations('virtualTour');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-auto" role="dialog" aria-modal="true" aria-labelledby="info-title">
      <div className="absolute inset-0 bg-sahara-900/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative bg-white rounded-2xl shadow-strong max-w-md w-full max-h-[80vh] overflow-y-auto animate-scale-in pointer-events-auto">
        <div className="flex items-start justify-between p-6 border-b border-sahara-100">
          <h3 id="info-title" className="font-display text-heading-md text-sahara-900 pr-4">
            {hotspot.title.fr}
          </h3>
          <button
            onClick={onClose}
            className="p-1 text-sahara-400 hover:text-sahara-700 transition-colors flex-shrink-0"
            aria-label={t('close')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">
          {hotspot.image && (
            <img
              src={hotspot.image}
              alt=""
              className="w-full h-48 object-cover rounded-xl mb-4"
              loading="lazy"
            />
          )}
          <p className="text-body text-sahara-700 leading-relaxed">{hotspot.description.fr}</p>
        </div>
      </div>
    </div>
  );
}