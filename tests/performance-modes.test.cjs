const vm=require('node:vm');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const timers=new Map(),intervals=new Map();let seq=0;
class Element {
 constructor(tag='element'){this.tag=tag;this.nodeType=1;this.style={};this.children=[];this.attrs={};this.textContent='';this.parentElement=null;this.isConnected=false}
 attachShadow(){return this.shadowRoot=new Element('shadow')}
 append(...els){for(const e of els){e.parentElement=this;e.isConnected=true;this.children.push(e)}}
 insertBefore(el){this.append(el)}
 remove(){if(this.parentElement)this.parentElement.children=this.parentElement.children.filter(e=>e!==this);this.parentElement=null;this.isConnected=false}
 setAttribute(k,v){this.attrs[k]=v}
 toggleAttribute(k,v){if(v)this.attrs[k]='';else delete this.attrs[k]}
 querySelector(){return null}
 matches(sel){return sel.split(',').includes(this.tag)}
}
const reg=new Map(), calls=[], releases=[];
const doc={
 hidden:false,addEventListener(){},querySelector(){return ha},
 createElement(tag){return reg.has(tag)?new (reg.get(tag))():new Element(tag)}
};
const ctx={
 HTMLElement:Element,customElements:{get:k=>reg.get(k),define:(k,v)=>reg.set(k,v)},
 document:doc,window:{addEventListener(){}},location:{pathname:'/lovelace/0'},
 matchMedia:()=>({matches:false,addEventListener(){}}),
 MutationObserver:class {constructor(cb){this.cb=cb;this.count=0}observe(){this.count++}disconnect(){this.count=0}},
 localStorage:{getItem:()=>null},setTimeout:(fn)=>{const n=++seq;timers.set(n,fn);return n},
 clearTimeout:n=>timers.delete(n),setInterval:fn=>{const n=++seq;intervals.set(n,fn);return n},
 clearInterval:n=>intervals.delete(n),console
};
const conn={subscribeMessage:(cb,msg)=>{calls.push({cb,msg});return Promise.resolve(()=>{releases.push(msg.type)})}};
const hass={connection:conn,states:{'weather.forecast_home':{state:'pouring'},'sun.sun':{state:'above_horizon',attributes:{elevation:15}}},callWS:async()=>({revision:1,settings:{}})};
const c=new Element('hui-view-container'),r=new Element('shadow'),p=new Element('shadow'),m=new Element('shadow'),hroot=new Element('shadow');
r.querySelector=sel=>sel==='hui-view-container'?c:null;p.querySelector=()=>({shadowRoot:r});m.querySelector=()=>({shadowRoot:p});hroot.querySelector=()=>({shadowRoot:m});
const ha={hass,shadowRoot:hroot};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'../custom_components/atmosphere/atmosphere.js'),'utf8')+
  '\n;this.test={sync, startView, prefs, watch, setMode(m){localMode=m;startView();sync()}, get layer(){return layer},get panelStyle(){return panelStyle},get viewStyle(){return viewStyle}}',ctx);
const api=ctx.test;
(async()=>{
 api.setMode('Photo Only');
 assert.ok(api.layer==null);
 assert.match(api.panelStyle.textContent,/data:image\/webp/);
 assert.match(api.viewStyle.textContent,/filter:brightness/);
 assert.equal(api.prefs().animated,false);
 await new Promise(resolve=>setImmediate(resolve));
 assert.ok(calls.some(x=>x.msg.type==='atmosphere/subscribe'));
 assert.ok(calls.some(x=>x.msg.type==='subscribe_entities'&&x.msg.entity_ids.join(',')==='weather.forecast_home,sun.sun'));
 api.setMode('Balanced');
 assert.equal(api.layer.fx.length,2);
 assert.equal(api.layer.fx.map(e=>(e.style.backgroundImage.match(/radial-gradient/g)||[]).length).join(','),'49,49');
 assert.match(api.layer.fx[0].style.animation,/rain/);
 api.setMode('Low');
 assert.equal(api.layer.fx.map(e=>(e.style.backgroundImage.match(/radial-gradient/g)||[]).length).join(','),'28,28');
 api.setMode('Static');
 assert.ok('still' in api.layer.attrs);
 api.setMode('Photo Only');
 assert.ok(api.layer==null);
 assert.match(api.panelStyle.textContent,/data:image\/webp/);
 api.setMode('Off');
 assert.ok(api.layer==null);
 assert.equal(api.panelStyle,null);
 assert.equal(api.viewStyle,null);
 assert.equal(api.watch.count,0);
 assert.equal(intervals.size,0);
 assert.equal(timers.size,0);
 await new Promise(resolve=>setImmediate(resolve));
 assert.ok(releases.includes('atmosphere/subscribe'));
 assert.ok(releases.includes('subscribe_entities'));
 api.setMode('High');
 assert.equal(api.layer.fx.map(e=>(e.style.backgroundImage.match(/radial-gradient/g)||[]).length).join(','),'74,74');
 console.log('PASS: Photo Only, Balanced, Low, Static, Off, High; read-only subscriptions; OFF cleanup; reactivation');
})().catch(err=>{console.error(err);process.exitCode=1});
