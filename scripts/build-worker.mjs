import {readFile,writeFile} from "node:fs/promises";
const files={"/":["index.html","text/html;charset=utf-8"],"/manifest.webmanifest":["manifest.webmanifest","application/manifest+json"],"/icon.svg":["icon.svg","image/svg+xml"],"/sw.js":["sw.js","application/javascript;charset=utf-8"],"/apple-touch-icon.png":["apple-touch-icon.png","image/png"],"/icon-192.png":["icon-192.png","image/png"],"/icon-512.png":["icon-512.png","image/png"]};
const assets={};for(const [path,[file,type]] of Object.entries(files)){const url=new URL("../"+file,import.meta.url);assets[path]=type==="image/png"?{base64:(await readFile(url)).toString("base64"),type}:{body:await readFile(url,"utf8"),type}}
await writeFile(new URL("../assets.mjs",import.meta.url),"export const assets="+JSON.stringify(assets)+";\n");
