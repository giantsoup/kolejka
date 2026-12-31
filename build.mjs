import {createHash} from 'node:crypto';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
const txt=p=>read(p,'utf8');
const embedded=(p,type)=>'data:'+type+';base64,'+read(p).toString('base64');
const fontCSS=txt('assets/fonts/fonts.css').replace(/url\(([^)]+)\)/g,(_,file)=>'url('+embedded('assets/fonts/'+file,'font/woff2')+')');
const license=['anton','barlow','ibm-plex-mono'].map(font=>txt('assets/fonts/'+font+'.txt')).join('\n');
const src=['language','rules','illustrate','board','guide','offline','update','app'].map(name=>txt('src/'+name+'.js')).join('\n');
const page=txt('src/template.html')
 .replace('/*FONTS*/',()=>fontCSS)
 .replace('/*CSS*/',()=>txt('src/style.css'))
 .replace('/*APP*/',()=>src)
 .replace('<!--LICENSE-->',()=>'<!-- Embedded fonts, including Barlow Condensed\n'+license+'\n-->')
 .replaceAll('STREET_IMAGE',()=>embedded('assets/street.webp','image/webp'))
 .replaceAll('BOARD_IMAGE',()=>embedded('assets/board.webp','image/webp'));
write('docs/index.html',page);
write('docs/update.html',txt('src/update.html').replace('/*UPDATE*/',()=>txt('src/language.js')+'\n'+txt('src/update.js')));
const integrity='sha256-'+createHash('sha256').update(page).digest('base64');
const hash=createHash('sha256');
for (const file of ['index.html','manifest.webmanifest','apple-touch-icon.png','icon-32.png','icon-192.png','icon-512.png']) hash.update(read('docs/'+file));
write('docs/sw.js',txt('src/sw.js').replace('GUIDE_INTEGRITY',integrity).replace('CACHE_VERSION',hash.digest('hex').slice(0,16)));
console.log('Built index.html, '+Math.ceil(Buffer.byteLength(page)/1024)+' KiB');
