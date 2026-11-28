export interface HotspotInfo {
  id: string;
  type: 'info';
  title: { fr: string; en: string; ar: string };
  description: { fr: string; en: string; ar: string };
  image?: string;
  position: { yaw: number; pitch: number };
}

export interface HotspotLink {
  id: string;
  type: 'link';
  targetSceneId: string;
  position: { yaw: number; pitch: number };
  label?: { fr: string; en: string; ar: string };
}

export interface VirtualTourScene {
  id: string;
  name: { fr: string; en: string; ar: string };
  panorama: string;
  thumbnail: string;
  initialView: {
    yaw: number;
    pitch: number;
    fov: number;
  };
  hotspots: (HotspotInfo | HotspotLink)[];
}

export interface VirtualTourConfig {
  scenes: VirtualTourScene[];
  initialScene: string;
  autoRotate: boolean;
  autoRotateSpeed: number;
  autoRotateDelay: number;
  gyroscope: boolean;
  fullscreenButton: boolean;
  sceneSelector: boolean;
  minimap: boolean;
  compass: boolean;
}

export const virtualTourConfig: VirtualTourConfig = {
  scenes: [
    {
      id: 'salon',
      name: { fr: 'Salon Principal', en: 'Main Lounge', ar: 'الصالون الرئيسي' },
      panorama: '/images/virtual-tour/panoramas/salon-360/',
      thumbnail: '/images/virtual-tour/thumbnails/salon.webp',
      initialView: { yaw: 0, pitch: 0, fov: 90 },
      hotspots: [
        {
          id: 'salon-info-1',
          type: 'info',
          title: { fr: 'Cheminée traditionnelle', en: 'Traditional Fireplace', ar: 'مدفأة تقليدية' },
          description: { fr: 'Cheminée en tadelakt faite main, cœur chaleureux du salon.', en: 'Handmade tadelakt fireplace, the warm heart of the lounge.', ar: 'مدفأة تادلكت يدوية، القلب الدافئ للصالون.' },
          position: { yaw: -0.5, pitch: 0.1 },
        },
        {
          id: 'salon-to-terrasse',
          type: 'link',
          targetSceneId: 'terrasse',
          label: { fr: 'Vers la terrasse', en: 'To the terrace', ar: 'نحو التراس' },
          position: { yaw: 1.5, pitch: 0 },
        },
        {
          id: 'salon-to-chambre',
          type: 'link',
          targetSceneId: 'chambre-1',
          label: { fr: 'Vers la chambre', en: 'To the bedroom', ar: 'نحو الغرفة' },
          position: { yaw: -1.5, pitch: 0 },
        },
      ],
    },
    {
      id: 'chambre-1',
      name: { fr: 'Chambre Atlas', en: 'Atlas Room', ar: 'غرفة الأطلس' },
      panorama: '/images/virtual-tour/panoramas/chambre-1-360/',
      thumbnail: '/images/virtual-tour/thumbnails/chambre-1.webp',
      initialView: { yaw: 0, pitch: 0, fov: 90 },
      hotspots: [
        {
          id: 'chambre-info-1',
          type: 'info',
          title: { fr: 'Lit king-size', en: 'King-size Bed', ar: 'سرير بحجم كينغ' },
          description: { fr: 'Literie haut de gamme pour un sommeil réparateur.', en: 'Premium bedding for restorative sleep.', ar: 'فراش فاخر لنوم مريح.' },
          position: { yaw: 0, pitch: 0.2 },
        },
        {
          id: 'chambre-to-salon',
          type: 'link',
          targetSceneId: 'salon',
          label: { fr: 'Vers le salon', en: 'To the lounge', ar: 'نحو الصالون' },
          position: { yaw: 3.14, pitch: 0 },
        },
      ],
    },
    {
      id: 'terrasse',
      name: { fr: 'Terrasse Panoramique', en: 'Panoramic Terrace', ar: 'التراس البانورامي' },
      panorama: '/images/virtual-tour/panoramas/terrasse-360/',
      thumbnail: '/images/virtual-tour/thumbnails/terrasse.webp',
      initialView: { yaw: 0, pitch: -0.2, fov: 95 },
      hotspots: [
        {
          id: 'terrasse-info-1',
          type: 'info',
          title: { fr: 'Vue sur l\'Atlas', en: 'Atlas View', ar: 'إطلالة على الأطلس' },
          description: { fr: 'Panorama à 180° sur les sommets enneigés du Haut Atlas.', en: '180° panorama of the snow-capped High Atlas peaks.', ar: 'بانوراما ١٨٠ درجة على قمم الأطلس العليا المغطاة بالثلوج.' },
          position: { yaw: 0, pitch: -0.3 },
        },
        {
          id: 'terrasse-to-jardin',
          type: 'link',
          targetSceneId: 'jardin',
          label: { fr: 'Vers le jardin', en: 'To the garden', ar: 'نحو الحديقة' },
          position: { yaw: 1.5, pitch: 0.3 },
        },
        {
          id: 'terrasse-to-salon',
          type: 'link',
          targetSceneId: 'salon',
          label: { fr: 'Vers le salon', en: 'To the lounge', ar: 'نحو الصالون' },
          position: { yaw: -1.5, pitch: 0 },
        },
      ],
    },
    {
      id: 'jardin',
      name: { fr: 'Jardin & Piscine', en: 'Garden & Pool', ar: 'الحديقة والمسبح' },
      panorama: '/images/virtual-tour/panoramas/jardin-360/',
      thumbnail: '/images/virtual-tour/thumbnails/jardin.webp',
      initialView: { yaw: 0, pitch: 0.1, fov: 90 },
      hotspots: [
        {
          id: 'jardin-info-1',
          type: 'info',
          title: { fr: 'Piscine à débordement', en: 'Infinity Pool', ar: 'مسبح لانهائي' },
          description: { fr: 'Piscine chauffée avec vue imprenable sur les montagnes.', en: 'Heated pool with breathtaking mountain views.', ar: 'مسبح مدفأ بإطلالة خلابة على الجبال.' },
          position: { yaw: -0.8, pitch: 0.2 },
        },
        {
          id: 'jardin-to-terrasse',
          type: 'link',
          targetSceneId: 'terrasse',
          label: { fr: 'Vers la terrasse', en: 'To the terrace', ar: 'نحو التراس' },
          position: { yaw: 3.14, pitch: 0 },
        },
        {
          id: 'jardin-to-hammam',
          type: 'link',
          targetSceneId: 'hammam',
          label: { fr: 'Vers le hammam', en: 'To the hammam', ar: 'نحو الحمام' },
          position: { yaw: 0.8, pitch: 0.3 },
        },
      ],
    },
    {
      id: 'hammam',
      name: { fr: 'Hammam Traditionnel', en: 'Traditional Hammam', ar: 'الحمام التقليدي' },
      panorama: '/images/virtual-tour/panoramas/hammam-360/',
      thumbnail: '/images/virtual-tour/thumbnails/hammam.webp',
      initialView: { yaw: 0, pitch: 0, fov: 85 },
      hotspots: [
        {
          id: 'hammam-info-1',
          type: 'info',
          title: { fr: 'Hammam en tadelakt', en: 'Tadelakt Hammam', ar: 'حمام تادلكت' },
          description: { fr: 'Authentique hammam marocain aux vertus purifiantes.', en: 'Authentic Moroccan hammam with purifying virtues.', ar: 'حمام مغربي أصيل بفضائله المطهرة.' },
          position: { yaw: 0, pitch: 0.1 },
        },
        {
          id: 'hammam-to-jardin',
          type: 'link',
          targetSceneId: 'jardin',
          label: { fr: 'Vers le jardin', en: 'To the garden', ar: 'نحو الحديقة' },
          position: { yaw: 3.14, pitch: 0 },
        },
      ],
    },
  ],
  initialScene: 'salon',
  autoRotate: true,
  autoRotateSpeed: 0.05,
  autoRotateDelay: 3000,
  gyroscope: true,
  fullscreenButton: true,
  sceneSelector: true,
  minimap: true,
  compass: true,
};