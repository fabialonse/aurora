import {readFile,writeFile} from "node:fs/promises";
const files={"/":["index.html","text/html;charset=utf-8"],"/manifest.webmanifest":["manifest.webmanifest","application/manifest+json"],"/icon.svg":["icon.svg","image/svg+xml"],"/sw.js":["sw.js","application/javascript;charset=utf-8"]};
const assets={};for(const [path,[file,type]] of Object.entries(files))assets[path]={body:await readFile(new URL("../"+file,import.meta.url),"utf8"),type};
await writeFile(new URL("../assets.mjs",import.meta.url),"export const assets="+JSON.stringify(assets)+";\n");
