import { readFile } from 'node:fs/promises';
import { isAbsolute, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
export const name='skill-mech-design'; export const inject=['skills'];
const SKILL='mech-design-solution', PROVIDER='dsh-skill-mech-design';
const DEFAULT_ROOT=fileURLToPath(new URL('./assets/',import.meta.url));
export function parseFrontmatter(raw,path='<skill>'){
 if(typeof raw!=='string') throw new TypeError('skill content must be a string');
 const m=/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/u.exec(raw);
 if(!m) throw new Error(`${path} 缺少 YAML frontmatter`);
 const lines=m[1].split(/\r?\n/u), i=lines.findIndex(x=>/^description\s*:/u.test(x));
 if(i<0) throw new Error(`${path} 缺少 description`);
 const v=lines[i].replace(/^description\s*:\s*/u,'').trim(); let description=v;
 if(['','>','>-','|','|-'].includes(v)){const a=[];for(const line of lines.slice(i+1)){if(!line.trim()){if(a.length)a.push(' ');continue;}if(!/^\s+\S/u.test(line))break;a.push(line.trim());}description=a.join(' ').replace(/\s+/gu,' ').trim();}
 else description=v.replace(/^(['"])(.*)\1$/u,'$2').trim();
 if(!description) throw new Error(`${path} 的 description 为空`);
 return {description,content:raw.slice(m[0].length).trim()};
}
export function apply(ctx,config={}){
 if(!ctx?.skills||typeof ctx.skills.registerProvider!=='function') throw new TypeError('ctx.skills.registerProvider 不可用');
 const root0=typeof config.assetRoot==='string'&&config.assetRoot.trim()?config.assetRoot.trim():DEFAULT_ROOT;
 if(!isAbsolute(root0)) throw new Error('assetRoot 必须是绝对路径');
 const dir=join(resolve(root0),SKILL), file=join(dir,'SKILL.md'); let last='';
 async function load(signal){if(signal?.aborted)throw signal.reason??new Error('aborted');let raw;
  try{raw=await readFile(file,{encoding:'utf8',signal});}catch(error){if(signal?.aborted)throw error;const msg=String(error);if(msg!==last){last=msg;try{ctx.logger?.warn?.(`skill-mech-design: ${msg}`)}catch{}}return {failed:true,error,persistent:['ENOENT','ENOTDIR','EISDIR'].includes(error?.code)};}
  try{const parsed=parseFrontmatter(raw,file);last='';return {failed:false,...parsed};}catch(error){const msg=String(error);if(msg!==last){last=msg;try{ctx.logger?.warn?.(msg)}catch{}}return {failed:true,error,persistent:true};}
 }
 ctx.skills.registerProvider((control={})=>({name:PROVIDER,
  async list(options={}){const r=await load(options.signal);if(r.failed)return {candidates:[],complete:r.persistent};return {candidates:[{name:SKILL,description:r.description,invocation:{modelInvocable:true,userInvocable:true},provider:PROVIDER,source:'bundled',rank:600,resourceBase:{kind:'directory',path:dir.split(sep).join('/')},locator:file}],complete:true};},
  async get(candidate={},options={}){if(candidate.name&&candidate.name!==SKILL)return undefined;const {rank:_r,locator:_l,...summary}=candidate;const r=await load(options.signal);if(r.failed){if(!r.persistent)throw r.error;try{control.invalidate?.()}catch{}return undefined;}return {...summary,name:SKILL,content:r.content};}
 }));
}
