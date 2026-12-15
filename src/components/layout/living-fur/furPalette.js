/* Adapted from LivingFurFooter by Systra Tools (@systra-tools, MIT License).
 * Recolored and tuned to the Warm Blush Editorial palette (#FFF9F5 / #F2BCCB / #85374E / #402C35). */

export const FUR_PALETTE = {
  // Primary guard-hair strands layered over the recolored blush fur texture
  guardHairs: ['#f2bccb', '#f8d5df', '#e5a4b7', '#d48ca1', '#f4d3bd', '#fce6ec'],
  // Petting burst fibers
  burstParticles: ['#f2bccb', '#f7cfd9', '#e6a5b8', '#f4d3bd'],
  // Mini softie radial base and shading
  miniBaseStops: [
    [0, '#fce2e9'],
    [0.65, '#f2bccb'],
    [1, '#c97e94'],
  ],
  miniShadeStops: [
    [0, 'rgba(255, 249, 245, 0.14)'],
    [0.7, 'rgba(184, 78, 105, 0)'],
    [1, 'rgba(110, 56, 74, 0.30)'],
  ],
  miniRimHairs: ['#f2bccb', '#f9d7df', '#e5a3b6', '#fce7ed'],
  miniEyeStops: [
    [0, '#fffdf9'],
    [0.78, '#f7e7eb'],
    [1, '#d9aeb9'],
  ],
  miniPupil: '#402c35',
  miniCatchlight: '#fff9f5',
  // Wordmark fur fibers on hover/focus
  wordmarkText: '#402c35',
  wordmarkFur: ['#b84e69', '#e5a3b6'],
};
