export interface EmbeddingMotionState {
  targetScroll: number
  scrollProgress: number
  targetPointerX: number
  targetPointerY: number
  pointerX: number
  pointerY: number
  activeCluster: number
  targetClusterFocus: number
  clusterFocus: number
}

/**
 * Shared mutable state read inside R3F `useFrame` so scroll and pointer updates
 * never trigger React component re-renders.
 */
export const embeddingState: EmbeddingMotionState = {
  targetScroll: 0,
  scrollProgress: 0,
  targetPointerX: 0,
  targetPointerY: 0,
  pointerX: 0,
  pointerY: 0,
  activeCluster: 0,
  targetClusterFocus: 0,
  clusterFocus: 0,
}
