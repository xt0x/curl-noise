export interface Vec2 {
	x: number;
	y: number;
}

export interface Vec3 {
	x: number;
	y: number;
	z: number;
}

export interface Vec4 {
	x: number;
	y: number;
	z: number;
	w: number;
}

export interface Domain2 {
	min: Vec2;
	max: Vec2;
}

export interface Domain3 {
  min: Vec3;
  max: Vec3;
}

export type Potential2 = (p: Vec2, t: number) => number;
export type Potential3 = (p: Vec3, t: number) => Vec3;

export type VectorField2 = (p: Vec2, t: number) => Vec2;
export type VectorField3 = (p: Vec3, t: number) => Vec3;

export interface SignedDistance2 {
  distance(p: Vec2): number;
}

export interface SignedDistance3 {
  distance(p: Vec3): number;
  gradient(p: Vec3): Vec3;
}

export interface ClosestPointProvider2 {
  closestPoint(p: Vec2): { point: Vec2; normal: Vec2 };
}

export interface ClosestPointProvider3 {
  closestPoint(p: Vec3): { point: Vec3; normal: Vec3 };
}

export interface SharpFeatureDistance3 {
  distanceToSharpFeature(p: Vec3): number;
}
