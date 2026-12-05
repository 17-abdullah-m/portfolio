import { mkdir, copyFile, cp } from 'node:fs/promises';
await mkdir('dist',{recursive:true});
for(const file of ['index.html','style.css','portfolio.css','robots.txt','sitemap.xml','script.js','profile.js','resume.html'])await copyFile(file,`dist/${file}`);
await cp('assets','dist/assets',{recursive:true});
await cp('blog','dist/blog',{recursive:true});
console.log('Static website built in dist/');
