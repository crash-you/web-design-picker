// Node 内建测试，不申请网络权限，不启动浏览器。渲染验收见 CONTRIBUTING.md。
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
const root=new URL('../skills/web-design-picker/',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
const html=read('assets/workbench.html');
const script=html.split('<script>')[1].split('</script>')[0];

// 只对可信的本地模板运行。给控制器提供最小 DOM，以便独立检查状态变换。
function app(store=new Map()){
 const nodes=new Map();
 function make(){
  return {style:{},dataset:{},kids:[],clientWidth:900,clientHeight:700,
   contentWindow:{scrollY:0},classList:{add(){},toggle(){},contains(){return false}},
   insertAdjacentHTML(){},setAttribute(){},replaceChildren(){this.kids=[]},append(...kids){this.kids.push(...kids)},
   showModal(){},close(){},click(){this.onclick?.()}};
 }
 const get=id=>{if(!nodes.has(id))nodes.set(id,make());return nodes.get(id)};
 const dom={querySelector:get,getElementById:get,querySelectorAll:()=>[],body:make(),createElement:make};
 const env={
  localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},
  document:dom,window:{addEventListener(){}},matchMedia:()=>({matches:false}),
  ResizeObserver:class{observe(){}},setTimeout(){},clearTimeout(){}
 };
 runInNewContext(script,env);
 return (expression)=>runInNewContext(expression,env);
}
test('Skill 定义、界面入口与内部链接一致',()=>{
 const md=read('SKILL.md');
 assert.match(md,/^---\nname: web-design-picker\ndescription: [^\n]+\n---/);
 assert.match(read('agents/openai.yaml'),/\$web-design-picker/);
 for(const match of md.matchAll(/\]\(((?:assets|references)\/[^)]+)\)/g))assert.ok(read(match[1]).length);
 assert.doesNotMatch(html,/<(?:script|link|img)[^>]+(?:src|href)=["']https?:/i);
});
test('三种布局、四组配色与首页和详情模板',()=>{
 const run=app();
 for(let i=0;i<3;i++)for(let c=0;c<4;c++){
  run(`switchLayout(${i});commit({...current,...palette(${c})})`);
  assert.equal(run('valid(current)'),true);
  assert.ok(run('contrast(current.ink,current.paper)')>=4.5);
  assert.ok(run('contrast(current.accent,current.paper)')>=4.5);
  assert.ok(run('preview.srcdoc').includes('class="l'+i+'"'));
  assert.ok(run('preview.srcdoc').includes('data-trip'));
  for(let n=0;n<3;n++)assert.ok(run('paintSite(current,1,'+n+')').includes('返回目录'));
 }
});
test('锁定、撤销、重做、保存、对比和刷新',()=>{
 const store=new Map(), run=app(store);
 run("locked.add('colors');change('accent','#ac4528');switchLayout(1)");
 assert.equal(run('current.accent'),'#ac4528');
 run("$('undo').click()");assert.equal(run('current.layout'),0);
 run("$('redo').click();$('save').click();change('body',19);$('compare').click()");
 assert.ok(run('preview.srcdoc').includes('--wdp-body: 16px'));
 run("$('compare').click()");assert.ok(run('preview.srcdoc').includes('--wdp-body: 19px'));
 const next=app(store);
 assert.equal(next('current.body'),19);
 assert.equal(next('saved[0].layout'),1);assert.equal(next("locked.has('colors')"),true);
 next("$('reset').click()");assert.equal(next('current.body'),16);
});
test('五份文件从同一组设置生成，CSS 与预览变量一致，JSON 可往返',()=>{
 const run=app();
 run("change('radius',13);change('leading',1.85);change('accent','#185272')");
 const files=run('documents(current)');
 assert.deepEqual(Object.keys(files).sort(),['DESIGN.md','PRODUCT.md','design-prompt.md','design-tokens.json','variables.css']);
 assert.ok(run('preview.srcdoc').includes(files['variables.css'].trim()));
 for(const k of ['DESIGN.md','design-prompt.md','variables.css']){
  assert.match(files[k],/#185272/);assert.match(files[k],/13px/);assert.match(files[k],/1\.85/);
 }
 assert.equal(run("JSON.stringify(importValues(JSON.parse(documents(current)['design-tokens.json'])))===JSON.stringify(current)"),true);
 run("$('export').click()");assert.equal(run("$('downloads').kids.length"),5);
});
test('导入拒绝错误项目、异常值、未知字段及错误版本',()=>{
 const run=app();
 run("const record=JSON.parse(documents(current)['design-tokens.json'])");
 for(const change of ['version:999','project:"another"','values:null','values:{...current,body:99}','values:{...current,accent:"red"}','values:{...current,font:"missing"}','values:{...current,extra:1}','values:{...current,layout:4}']){
  assert.throws(()=>run(`importValues({...record,${change}})`));
 }
 assert.equal(run('current.body'),16);
});
test('每个参数的边界和选项均可保存',()=>{
 const run=app();
 assert.equal(run(`Object.entries(specs).every(([k,v])=>(v.length===2?Object.keys(v[1]):[v[1],v[2]]).every(val=>valid({...current,[k]:val})))`),true);
});

test('公开示例脚本可解析，演示内容各自独立',()=>{
 const names=['books','podcast','podcast-original'];
 for(const name of names){
  const body=readFileSync(new URL('../examples/'+name+'.html',import.meta.url),'utf8');
  const js=body.match(/<script>([\s\S]*?)<\/script>/)[1];
  assert.doesNotThrow(()=>new Function(js));
  assert.doesNotMatch(body,/周末散步|riverside-notes-demo|\/workspace\/scratch\//);
  assert.match(body,name==='books'?/折页/:/留声/);
 }
});
