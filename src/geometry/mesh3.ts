import type {
  ClosestPointProvider3,
  SharpFeatureDistance3,
  SignedDistance3,
  Vec3,
} from "../core/types";

export interface Mesh3Backend extends SignedDistance3, ClosestPointProvider3, SharpFeatureDistance3 {}

export function mesh3Sdf(backend: Mesh3Backend): SignedDistance3 {
  return {
    distance: (p: Vec3) => backend.distance(p),
    gradient: (p: Vec3) => backend.gradient(p),
  };
}

export function mesh3Closest(backend: Mesh3Backend): ClosestPointProvider3 {
  return {
    closestPoint: (p: Vec3) => backend.closestPoint(p),
  };
}

export function mesh3Sharp(backend: Mesh3Backend): SharpFeatureDistance3 {
  return {
    distanceToSharpFeature: (p: Vec3) => backend.distanceToSharpFeature(p),
  };
}
