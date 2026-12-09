// Resolves once the hero 3D scene has drawn its first frames (or failed and fallen back),
// so the preloader hides shader compilation instead of revealing a janky first frame.
let resolveFn
export const heroReady = new Promise((r) => (resolveFn = r))
export const markHeroReady = () => resolveFn()
