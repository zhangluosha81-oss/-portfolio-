import {readFile,stat} from 'node:fs/promises';
const base=new URL('./public/',import.meta.url);
const html=(await Promise.all(['index.html','about.html','visual.html','film.html','social.html'].map(f=>readFile(new URL('./'+f,import.meta.url),'utf8')))).join('\n');
const css=(await Promise.all(['fonts.css','theme.css','style.css','motion.css','homepage.css','about.css','project.css'].map(f=>readFile(new URL('./src/'+f,import.meta.url),'utf8')))).join('\n');
const paths=[...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map(m=>m[1]).filter(s=>!s.startsWith('mailto:')&&!s.startsWith('/src/')&&!s.split('#')[0].endsWith('.html')).map(s=>s.replace(/^\//,''));
paths.push(...[...css.matchAll(/url\(['"]?([^)'"\s]+)['"]?\)/g)].map(m=>m[1].replace(/^\//,'')));
paths.push(...['img03.png','img02.png','img04.png','img07.png','img05.png','img06.png'].map(f=>'assets/'+f));
paths.push(...['about-portrait.png','about-flower.svg','about-foil.svg'].map(f=>'assets/'+f));
const projectAssets=JSON.parse(await readFile(new URL('./reference/project-assets.json',import.meta.url),'utf8'));
paths.push(...projectAssets.map(a=>a.path.replace(/^public\//,'')),'assets/projects/caught-it.mp4');
paths.push('assets/projects/caught-it-mobile-v2.mp4','assets/projects/caught-it-low-v2.mp4');
for(const p of new Set(paths)){const info=await stat(new URL(p,base));if(!info.size)throw new Error('Empty asset: '+p);}
console.log(`PASS: ${new Set(paths).size} local resources exist and are nonempty.`);
