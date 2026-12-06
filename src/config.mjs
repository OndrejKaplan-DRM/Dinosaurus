// Verze hry. Jediný zdroj je package.json: sestavení (tools/build.mjs) i vývojový server (vite.config.mjs)
// sem vloží __BUILD__ z tools/build-info.mjs. Testy v Node běží bez sestavení a vidí hodnotu „dev“.
/* global __BUILD__ */
const info = typeof __BUILD__ !== 'undefined' ? __BUILD__ : { version: 'dev', built: 'ze zdrojů', commit: '' };
export const VERSION = info.version;
export const BUILT = info.built;
export const COMMIT = info.commit;
