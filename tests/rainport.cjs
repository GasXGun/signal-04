const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const source=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8').split('<script>')[1].split('</script>')[0];
function game(){
 const el={},dEv={},wEv={},noop=()=>{};
 const context=new Proxy({measureText:s=>({width:s.length*17}),createLinearGradient:()=>({addColorStop:noop})},{get:(o,p)=>o[p]??noop});
 const get=id=>el[id]??={style:{},firstChild:{style:{}},querySelector:()=>({insertAdjacentHTML:noop}),setAttribute:noop,getContext:()=>context,width:1000,height:540,getBoundingClientRect:()=>({left:0,top:0,width:400,height:400})};
 const document={hidden:false,body:{classList:{contains:()=>false,toggle:noop}},getElementById:get,documentElement:{},addEventListener:(k,f)=>dEv[k]=f};
 const c=vm.createContext({document,window:{addEventListener:(k,f)=>wEv[k]=f},requestAnimationFrame:noop,Image:function(){},location:{protocol:'http:'}});
 const run=x=>vm.runInContext(x,c,{timeout:4000});
 run(source);return {get,run,document,dEv,wEv};
}
const p=game();
p.run('start();draw(); choose(0);special();choose(2)');
assert.ok(p.run('drones>0 && mark>3 && signalAct.includes("接力")'));
p.run('special();choose(3)');assert.ok(p.run('openCore>=3.4 && mark>4'));
p.run('special();inv=0;hp=85;hurt(9)');assert.equal(p.run('hp'),72);
p.run('choose(1)');assert.equal(p.run('shield'),19);
p.run('inv=0;hurt(9)');assert.equal(p.run('hp'),72);assert.equal(p.run('shield'),10);
p.run('inv=0;shield=0;armor=40;hurt(11)');assert.equal(p.run('hp'),71);
p.wEv.blur();assert.equal(p.run('mode'),'run');p.document.hidden=true;p.dEv.visibilitychange();assert.equal(p.run('mode'),'pause');
p.run("start();spawn(3);rainAttack(boss);y=beam.y;beam.l=.38;inv=.4;blink=1.55;update(.025);draw()");assert.ok(p.run('breaks===1&&openCore>2.8'));
for(const g of [game(),game()]){g.run("start();T=0;choose(0);special();for(let n=0;n<60*80&&mode==='run';n++){T+=1/60;if(beam?.lanes.some(h=>Math.abs(y-h)<52))keys={KeyS:y<260?1:0,KeyW:y>=260?1:0};else keys={KeyS:y<boss?.y-13?1:0,KeyW:y>boss?.y+13?1:0};if(cd[id]<=0)special();update(1/60);if(n%20===0)draw()}");assert.equal(g.run('mode'),'upgrade');assert.ok(g.run('hp>0'));console.log('Rainport clears with HP',g.run('hp'),'score',g.run('score'))}
p.run("start();spawn(3);boss.h=0;update(.016);upgrade(0)");assert.equal(p.run('z'),1);assert.ok(p.run('drones>0'));
console.log('PASS: distinct pilots, relay persistence, shield/damage clamp, background pause, Rainport counter, reproducible boss clear and transition.');
