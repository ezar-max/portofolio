import { carFiles } from 'virtual:models-manifest';
import type { CarConfig } from '../types/models';

interface CarMetadataPreset {
  match: string;
  id: string;
  name: string;
  brand: string;
  year: string;
  spec: string;
  modelForwardOffsetY: number;
  targetLength: number;
  rotationY: number;
}

const CAR_PRESETS: CarMetadataPreset[] = [
  {
    match: 'lamborghini_aventador',
    id: 'lamborghini_aventador',
    name: 'Lamborghini Aventador',
    brand: 'Lamborghini',
    year: 'V12',
    spec: '6.5L Naturally Aspirated V12 · 770 HP',
    modelForwardOffsetY: 0,
    targetLength: 5.45,
    rotationY: -0.52,
  },
  {
    match: 'bugatti_chiron',
    id: 'bugatti_chiron_sport',
    name: 'Bugatti Chiron Sport',
    brand: 'Bugatti',
    year: '2020',
    spec: '8.0L Quad-Turbo W16 · 1,500 HP',
    // Verified GLB world bounds: headlights sit along -X, taillights along +X
    modelForwardOffsetY: Math.PI / 2,
    targetLength: 5.45,
    rotationY: -0.52,
  },
  {
    match: 'koenigsegg_gemera',
    id: 'koenigsegg_gemera',
    name: 'Koenigsegg Gemera',
    brand: 'Koenigsegg',
    year: '2021',
    spec: '2.0L Twin-Turbo + 3 E-Motors · 1,700 HP',
    modelForwardOffsetY: 0,
    targetLength: 5.45,
    rotationY: -0.52,
  },
  {
    match: 'ferrari_sf90',
    id: 'ferrari_sf90_xx_stradale',
    name: 'Ferrari SF90 XX Stradale',
    brand: 'Ferrari',
    year: '2023',
    spec: '4.0L Twin-Turbo V8 Hybrid · 1,016 HP',
    modelForwardOffsetY: 0,
    targetLength: 5.45,
    rotationY: -0.52,
  },
];

function formatFallbackName(url: string): string {
  const base = url.split('/').pop()?.replace(/\.glb$/i, '') ?? 'Custom Car';
  return base
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function buildCarCatalog(): CarConfig[] {
  const sourceUrls =
    carFiles.length > 0 ? carFiles : ['/models/lamborghini_aventador.glb'];

  const matched: CarConfig[] = [];
  const usedUrls = new Set<string>();

  for (const preset of CAR_PRESETS) {
    const url = sourceUrls.find((item) => item.toLowerCase().includes(preset.match));
    if (!url) continue;
    usedUrls.add(url);
    matched.push({
      id: preset.id,
      url,
      name: preset.name,
      brand: preset.brand,
      year: preset.year,
      spec: preset.spec,
      position: [0, 0, 0],
      rotationY: preset.rotationY,
      modelForwardOffsetY: preset.modelForwardOffsetY,
      targetLength: preset.targetLength,
      accentColor: '#A1A1AA',
      side: 'right',
    });
  }

  // Include any extra .glb added dynamically under public/models
  for (const url of sourceUrls) {
    if (usedUrls.has(url)) continue;
    const prettyName = formatFallbackName(url);
    const firstWord = prettyName.split(' ')[0] || 'Custom';
    matched.push({
      id: url.toLowerCase().replace(/[^a-z0-9]+/g, '_'),
      url,
      name: prettyName,
      brand: firstWord,
      year: '3D',
      spec: 'Custom 3D Showroom Showcase',
      position: [0, 0, 0],
      rotationY: -0.52,
      modelForwardOffsetY: 0,
      targetLength: 5.45,
      accentColor: '#A1A1AA',
      side: 'right',
    });
  }

  return matched;
}

export const CAR_MODELS: CarConfig[] = buildCarCatalog();
export const HERO_CAR: CarConfig = CAR_MODELS[0];
