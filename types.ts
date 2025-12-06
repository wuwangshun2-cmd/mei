export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export interface DecorationProps {
  position: [number, number, number];
  color?: string;
  scale?: number;
}

export enum OrnamentType {
  SPHERE = 'SPHERE',
  DROP = 'DROP',
  DIAMOND = 'DIAMOND'
}

export interface TreeConfig {
  layers: number;
  height: number;
  baseRadius: number;
  color: string;
}
