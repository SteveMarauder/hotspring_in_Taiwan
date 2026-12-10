import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url),dist=new URL('dist/',root),out=new URL('docs/',root);
const base='/hotspring_in_Taiwan/',origin='https://stevemarauder.github.io';
const scripts=['app.js','data.js','photos.js','i18n.js','kaohsiung.js','kaohsiung-data.js','kaohsiung-photos.js','kaohsiung-i18n.js','tainan-data.js','tainan-photos.js','tainan-i18n.js'],styles=['styles.css','kaohsiung.css','city-map.css'];
const revision=createHash('sha256').update((await Promise.all([...scripts,...styles].map(file=>readFile(new URL(file,dist),'utf8')))).join('\n')).digest('hex').slice(0,12);
await mkdir(new URL('assets/',out),{recursive:true});
for(const file of scripts)await copyFile(new URL(file,dist),new URL(file,out));
for(const file of ['leaflet.js','leaflet.css','LEAFLET-LICENSE.txt','favicon.svg','spring-hero.webp'])await copyFile(new URL('assets/'+file,dist),new URL('assets/'+file,out));
for(const file of styles){let css=await readFile(new URL(file,dist),'utf8');css=css.replaceAll("'/assets/",`'${base}assets/`);await writeFile(new URL(file,out),css)}
const locales={'zh-TW':['湯旅 YU ATLAS｜台灣溫泉地圖','探索台灣溫泉區與飯店實景照片，查看官方參考價格、交通與泡湯資訊。'],en:['YU ATLAS | Taiwan Hot Spring Guide','Explore Taiwan hot springs with real property photos, official reference rates and bathing guides.'],ja:['湯旅 YU ATLAS｜台湾温泉マップ','台湾の温泉地と宿を実景写真で探す。公式参考料金、アクセス、入浴ガイドをご紹介。'],ko:['YU ATLAS｜대만 온천 지도','실제 시설 사진으로 대만 온천과 숙소를 찾아보세요. 공식 참고 요금·교통·온천 가이드를 제공합니다.']};
const cityMetadata={'zh-TW':['高雄地景與特色景點｜湯旅 YU ATLAS','探索高雄9個特殊地景與特色景點，包含實景照片、交通方式、旅行筆記及中英日韓四語資訊。'],en:['Kaohsiung Landscapes & Sights | YU ATLAS','Discover nine Kaohsiung landscapes and sights with real photos, transport tips and visitor notes in four languages.'],ja:['高雄の地形と見どころ｜湯旅 YU ATLAS','高雄の特徴的な地形と観光スポット9選。実景写真、アクセス、旅のメモを4言語で紹介。'],ko:['가오슝 지형과 명소｜YU ATLAS','실경 사진과 교통·관람 팁으로 가오슝의 특별한 지형과 명소 아홉 곳을 네 언어로 둘러보세요.']};
const tainanMetadata={'zh-TW':['台南景點與溫泉｜湯旅 YU ATLAS','台南8個景點與溫泉：關子嶺、龜丹、古蹟與鹽田。互動地圖、外國旅客評分與中英日韓資訊。'],en:['Tainan Sights & Hot Springs | YU ATLAS','Explore eight Tainan sights, Guanziling and Gueidan hot springs, with an interactive map and visitor planning scores.'],ja:['台南の見どころと温泉｜湯旅 YU ATLAS','台南の8スポットと関子嶺・亀丹温泉。インタラクティブ地図と海外旅行者向け評価で旅を計画。'],ko:['타이난 명소와 온천｜YU ATLAS','관쯔링·구이단 온천과 타이난 명소 여덟 곳을 인터랙티브 지도와 외국인 여행자 평점으로 계획하세요.']};
const templates={};for(const[section,file]of [['','index.html'],['kaohsiung/','kaohsiung.html'],['tainan/','tainan.html']])templates[section]=(await readFile(new URL(file,dist),'utf8')).replace(/(src|href)="(\/[^"?]+\.(?:js|css))"/g,(_,attribute,url)=>`${attribute}="${url}?v=${revision}"`);
function page(locale,section=''){
 const[title,description]=(section==='tainan/'?tainanMetadata:section?cityMetadata:locales)[locale],canonical=origin+base+locale+'/'+section;
 return templates[section].replace('<html lang="zh-TW">',`<html lang="${locale}">`).replace('<meta name="yu-base" content="/">',`<meta name="yu-base" content="${base}">`).replace(/<title>[^<]*<\/title>/,()=>`<title>${title}</title>`).replace(/<meta name="description" content="[^"]*">/,()=>`<meta name="description" content="${description}">`).replaceAll('/zh-TW/',`/${locale}/`).replaceAll('src="/','src="'+base).replaceAll('href="/','href="'+base).replace('</head>',()=>`<link rel="canonical" href="${canonical}">\n${Object.keys(locales).map(code=>`<link rel="alternate" hreflang="${code}" href="${origin+base+code+'/'+section}">`).join('\n')}\n<link rel="alternate" hreflang="x-default" href="${origin+base+(section?'en/'+section:'')}">\n</head>`);
}
await writeFile(new URL('index.html',out),page('zh-TW'));
for(const locale of Object.keys(locales))for(const section of ['', 'kaohsiung/','tainan/']){const folder=locale+'/'+section;await mkdir(new URL(folder,out),{recursive:true});await writeFile(new URL(folder+'index.html',out),page(locale,section))}
await writeFile(new URL('404.html',out),page('en'));await writeFile(new URL('.nojekyll',out),'');
await writeFile(new URL('sitemap.xml',out),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(locales).flatMap(locale=>['','kaohsiung/','tainan/'].map(section=>`<url><loc>${origin+base+locale+'/'+section}</loc></url>`)).join('')}</urlset>`);
console.log(`Built GitHub Pages static site: ${base} (12 routes, 4 languages, versioned assets and alternate links).`);
