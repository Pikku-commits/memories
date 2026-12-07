import {cp,mkdir,readdir} from 'node:fs/promises';
const root=new URL('../',import.meta.url), out=new URL('dist/',root);
await mkdir(out,{recursive:true});
for(const {name} of await readdir(root,{withFileTypes:true})){
  if(/\.(js|css|html)$/.test(name)||['assets','vendor','fonts'].includes(name)){
    await cp(new URL(name,root),new URL(name,out),{recursive:true});
  }
}
console.log('Static website built in dist/');
