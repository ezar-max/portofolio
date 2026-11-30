export interface CarConfig {
  id: string;
  url: string;
  name: string;
  brand: string;
  year: string;
  spec: string;
  /** World [x, y, z] position in the garage */
  position: [number, number, number];
  /** Placement yaw around Y axis (radians) so the car faces diagonally toward camera */
  rotationY: number;
  /** Intrinsic model alignment rotation around Y (radians) to normalize front to +Z */
  modelForwardOffsetY: number;
  /** Target real-world length in meters for bounding-box auto-scaling */
  targetLength: number;
  /** Accent highlight color */
  accentColor: string;
  /** Formation side */
  side: 'left' | 'right';
}

export type NavSectionId =
  | 'beranda'
  | 'tentang'
  | 'pendidikan'
  | 'prestasi'
  | 'pengalaman'
  | 'keahlian'
  | 'proyek'
  | 'cita-cita'
  | 'kontak';
