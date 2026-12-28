/*
 * Stub matchMedia with the given reduced-motion result, which specs can change
 * per test via `window.matchMedia.returns`. Restoring puts back the original
 * from jsdom, keeping the stub out of the other spec files.
 */
global.stubMatchMedia = (matches) => {
  sinon.replace(window, "matchMedia", sinon.stub().returns({ "matches": matches }));
};
