var yu=Object.defineProperty;var Mu=(i,t,e)=>t in i?yu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var E=(i,t,e)=>Mu(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Su={organic:"./sounds/crush_organic.mp3",metal:"./sounds/crush_metal.mp3",crystal:"./sounds/crush_crystal.mp3",toy:"./sounds/crush_toy.mp3",hydraulic:"./sounds/hydraulic.mp3",axe:"./sounds/axe.mp3",sweet:"./sounds/sweet_spot.mp3",coins:"./sounds/coins.mp3",wheel:"./sounds/wheel.mp3",click:"./sounds/click.mp3"},bu=4,wu=.25,Eu={hydraulic:800,axe:700,sweet:1200,wheel:2600},Tu=new Set(["diamond","rainbow","galaxy","cyber"]),Au=new Set(["bust","vase","neon","tablet","jar"]);function Cu(i,t,e){return Tu.has(t)?"crystal":i==="duck"?"toy":i==="watermelon"||e==="squish"?"organic":Au.has(i)?"crystal":"metal"}class Ru{constructor(){E(this,"ctx",null);E(this,"master",null);E(this,"sfxOn",!0);E(this,"musicOn",!0);E(this,"armed",!1);E(this,"adLocks",0);E(this,"pageHidden",!1);E(this,"bgm",null);E(this,"bgmFailed",!1);E(this,"lastHydraulic",0);E(this,"pools",new Map);E(this,"failed",new Set);E(this,"generation",new WeakMap)}setSfx(t){this.sfxOn=t,t||this.pauseSfx()}setMusic(t){this.musicOn=t,this.sync()}get sfxEnabled(){return this.sfxOn}get musicEnabled(){return this.musicOn}async unlock(){this.armed=!0;const t=this.ctx;if(t&&this.canHear()&&this.sfxOn&&t.state==="suspended")try{await t.resume()}catch{}this.sync()}async pushSuspend(){this.adLocks+=1,this.sync();const t=this.ctx;if(t&&t.state==="running")try{await t.suspend()}catch{}}async popSuspend(){this.adLocks=Math.max(0,this.adLocks-1),this.sync()}setPageHidden(t){this.pageHidden=t,this.sync()}playCrush(t,e,n){this.play(Cu(t,e,n))}playHydraulic(){const t=performance.now();t-this.lastHydraulic<280||(this.lastHydraulic=t,this.play("hydraulic"))}playAxe(){this.play("axe")}playSweet(){this.play("sweet")}playCoins(){this.play("coins")}playWheel(){this.play("wheel")}playClick(){this.play("click")}playAlert(){this.play("sweet")}playSteam(){}play(t){if(!this.sfxOn||!this.canHear())return;if(this.failed.has(t)){this.synth(t);return}const e=this.take(t);try{e.currentTime=0}catch{}const n=(this.generation.get(e)??0)+1;this.generation.set(e,n);const s=Eu[t];s&&window.setTimeout(()=>{this.generation.get(e)===n&&e.pause()},s),e.play().catch(r=>{const o=r instanceof DOMException?r.name:"";o!=="NotAllowedError"&&(this.failed.has(t)||o==="NotSupportedError")&&this.synth(t)})}take(t){let e=this.pools.get(t);e||(e=[],this.pools.set(t,e));const n=e.find(r=>r.paused||r.ended);if(n)return n;if(e.length<bu){const r=new Audio(Su[t]);return r.preload="auto",r.volume=t==="hydraulic"?.55:.9,r.addEventListener("error",()=>{this.failed.add(t)}),e.push(r),r}const s=e[0];return e.push(e.shift()??s),s}canHear(){return this.adLocks===0&&!this.pageHidden}sync(){var e,n;if(!this.canHear()){this.pauseSfx(),(e=this.bgm)==null||e.pause();const s=this.ctx;s&&s.state==="running"&&s.suspend();return}if(!this.musicOn||!this.armed)(n=this.bgm)==null||n.pause();else if(!this.bgmFailed){const s=this.ensureBgm();s.paused&&s.play().catch(()=>{})}const t=this.ctx;t&&this.sfxOn&&this.armed&&t.state==="suspended"&&t.resume().catch(()=>{})}pauseSfx(){for(const t of this.pools.values())for(const e of t)e.paused||e.pause()}ensureBgm(){if(this.bgm)return this.bgm;const t=new Audio("./sounds/bgm.mp3");return t.loop=!0,t.preload="auto",t.volume=wu,t.addEventListener("error",()=>{this.bgmFailed=!0,t.pause()}),this.bgm=t,t}synth(t){const e=this.live();if(!e)return;const n=e.currentTime;if(t==="organic"||t==="toy"){this.tone(e,n,"sine",t==="toy"?620:880,.22,.2);return}if(t==="crystal"||t==="sweet"){this.tone(e,n,"triangle",t==="sweet"?1320:1760,.2,.14);return}if(t==="coins"){this.tone(e,n,"triangle",880,.12,.14),this.tone(e,n+.08,"triangle",1320,.14,.12);return}if(t==="click"){this.tone(e,n,"square",520,.04,.06);return}this.tone(e,n,"sine",t==="axe"?140:90,.2,.16)}live(){return!this.sfxOn||!this.canHear()?null:this.ensure()}ensure(){if(this.ctx)return this.ctx;const t=window.AudioContext;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.7;const e=this.ctx.createDynamicsCompressor();return e.threshold.value=-18,e.knee.value=12,e.ratio.value=6,this.master.connect(e),e.connect(this.ctx.destination),this.ctx}tone(t,e,n,s,r,o){const a=t.createOscillator(),l=t.createGain();a.type=n,a.frequency.setValueAtTime(s,e),a.frequency.exponentialRampToValueAtTime(Math.max(40,s*.55),e+r),l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(o,e+.012),l.gain.exponentialRampToValueAtTime(1e-4,e+r),a.connect(l),l.connect(this.master??t.destination),a.start(e),a.stop(e+r+.02)}}const Pu=665216,Lu=54940191,Or=300,yl=1,Ml=80,Sl=5,Iu=.95,lo=3.2,bl=4.5,er=5,Du=1.3,Uu=4,Nu=50,Ou=.25,Fu=.5,ku=.28,Bu=1.35,zu=.72,Vu=1.15,Hu=.3,Gu=.62,co=.35,wl=.85,uh=.15,Wu=.045,Xu=5,yi=180,qu=.55,Yu=.32,Ku=.16,$u=.11,Zu=.06,ju=18e4,El=900*1e3,ho=["coins","gears10","coins2","heat2","gears25","jackpot"],Ls=[{id:"stock",cost:0,ad:!1},{id:"gold",cost:15e3,ad:!1},{id:"cyber",cost:85e3,ad:!1},{id:"inferno",cost:0,ad:!0}],Is=[{id:"brick",cost:0,ad:!1},{id:"emerald",cost:22e3,ad:!1},{id:"quantum",cost:0,ad:!0}],Ju=20,Fr=4,di=4,Jo=[{id:"common",weight:4500,smelt:15},{id:"uncommon",weight:2800,smelt:25},{id:"rare",weight:1600,smelt:40},{id:"epic",weight:800,smelt:60},{id:"legendary",weight:295,smelt:90},{id:"secret",weight:5,smelt:120}],we=[{id:"normal",multiplier:1,weight:6200,color:12042444,animated:!1},{id:"gold",multiplier:2,weight:2e3,color:16761095,animated:!1},{id:"diamond",multiplier:3.5,weight:1e3,color:4122623,animated:!1},{id:"rainbow",multiplier:6,weight:500,color:16732120,animated:!0},{id:"fire",multiplier:10,weight:200,color:16733986,animated:!0},{id:"galaxy",multiplier:18,weight:80,color:8146431,animated:!0},{id:"cyber",multiplier:30,weight:20,color:3800852,animated:!0}],dh=new Set(["epic","legendary","secret"]),Ge=[{id:"watermelon",rarity:"common",price:50,psi:10,sound:"squish",weight:5,scale:1.05},{id:"duck",rarity:"common",price:65,psi:15,sound:"squish",weight:4,scale:1.12},{id:"can",rarity:"common",price:85,psi:22,sound:"metal",weight:4,scale:1.05},{id:"brick",rarity:"common",price:110,psi:30,sound:"glass",weight:3,scale:1.05},{id:"toaster",rarity:"common",price:145,psi:42,sound:"metal",weight:3,scale:1},{id:"skateboard",rarity:"common",price:190,psi:58,sound:"metal",weight:2,scale:1.05},{id:"safe",rarity:"common",price:250,psi:80,sound:"metal",weight:2,scale:.95},{id:"microwave",rarity:"uncommon",price:350,psi:110,sound:"metal",weight:4,scale:.82},{id:"guitar",rarity:"uncommon",price:480,psi:150,sound:"metal",weight:3,scale:.78},{id:"kettlebell",rarity:"uncommon",price:650,psi:200,sound:"metal",weight:3,scale:1},{id:"pc",rarity:"uncommon",price:880,psi:270,sound:"metal",weight:2,scale:.78},{id:"arcade",rarity:"uncommon",price:1200,psi:360,sound:"metal",weight:2,scale:.62},{id:"v8",rarity:"uncommon",price:1650,psi:480,sound:"metal",weight:1,scale:.72},{id:"bust",rarity:"rare",price:2400,psi:540,sound:"glass",weight:3,scale:.85},{id:"vase",rarity:"rare",price:3600,psi:600,sound:"glass",weight:2,scale:.9},{id:"vault",rarity:"rare",price:5200,psi:650,sound:"metal",weight:1,scale:.78},{id:"anvil",rarity:"epic",price:8e3,psi:920,sound:"metal",weight:3,scale:.85},{id:"neon",rarity:"epic",price:12e3,psi:1400,sound:"glass",weight:2,scale:.8},{id:"drone",rarity:"epic",price:17e3,psi:2e3,sound:"metal",weight:1,scale:.72},{id:"sarcophagus",rarity:"legendary",price:28e3,psi:3400,sound:"metal",weight:3,scale:.68},{id:"coil",rarity:"legendary",price:42e3,psi:5200,sound:"metal",weight:2,scale:.85},{id:"crown",rarity:"legendary",price:64e3,psi:7800,sound:"metal",weight:1,scale:.95},{id:"tablet",rarity:"secret",price:1e5,psi:12e3,sound:"glass",weight:3,scale:.9},{id:"jar",rarity:"secret",price:18e4,psi:18e3,sound:"glass",weight:2,scale:.85},{id:"core",rarity:"secret",price:3e5,psi:26e3,sound:"metal",weight:1,scale:.8}],Qu=[{psi:25,cost:0},{psi:50,cost:400},{psi:90,cost:560},{psi:140,cost:850},{psi:210,cost:1200},{psi:300,cost:1700},{psi:400,cost:2300},{psi:500,cost:4200}],oi=[1,2,4,8,12],ai=[2,3,6,10,16],Oe=[2,4,8,14],td=[{psi:300,cost:0},{psi:480,cost:2800},{psi:720,cost:7e3},{psi:1050,cost:14e3},{psi:1450,cost:18e3},{psi:1850,cost:24e3},{psi:2200,cost:28e3},{psi:2500,cost:32e3}],ed=[{psi:1500,cost:0},{psi:2600,cost:22e3},{psi:4200,cost:28e3},{psi:6400,cost:7e4},{psi:9e3,cost:9e4},{psi:11500,cost:1e5},{psi:13500,cost:16e4},{psi:15e3,cost:18e4}],nd=[{psi:1e4,cost:0},{psi:18e3,cost:22e4},{psi:3e4,cost:28e4},{psi:46e3,cost:3e5},{psi:64e3,cost:3e5},{psi:8e4,cost:28e4},{psi:9e4,cost:26e4},{psi:1e5,cost:24e4}],pi=[{unlockCost:0,color:"#f2c14d",plate:15909197,levels:Qu,robots:[600,900,1400]},{unlockCost:6500,color:"#3d8bfd",plate:4033533,levels:td,robots:[6e3,1e4,15e3]},{unlockCost:48e3,color:"#b388ff",plate:11766015,levels:ed,robots:[5e4,8e4,12e4]},{unlockCost:32e4,color:"#ff7043",plate:16740419,levels:nd,robots:[3e5,45e4,65e4]}],Ds=[{id:"flat",bonus:.1,rebirth:0},{id:"axe",bonus:.25,rebirth:1},{id:"waffle",bonus:.5,rebirth:5}],Qo={normal:.05,gold:.08,diamond:.12,rainbow:.18,fire:.25,galaxy:.35,cyber:.5},id=new Map(Ge.map(i=>[i.id,i])),sd=new Map(we.map(i=>[i.id,i])),rd=new Map(Jo.map(i=>[i.id,i])),fh=new Set;for(const i of Ge)for(const t of we)fh.add(`${i.id}:${t.id}`);function od(i,t){return`${i}:${t}`}function ph(i){return fh.has(i)}function ta(){return Ge.length*we.length}function dn(i){return id.get(i)??null}function fe(i){return sd.get(i)??null}function Tl(i){return rd.get(i)??null}function nr(i){let t=0;for(const n of i)t+=n.weight;let e=Math.random()*t;for(const n of i)if(e-=n.weight,e<=0)return n;return i[i.length-1]}function ad(i,t){let e=0;const n=[];for(const r of i){const o=ld(r,t);n.push(o),e+=o}let s=Math.random()*e;for(let r=0;r<i.length;r+=1)if(s-=n[r]??0,s<=0)return i[r];return i[i.length-1]}function ld(i,t){if(t<=45)return i.weight;const e=Math.max(.22,i.psi/Math.max(1,t));return i.weight*Math.pow(e,.8)}function mh(i){return Math.max(0,Math.round(Math.max(0,i)*Fu))}function cd(i){if(i!=="legend")return Ge;const t=Ge.filter(e=>dh.has(e.rarity));return t.length>0?t:Ge}function Al(i,t=1,e=null){const s=(e==="gold"||e==="diamond"||e==="rainbow"?fe(e):null)??nr(we),r=cd(e);if(typeof i!="number"||!Number.isFinite(i)){const u=e==="legend"?Jo.filter(g=>dh.has(g.id)):Jo,d=nr(u),f=r.filter(g=>g.rarity===d.id);return{item:nr(f.length>0?f:r),mutation:s}}const o=i*Du,a=r.filter(u=>u.psi<=o+.001),l=r.filter(u=>u.psi>o+.001);if(t%Uu===0&&l.length>0)return{item:nr(l),mutation:s};if(a.length>0)return{item:ad(a,o),mutation:s};let h=r[0];for(const u of r)u.psi<h.psi&&(h=u);return{item:h,mutation:s}}function He(i){return i*(1+Hu)}function hd(i,t,e,n,s,r){const o=gh(n,s)*na(r)*ud(e);return Math.max(1,Math.floor(i*ku*t*o))}function ea(i){return 1+i*.25}function gh(i,t){return(1+i*.2)*(1+t*.1)}function _h(i,t){return t<0||t>=i.length-1?null:i[t+1]}function Zn(i){return 12-Math.max(0,Math.min(di,Math.floor(i)))*2}function Cl(i){return .2+Math.max(0,Math.min(di,Math.floor(i)))*.15}function vh(i){const t=Math.max(0,Math.min(di,Math.floor(i)));return uh+t*.03}function xh(i){return 1+Math.max(0,Math.min(di,Math.floor(i)))*.45}function ud(i){const t=Ds.find(e=>e.id===i);return 1+((t==null?void 0:t.bonus)??.1)}function na(i){let t=0;for(const e of i)(e==="normal"||e==="gold"||e==="diamond"||e==="rainbow"||e==="fire"||e==="galaxy"||e==="cyber")&&(t+=Qo[e]);return 1+t}function yh(i,t){const e=`:${t}`;let n=0;for(const s of i)s.endsWith(e)&&ph(s)&&(n+=1);return n}function dd(i,t){if(t){const n=dn(t.itemId),s=fe(t.mutation);if(n&&s&&n.psi<=i)return{item:n,mutation:s}}let e=null;for(const n of Ge)n.psi<=i&&(!e||n.psi>e.psi)&&(e=n);return{item:e??Ge[0],mutation:we[0]}}const An=[-12,-4,4,12],Re={width:84,depth:28,height:10.5,slab:.46,floorRepeatX:136,floorRepeatZ:48,wallColor:10146282};function Rl(i){return i*Re.floorRepeatX/Re.width}const fd={base:{x:.48,y:5.15,z:5.65},close:{x:.12,y:3.2,z:3.15},look:{x:.4,y:2.4,z:-.05},fov:60},nt={beltX:-2.55,beltSurfaceY:.7,beltFromZ:.85,beltToZ:7.55,pickupZ:1.5,spawnZ:7.15,gap:1.45,tableY:.98,pressX:0,pressZ:0,cartX:2.22,cartZ:1.12,binX:-1.95,binZ:-1.72,binMouthY:.84,furnaceX:2.65,furnaceZ:-2.25,greenX:2.65,greenZ:-.35},de=[[nt.cartX,nt.cartZ],[2.62,.12],[2.78,-1.42]],kr=[];let Mh=0;for(let i=1;i<de.length;i+=1){const t=Math.hypot(de[i][0]-de[i-1][0],de[i][1]-de[i-1][1]);kr.push(t),Mh+=t}function Pl(i){let t=Math.min(1,Math.max(0,i))*Mh;for(let n=0;n<kr.length;n+=1){const s=kr[n];if(t<=s||n===kr.length-1){const r=s<=0?0:Math.min(1,t/s);return{x:de[n][0]+(de[n+1][0]-de[n][0])*r,z:de[n][1]+(de[n+1][1]-de[n][1])*r}}t-=s}const e=de[de.length-1];return{x:e[0],z:e[1]}}function ln(i,t,e){return Math.min(e,Math.max(t,i))}function uo(){return Math.random().toString(36).slice(2,10)}function Ll(i,t){return typeof i!="number"||!Number.isFinite(i)?t:ln(i,0,t)}function Il(i){var t;try{(t=navigator.vibrate)==null||t.call(navigator,i)}catch{}}class pd{constructor(t,e){E(this,"index");E(this,"def");E(this,"unlocked",!1);E(this,"pressLevel",0);E(this,"robots",[!1,!1,!1]);E(this,"warehouse",[]);E(this,"cart",[]);E(this,"job",null);E(this,"queue",[]);E(this,"belt",[]);E(this,"phase","empty");E(this,"pressItem",null);E(this,"incoming",null);E(this,"sweetHit",!1);E(this,"sweetLatched",!1);E(this,"sweetAt",.5);E(this,"sweetEnd",.65);E(this,"sweetSpan",uh);E(this,"holding",!1);E(this,"needle",0);E(this,"needleDir",1);E(this,"force",0);E(this,"piston",0);E(this,"squash",0);E(this,"pushT",0);E(this,"crushBeat",0);E(this,"shake",0);E(this,"steam",0);E(this,"spawnTimer",lo);E(this,"porterT",Math.random()*4);E(this,"presserT",Math.random()*4);E(this,"haulerT",Math.random()*4);E(this,"cartPose","idle");E(this,"cartT",0);E(this,"transit",[]);E(this,"cartQuiet",!1);E(this,"dumped",!1);E(this,"ejectT",0);E(this,"ejectStyle","dump");E(this,"binToss",null);E(this,"readyLeft",er);E(this,"readyBlocked",!1);E(this,"offerSerial",0);E(this,"armedNozzle","flat");E(this,"breakKind","flat");E(this,"breakT",0);E(this,"slamT",0);E(this,"rush",null);E(this,"plateFlash",0);E(this,"impact",null);this.host=e,this.index=t,this.def=pi[t]}isUnlocked(){return this.unlocked}ownsAny(){return this.robots[0]||this.robots[1]||this.robots[2]}psi(){return this.def.levels[this.pressLevel].psi}cap(){return this.def.levels[this.def.levels.length-1].psi}levelNumber(){return this.pressLevel+1}levelIndex(){return this.pressLevel}robotOwned(t){return this.robots[t]===!0}robotPrice(t){return this.def.robots[t]??0}unlock(t){this.unlocked||(this.unlocked=!0,this.seedBelt(t),this.host.markDirty())}setHold(t){this.holding=t}hire(t){if(!this.unlocked||this.robots[t])return;const e=this.robotPrice(t);if(this.host.getCoins()<e){this.host.toast({code:"noCoins"});return}if(!this.host.spend(e)){this.host.toast({code:"noCoins"});return}this.robots[t]=!0,this.host.toast({code:"robotOk"}),this.host.markDirty()}automate(){this.unlocked&&(this.robots[0]&&this.robots[1]&&this.robots[2]||(this.robots[0]=!0,this.robots[1]=!0,this.robots[2]=!0,this.host.markDirty()))}pipelineEmpty(){return this.warehouse.length===0&&this.cart.length===0&&this.transit.length===0&&!this.job&&this.queue.length===0&&this.cartPose==="idle"}grantRescue(){if(this.pipelineEmpty()&&!this.belt.some(t=>t.rescue)){for(;this.belt.length>=Sl;){let t=0;for(let e=1;e<this.belt.length;e+=1)this.belt[e].z>this.belt[t].z&&(t=e);this.belt.splice(t,1)}for(const t of this.belt)t.z<nt.pickupZ+nt.gap*.85&&(t.z=nt.pickupZ+nt.gap);this.spawnAt(nt.pickupZ,"watermelon","normal",0,!0)}}skip(){this.phase==="ready"&&this.pressItem&&this.blocked()&&this.clearPress(!0)}resetRun(){this.pressLevel=0,this.warehouse=[],this.cart=[],this.job=null,this.queue=[],this.belt=[],this.pressItem=null,this.incoming=null,this.phase="empty",this.squash=0,this.piston=0,this.pushT=0,this.sweetHit=!1,this.impact=null,this.slamT=0,this.ejectT=0,this.ejectStyle="dump",this.binToss=null,this.readyLeft=er,this.breakKind="flat",this.breakT=0,this.plateFlash=0,this.spawnTimer=.4,this.transit=[],this.cartPose="idle",this.cartT=0,this.dumped=!1,this.unlocked&&this.seedBelt(!1)}tick(t,e){if(!this.unlocked)return;this.armedNozzle=e.nozzle,this.rush=e.rush,this.sweetSpan=e.sweetWidth;const n=e.auto&&!this.host.isEmitting()?e.pace:1;this.tickBelt(t,e.beltMul),this.tickBin(t),this.tickPress(t*n),this.tickCart(t*n),this.tickFurnace(t,e.furnaceSpeed),this.tickRobots(t*e.robotMul,e),e.auto&&this.tickAuto(e.last),this.steam=Math.max(0,this.steam-t*1.5),this.shake=Math.max(0,this.shake-t*3.2),this.plateFlash=Math.max(0,this.plateFlash-t*4.5)}fillBay(t,e){t.piston=this.unlocked?this.piston:0,t.pusher=this.phase==="pushing"?Math.sin(Math.min(1,this.pushT/.42)*Math.PI):0,t.furnace=this.job?ln(this.job.progress,0,1):0,t.furnaceOn=this.job!==null,t.porter=this.robots[0],t.presser=this.robots[1],t.hauler=this.robots[2],t.porterWork=this.robots[0]?this.porterT/Math.max(.01,e[0])%1:0,t.presserWork=this.robots[1]?this.presserT/Math.max(.01,e[1])%1:0,t.haulerWork=this.robots[2]?this.haulerT/Math.max(.01,e[2])%1:0,t.cartPose=this.cartPose,t.cartT=this.cartT;const n=Math.max(1,He(this.psi()));let s=this.phase==="gauge"?this.needle:this.phase==="overload"?ln(this.force/n,0,1):.15+this.piston*.25;this.phase==="overload"&&this.holding&&(s=ln(s+Math.sin(performance.now()/42)*.018,0,1)),t.needle=s}picture(t,e){const n=this.front(),s=this.pressItem!==null&&this.phase!=="pushing"&&this.phase!=="empty"&&this.phase!=="incoming";return{beltSpeed:t,belt:this.belt.map(r=>({uid:r.uid,itemId:r.itemId,mutation:r.mutation,rarity:r.rarity,squash:0,z:r.z,selected:(n==null?void 0:n.uid)===r.uid})),incoming:this.incoming?{item:this.asVisual(this.incoming.item,0),t:this.incoming.t,fromZ:this.incoming.fromZ}:null,press:s&&this.pressItem?this.asVisual(this.pressItem,this.squash):null,phase:this.phase,piston:this.piston,pusher:this.phase==="pushing"?Math.sin(Math.min(1,this.pushT/.42)*Math.PI):0,pushT:this.phase==="pushing"?this.pushT:this.phase==="eject"?this.ejectT:0,breakKind:this.phase==="slam"||this.phase==="crushed"||this.phase==="pushing"?this.breakKind:"flat",breakT:this.breakT,eject:this.phase==="eject"?this.ejectStyle:"none",toss:this.binToss?{item:this.asVisual(this.binToss.item,0),t:Math.min(1,this.binToss.t),fromX:this.binToss.fromX,fromY:this.binToss.fromY,fromZ:this.binToss.fromZ}:null,mover:this.phase==="pushing"&&this.pressItem?this.asVisual(this.pressItem,1):null,cart:(this.cartPose==="idle"?this.cart:this.transit).slice(-6).map(r=>r.mutation),furnaceProgress:this.job?ln(this.job.progress,0,1):0,furnaceActive:this.job!==null,pendingCoins:e,shake:this.shake,steam:this.steam,flash:this.plateFlash}}hudSlice(){var r,o,a,l;const t=this.pressItem??((r=this.incoming)==null?void 0:r.item)??this.front(),e=He(this.psi()),n=1,s=this.job?Math.max(0,(1-this.job.progress)*this.job.duration):0;return{phase:this.phase,warehouseCount:this.warehouse.length,canLoadWarehouse:this.phase==="empty"&&this.warehouse.length>0,warehouseTop:this.warehouse[0]?{itemId:this.warehouse[0].itemId,mutation:this.warehouse[0].mutation}:null,offer:t?{itemId:t.itemId,mutation:t.mutation,price:t.price,psi:t.psi,rarity:t.rarity}:null,pressItem:this.pressItem?{itemId:this.pressItem.itemId,mutation:this.pressItem.mutation,psi:this.pressItem.psi}:null,pressPaid:((o=this.pressItem)==null?void 0:o.paid)===!0||((a=this.pressItem)==null?void 0:a.synthetic)===!0,cartCount:this.cart.length,furnaceActive:this.job!==null,furnaceItemId:((l=this.job)==null?void 0:l.itemId)??null,furnaceLeft:s/n,furnaceProgress:this.job?ln(this.job.progress,0,1):0,queueCount:this.queue.length+(this.job?1:0),cartPose:this.cartPose,crushMode:this.phase==="overload"?"overload":this.phase==="gauge"?"hit":"crush",gauge:this.gauge(e)}}furnaceSeconds(t){return this.job?Math.max(0,(1-this.job.progress)*this.job.duration/t):0}loadWarehouse(){if(this.warehouse.length===0){this.host.toast({code:"warehouseEmpty"});return}if(this.phase!=="empty"){this.host.toast({code:"pressBusy"});return}const t=this.warehouse.shift();t&&(this.phase="incoming",this.incoming={item:t,t:0,fromZ:nt.pickupZ},this.host.toast({code:"loaded",itemId:t.itemId,mutation:t.mutation}),this.host.markDirty())}crush(){if(this.phase==="ready"&&this.pressItem){if(this.blocked()){this.clearPress(!0);return}this.commitFree(),this.rollSweet(),this.needle=0,this.needleDir=1,this.force=0,this.sweetHit=!1,this.sweetLatched=!1,this.pressItem.psi<=this.psi()+.01?this.phase="gauge":(this.phase="overload",this.host.toast({code:"overloadStart"})),this.host.event({type:"press"});return}if(this.phase==="gauge"){this.resolveGauge();return}this.phase==="overload"&&this.pressItem&&(this.force+=this.psi()*Wu*1.6,this.steam=1,this.shake=Math.max(this.shake,.35),this.host.event({type:"steam"}),this.host.isEmitting()&&Il(8),this.tryBreak())}toFurnace(){this.sendCart(!1)}upgrade(){const t=_h(this.def.levels,this.pressLevel);if(!t){this.host.toast({code:"maxPress",n:this.cap()});return}if(this.host.getCoins()<t.cost){this.host.toast({code:"noCoins"});return}if(!this.host.spend(t.cost)){this.host.toast({code:"noCoins"});return}this.pressLevel+=1,this.host.toast({code:"upgraded"}),this.host.markDirty()}toSave(){const t=[...this.cart,...this.transit].map(n=>({...n}));let e=null;return this.pressItem&&(this.phase==="ready"||this.phase==="gauge"||this.phase==="overload")?e={...this.pressItem}:this.incoming?e={...this.incoming.item}:this.pressItem&&(this.phase==="crushed"||this.phase==="pushing"||this.phase==="slam")&&t.push(this.asScrap(this.pressItem,this.sweetHit)),{unlocked:this.unlocked,pressLevel:this.pressLevel,robots:[this.robots[0],this.robots[1],this.robots[2]],warehouse:this.warehouse.map(n=>({...n})),cart:t,pressItem:e,job:this.job?{...this.job}:null,queue:this.queue.map(n=>({...n}))}}restore(t){var s,r,o;if(!(t!=null&&t.unlocked))return;this.unlocked=!0,this.pressLevel=ln(Math.floor(t.pressLevel),0,this.def.levels.length-1),this.robots[0]=((s=t.robots)==null?void 0:s[0])===!0,this.robots[1]=((r=t.robots)==null?void 0:r[1])===!0,this.robots[2]=((o=t.robots)==null?void 0:o[2])===!0;const e=(t.warehouse??[]).map(a=>this.parseOwned(a)).filter(a=>a!==null);this.warehouse=[],this.cart=(t.cart??[]).map(a=>this.parseCart(a)).filter(a=>a!==null);for(const a of e)this.cart.push(this.asScrap(a,!1));this.job=this.parseJob(t.job),this.queue=(t.queue??[]).map(a=>this.parseJob(a)).filter(a=>a!==null);const n=this.parseOwned(t.pressItem);n&&(this.pressItem=n,this.phase="ready",this.armReady()),this.seedBelt(!1)}tickRobots(t,e){this.porterT+=t,this.presserT+=t,this.haulerT+=t,this.robots[0]&&this.porterT>=e.cycles[0]&&(this.porterT=0,this.tryPorter()),this.robots[1]&&this.presserT>=e.cycles[1]&&(this.presserT=0,this.tryPresser(e.sweet)),this.robots[2]&&this.haulerT>=e.cycles[2]&&(this.haulerT=0,this.tryHauler())}tryPorter(){if(this.phase!=="empty"||this.incoming)return;const t=He(this.psi()),e=this.belt.filter(n=>n.psi<=t+.01).sort((n,s)=>n.z-s.z)[0];e&&this.acquire(e,!0)}tryPresser(t){this.phase!=="ready"||!this.pressItem||this.pressItem.psi>He(this.psi())+.01||(this.commitFree(),this.sweetHit=Math.random()<t,this.beginSlam(!0))}tryHauler(){this.cart.length>0&&this.sendCart(!0)}tickAuto(t){var s;const e=Ml-(this.job?1:0)-this.queue.length,n=this.cart.some(r=>r.synthetic);this.cart.length>0&&e>0&&(this.cart.length>=yl||n)&&this.sendCart(!0),this.phase==="ready"&&((s=this.pressItem)!=null&&s.synthetic)&&(this.sweetHit=!1,this.beginSlam(!0)),this.phase==="empty"&&!this.incoming&&this.warehouse.length===0&&this.feedAnalog(t)}feedAnalog(t){const e=dd(He(this.psi()),t),n={uid:uo(),itemId:e.item.id,mutation:e.mutation.id,price:e.item.price,psi:e.item.psi,rarity:e.item.rarity,sound:e.item.sound,synthetic:!0,paid:!0};this.phase="incoming",this.incoming={item:n,t:0,fromZ:nt.pickupZ},this.host.markDirty()}acquire(t,e){this.belt=this.belt.filter(s=>s.uid!==t.uid),this.host.discover(t.itemId,t.mutation);const n=this.toOwned(t);n.paid=!0,this.phase==="empty"&&(this.phase="incoming",this.incoming={item:n,t:0,fromZ:t.z},e||this.host.toast({code:"bought",itemId:t.itemId,mutation:t.mutation}),this.host.markDirty())}sendCart(t){if(this.cartPose!=="idle"){t||this.host.toast({code:"cartBusy"});return}const e=Ml-(this.job?1:0)-this.queue.length;if(this.cart.length>0){const n=Math.min(this.cart.length,e);if(n<=0){t||this.host.toast({code:"furnaceFull"});return}this.transit=this.cart.splice(0,n),this.cartPose="go",this.cartT=0,this.cartQuiet=t,this.dumped=!1,this.host.markDirty();return}if(!t&&this.phase==="ready"&&this.pressItem){if(this.pressItem.paid!==!0&&this.pressItem.synthetic!==!0){this.host.toast({code:"crushFirst"});return}if(this.pressItem.price<=0){this.host.toast({code:"crushFirst"});return}if(e<=0){this.host.toast({code:"furnaceFull"});return}this.enqueue(this.asScrap(this.pressItem,!1)),this.pressItem=null,this.phase="empty",this.squash=0,this.host.toast({code:"furnaceWhole"}),this.host.markDirty();return}t||this.host.toast({code:"furnaceNone"})}seedBelt(t){const e=nt.pickupZ;t?this.spawnAt(e+.05,"watermelon","normal"):this.spawnAt(e+.05),this.spawnAt(e+nt.gap),this.spawnAt(e+nt.gap*2),this.spawnTimer=lo}tickBelt(t,e){this.enforceRush();const n=Iu*e;this.belt.sort((o,a)=>o.z-a.z);for(let o=0;o<this.belt.length;o+=1){const a=this.belt[o],l=o===0?nt.pickupZ:this.belt[o-1].z+nt.gap;a.z>l&&(a.z=Math.max(l,a.z-n*t)),o===0&&a.z<=nt.pickupZ+.001&&(a.z=nt.pickupZ,a.waiting?this.phase==="empty"&&(a.hold-=t):(a.waiting=!0,a.hold=bl))}this.belt=this.belt.filter(o=>!(o.waiting&&o.hold<=0));const s=this.belt[0];s&&s.z<=nt.pickupZ+.001&&!this.fitsPress(s)&&(this.belt=this.belt.filter(o=>o.uid!==s.uid),this.launchBin(this.toOwned(s),nt.beltX,nt.beltSurfaceY,nt.beltFromZ));const r=this.belt.reduce((o,a)=>Math.max(o,a.z),-1/0);this.spawnTimer-=t*e,this.belt.length<Sl&&r<nt.spawnZ-nt.gap&&this.spawnTimer<=0&&(this.spawnAt(nt.spawnZ),this.spawnTimer=lo)}tickPress(t){if(this.phase==="incoming"&&this.incoming)this.incoming.t+=t/Yu,this.incoming.t>=1&&(this.pressItem=this.incoming.item,this.incoming=null,this.phase="ready",this.squash=0,this.piston=0,this.sweetHit=!1,this.armReady());else if(this.phase==="gauge"){this.needle+=this.needleDir*Gu*t,this.needle>=1?(this.needle=1,this.needleDir=-1):this.needle<=0&&(this.needle=0,this.needleDir=1);const e=this.armedNozzle==="flat"?.72:.06;this.piston+=(e-this.piston)*Math.min(1,t*6);const n=this.armedNozzle==="flat"?this.piston*.92:0;this.squash+=(n-this.squash)*Math.min(1,t*10)}else if(this.phase==="overload"){const e=this.psi()*.62;this.holding?(this.force+=e*t,this.steam=Math.max(this.steam,.55),this.shake=Math.max(this.shake,.28)):this.force=Math.max(0,this.force-this.psi()*.36*t);const n=Math.max(1,He(this.psi())),s=ln(this.force/n,0,1);s>=this.sweetAt&&s<=this.sweetEnd&&(this.sweetLatched=!0),this.armedNozzle==="flat"?(this.piston=.55+s*.4,this.squash+=(s*.5-this.squash)*Math.min(1,t*8)):(this.piston=.08+s*.2,this.squash+=(0-this.squash)*Math.min(1,t*10)),this.tryBreak()}else if(this.phase==="slam"){this.slamT+=t/(this.breakKind==="flat"?$u:.2);const e=Math.min(1,this.slamT),n=e*e*(3-2*e);this.piston=Math.max(this.piston,n),this.breakKind==="axe"?this.squash+=(0-this.squash)*Math.min(1,t*14):this.breakKind==="waffle"?this.squash=Math.max(this.squash,n*.36):this.squash=Math.max(this.squash,n),e>=1&&(this.piston=1,this.squash=this.breakKind==="axe"?0:this.breakKind==="waffle"?.36:1,this.fireImpact(),this.phase="crushed",this.breakT=0,this.crushBeat=this.breakKind==="flat"?Ku:.72)}else this.phase==="crushed"?(this.piston=1,this.breakKind==="flat"?this.squash=1:this.breakKind!=="waffle"&&(this.squash=0),this.breakKind!=="flat"&&(this.breakT=Math.min(1,this.breakT+t/.55)),this.crushBeat-=t,this.crushBeat<=0&&(this.phase="pushing",this.pushT=0,this.breakKind!=="flat"&&(this.breakT=1))):this.phase==="pushing"?(this.pushT+=t/qu,this.piston+=(0-this.piston)*Math.min(1,t*4),this.breakKind!=="flat"&&(this.breakT=1),this.pushT>=1&&this.pressItem&&(this.cart.push(this.asScrap(this.pressItem,this.sweetHit)),this.pressItem=null,this.phase="empty",this.pushT=0,this.squash=0,this.breakT=0,this.sweetHit=!1,this.host.markDirty())):this.phase==="eject"?(this.ejectT+=t/(this.ejectStyle==="pass"?.42:.28),this.piston+=(0-this.piston)*Math.min(1,t*6),this.ejectT>=1&&(this.pressItem=null,this.phase="empty",this.ejectT=0,this.squash=0,this.host.markDirty())):this.phase==="ready"?(this.piston+=(0-this.piston)*Math.min(1,t*5),this.squash+=(0-this.squash)*Math.min(1,t*6),this.blocked()?this.readyBlocked=!0:(this.readyBlocked&&(this.readyBlocked=!1,this.readyLeft=er),this.readyLeft-=t,this.readyLeft<=0&&this.clearPress(!1))):(this.piston+=(0-this.piston)*Math.min(1,t*5),this.squash+=(0-this.squash)*Math.min(1,t*6));this.phase==="empty"&&this.pullToPress()}tickFurnace(t,e){this.job&&(this.job.progress+=t*e/this.job.duration,this.job.progress>=1&&(this.job.payout>0&&this.host.addPending(this.job.payout),this.job=this.queue.shift()??null,this.host.markDirty()))}resolveGauge(){this.pressItem&&(this.sweetHit=this.needle>=this.sweetAt&&this.needle<=this.sweetEnd,this.shake=1,this.armedNozzle==="flat"&&(this.piston=1),this.beginSlam(!1))}tryBreak(){!this.pressItem||this.phase!=="overload"||this.force<this.pressItem.psi||(this.sweetHit=this.sweetLatched,this.beginSlam(!1))}rollSweet(){const t=Math.min(this.sweetSpan,wl-co),e=Math.max(0,wl-co-t);this.sweetAt=co+Math.random()*e,this.sweetEnd=this.sweetAt+t}beginSlam(t){var r;if(!this.pressItem||this.impact)return;this.breakKind=this.armedNozzle,this.breakT=0;const e=this.pressItem,n=e.synthetic===!0;let s=0;if(!n){this.host.rememberCrush(e.itemId,e.mutation);const o=((r=dn(e.itemId))==null?void 0:r.price)??e.price,a=mh(o);s=this.sweetHit?Math.floor(a*(1+Ou)):a,s>0&&this.host.addCoins(s)}this.impact={cash:s,sweet:this.sweetHit,sound:e.sound,mutation:e.mutation,itemId:e.itemId,synthetic:n,quiet:t},this.phase="slam",this.slamT=0,this.host.event({type:"press"})}fireImpact(){const t=this.impact;this.impact=null,t&&(this.shake=t.sweet?2.4:.95,this.host.event({type:"fx",sound:t.sound,mutation:t.mutation,itemId:t.itemId,sweet:t.sweet}),t.cash>0&&this.host.event({type:"pop",amount:t.cash,sweet:t.sweet}),t.sweet&&(this.plateFlash=1,this.host.event({type:"hit"})),this.host.event({type:"sfx",sound:t.sound,itemId:t.itemId,mutation:t.mutation,sweet:t.sweet,nozzle:this.breakKind}),!t.quiet&&!t.synthetic&&this.host.toast({code:t.sweet?"sweet":"crushed"}),this.host.isEmitting()&&Il(t.sweet?28:16))}commitFree(){const t=this.pressItem;!t||t.synthetic===!0||t.paid===!0||(t.paid=!0,this.host.discover(t.itemId,t.mutation),this.host.markDirty())}pullToPress(){if(this.phase!=="empty"||this.incoming)return;const t=this.front();if(!t||t.z>nt.pickupZ+.05)return;if(!this.fitsPress(t)){this.belt=this.belt.filter(n=>n.uid!==t.uid),this.launchBin(this.toOwned(t),nt.beltX,nt.beltSurfaceY,nt.beltFromZ);return}this.belt=this.belt.filter(n=>n.uid!==t.uid);const e=this.toOwned(t);e.paid=!1,this.phase="incoming",this.incoming={item:e,t:0,fromZ:t.z}}blocked(){const t=this.pressItem;return!t||t.synthetic===!0?!1:t.psi>He(this.psi())+.01}armReady(){this.readyBlocked=this.blocked(),this.readyLeft=er}clearPress(t){const e=this.pressItem;!e||this.phase!=="ready"||(this.pressItem=null,this.phase="empty",this.squash=0,this.piston=0,this.launchBin(e,nt.pressX,nt.tableY,nt.pressZ),t&&this.host.toast({code:"skipped"}),this.host.markDirty())}fitsPress(t){return t.psi<=He(this.psi())+.01}launchBin(t,e,n,s){this.binToss={item:t,t:0,fromX:e,fromY:n,fromZ:s}}tickBin(t){this.binToss&&(this.binToss.t+=t/.95,this.binToss.t>=1&&(this.binToss=null))}tickCart(t){const e=t*2;if(this.cartPose==="idle"&&this.cart.length>=yl&&this.sendCart(!0),this.cartPose!=="idle"){if(this.cartPose==="go"){this.cartT+=e/Bu,this.cartT>=1&&(this.cartT=0,this.cartPose="dump",this.dumped=!1);return}if(this.cartPose==="dump"){if(this.cartT+=e/zu,!this.dumped&&this.cartT>=.42){this.dumped=!0;const n=this.transit;this.transit=[];for(const s of n)this.enqueue(s);this.cartQuiet||this.host.toast({code:"furnaceCart",amount:n.length}),this.host.markDirty()}this.cartT>=1&&(this.cartT=0,this.cartPose="back");return}this.cartT+=e/Vu,this.cartT>=1&&(this.cartT=0,this.cartPose="idle",this.transit=[])}}enqueue(t){var a;const e=Tl(t.rarity),n=fe(t.mutation),s=((a=dn(t.itemId))==null?void 0:a.price)??t.price,r=this.host.markup(s,(n==null?void 0:n.multiplier)??1),o={itemId:t.itemId,rarity:t.rarity,payout:r,duration:(e==null?void 0:e.smelt)??15,progress:0};this.job?this.queue.push(o):this.job=o}enforceRush(){const t=this.rush;if(t)for(const e of this.belt){if(e.rescue)continue;if(t==="gold"||t==="diamond"||t==="rainbow"){e.mutation!==t&&(e.mutation=t);continue}if(e.rarity==="epic"||e.rarity==="legendary"||e.rarity==="secret")continue;const n=Al(this.psi(),1,"legend");e.itemId=n.item.id,e.mutation=n.mutation.id,e.price=n.item.price,e.psi=n.item.psi,e.rarity=n.item.rarity,e.sound=n.item.sound}}rollOffer(){return this.offerSerial+=1,Al(this.psi(),this.offerSerial,this.rush)}spawnAt(t,e,n,s,r=!1){const o=e?dn(e):null,a=n?fe(n):null,l=o&&a?{item:o,mutation:a}:this.rollOffer(),c={uid:uo(),itemId:l.item.id,mutation:l.mutation.id,price:s??l.item.price,psi:l.item.psi,rarity:l.item.rarity,sound:l.item.sound,z:t,hold:bl,waiting:r,rescue:r};!r&&c.rarity==="secret"&&this.host.toast({code:"secret",itemId:c.itemId,mutation:c.mutation}),this.belt.push(c)}front(){let t=null;for(const e of this.belt)(!t||e.z<t.z)&&(t=e);return t}gauge(t){return this.pressItem?this.phase==="gauge"?{mode:"sweet",needle:this.needle,sweetMin:this.sweetAt,sweetMax:this.sweetEnd,force:this.psi(),need:this.pressItem.psi,cap:t,strain:!1}:this.phase==="overload"?{mode:"overload",needle:ln(this.force/t,0,1),sweetMin:this.sweetAt,sweetMax:this.sweetEnd,force:this.force,need:this.pressItem.psi,cap:t,strain:this.holding&&this.force>0}:null:null}asVisual(t,e){return{itemId:t.itemId,mutation:t.mutation,rarity:t.rarity,squash:e}}toOwned(t){return{uid:t.uid,itemId:t.itemId,mutation:t.mutation,price:t.price,psi:t.psi,rarity:t.rarity,sound:t.sound}}asScrap(t,e){return{itemId:t.itemId,mutation:t.mutation,rarity:t.rarity,price:t.price,sweet:t.synthetic?!1:e,synthetic:t.synthetic===!0}}parseOwned(t){if(!t)return null;const e=dn(t.itemId),n=fe(t.mutation);return!e||!n?null:{uid:t.uid||uo(),itemId:e.id,mutation:n.id,price:Ll(t.price,e.price),psi:e.psi,rarity:e.rarity,sound:e.sound,synthetic:t.synthetic===!0,paid:t.paid!==!1}}parseCart(t){if(!t)return null;const e=dn(t.itemId),n=fe(t.mutation);return!e||!n?null:{itemId:e.id,mutation:n.id,rarity:e.rarity,price:Ll(t.price,e.price),sweet:t.sweet===!0&&t.synthetic!==!0,synthetic:t.synthetic===!0}}parseJob(t){if(!t)return null;const e=dn(t.itemId),n=Tl(t.rarity);return!e||!n?null:{itemId:e.id,rarity:n.id,payout:ln(typeof t.payout=="number"&&Number.isFinite(t.payout)?t.payout:e.price,1,1e15),duration:n.smelt,progress:ln(typeof t.progress=="number"&&Number.isFinite(t.progress)?t.progress:0,0,.99)}}}const Dl={porter:0,presser:1,hauler:2},fo="hpt-sfx",po="hpt-bgm";function Ul(i,t){try{const e=localStorage.getItem(i);if(e==="0")return!1;if(e==="1")return!0}catch{}return t}function ir(i,t){try{localStorage.setItem(i,t?"1":"0")}catch{}}function Le(i,t,e){return Math.min(e,Math.max(t,i))}function Kt(i,t){return typeof i=="number"&&Number.isFinite(i)?i:t}function md(){return{piston:0,pusher:0,furnace:0,furnaceOn:!1,porter:!1,presser:!1,hauler:!1,porterWork:0,presserWork:0,haulerWork:0,cartPose:"idle",cartT:0,needle:.15,furnaceLeft:0}}const gd=["crush","sweet","overload","furnace","index","finale"],Nl=["gold","diamond","rainbow","legend"],_d=60,Ol=600;function Sh(i){return gd.includes(i)?i:"crush"}class vd{constructor(t,e){E(this,"coins",Or);E(this,"gears",0);E(this,"smeltLevel",0);E(this,"incomeLevel",0);E(this,"rebirths",0);E(this,"soundOn",!0);E(this,"musicOn",!0);E(this,"lang");E(this,"discovered",new Set);E(this,"discoveredList",[]);E(this,"grantedDecile",0);E(this,"pendingCoins",0);E(this,"boostLeft",0);E(this,"coinLeft",0);E(this,"heatLeft",0);E(this,"wheelAt",0);E(this,"wheelBusy",!1);E(this,"wheelFreeSpin",!1);E(this,"wheelPrize",null);E(this,"pressSkin","stock");E(this,"furnaceSkin","brick");E(this,"ownedPress",new Set(["stock"]));E(this,"ownedFurnace",new Set(["brick"]));E(this,"ownedPressList",["stock"]);E(this,"ownedFurnaceList",["brick"]);E(this,"active",0);E(this,"nozzle","flat");E(this,"speed",[0,0,0]);E(this,"ores",new Set);E(this,"ingots",new Set);E(this,"forge",null);E(this,"lastCrush",null);E(this,"seenTip",!1);E(this,"tutorialDone",!1);E(this,"tutorialStep","crush");E(this,"sweetArmed",!1);E(this,"overloadArmed",!1);E(this,"furnaceSeen",!1);E(this,"furnaceDwell",0);E(this,"indexOpened",!1);E(this,"wheelFlash",0);E(this,"lastPhase","empty");E(this,"tutorialSync",!1);E(this,"rushKind",null);E(this,"rushLeft",0);E(this,"rushGap",Ol);E(this,"rushCursor",0);E(this,"idle",0);E(this,"autoLatched",!1);E(this,"emitting",!0);E(this,"dirty",!1);E(this,"reducedMotion",!1);E(this,"toast",null);E(this,"hitStop",0);E(this,"events",[]);E(this,"oreList",[]);E(this,"ingotList",[]);E(this,"ingotFlags",we.map(()=>!1));E(this,"bayViews",pi.map(()=>md()));E(this,"cycles",[12,12,12]);E(this,"lines");E(this,"host");var n;this.lang=(t==null?void 0:t.lang)??e,this.reducedMotion=((n=window.matchMedia)==null?void 0:n.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,this.host={getCoins:()=>this.coins,spend:s=>this.spend(s),addCoins:s=>this.addCoins(s),addPending:s=>this.creditMelt(s),markup:(s,r)=>this.markup(s,r),discover:(s,r)=>this.discover(s,r),rememberCrush:(s,r)=>{this.lastCrush={itemId:s,mutation:r},this.dirty=!0},toast:s=>this.say(s),event:s=>{if(s.type==="hit"){this.emitting&&(this.hitStop=Zu);return}s.type==="sfx"&&this.emitting&&(this.seenTip=!0),this.emitting&&this.events.push(s)},markDirty:()=>{this.dirty=!0},isEmitting:()=>this.emitting},this.lines=pi.map((s,r)=>new pd(r,this.host)),t?this.restore(t):this.lines[0].unlock(!0),this.automateOlderLines(),this.soundOn=Ul(fo,this.soundOn),this.musicOn=Ul(po,this.musicOn),ir(fo,this.soundOn),ir(po,this.musicOn),this.syncIndex(!1),this.checkOres(!1)}hitFrozen(){return this.hitStop>0}tick(t){if(this.hitStop>0){this.hitStop=Math.max(0,this.hitStop-t);return}if(this.pendingCoins>0){const o=this.pendingCoins;this.pendingCoins=0,this.creditMelt(o)}const e=this.boostLeft>0?2:1,n=this.heatLeft>0?2:1;this.boostLeft>0&&(this.boostLeft=Math.max(0,this.boostLeft-t)),this.coinLeft>0&&(this.coinLeft=Math.max(0,this.coinLeft-t)),this.heatLeft>0&&(this.heatLeft=Math.max(0,this.heatLeft-t)),this.idle+=t;const s=this.newestLine();this.cycles[0]=Zn(this.speed[0]),this.cycles[1]=Zn(this.speed[1]),this.cycles[2]=Zn(this.speed[2]);let r=!1;for(let o=0;o<this.lines.length;o+=1){if(!this.lines[o].isUnlocked())continue;const l=o<s||s>=1&&this.lines[o].ownsAny()&&this.idle>=Ju;l&&(r=!0);const c={beltMul:e,furnaceSpeed:ea(this.smeltLevel)*e*n,rush:this.rushKind,robotMul:e,auto:l,cycles:this.cycles,sweet:Cl(this.speed[1]),sweetWidth:vh(this.speed[1]),pace:xh(this.speed[0]),last:this.lastCrush,nozzle:this.nozzle};this.emitting=o===this.active,this.lines[o].tick(t,c)}if(this.emitting=!0,r&&!this.autoLatched?(this.autoLatched=!0,this.setToast({code:"autoOn"})):r||(this.autoLatched=!1),this.maybeRescue(),this.forge&&(this.forge.left-=t*e,this.forge.left<=0)){const o=this.forge.mutation;this.forge=null,this.ores.delete(o),this.ingots.add(o),this.setToast({code:"ingot",mutation:o}),this.dirty=!0}this.toast&&performance.now()>this.toast.until&&(this.toast=null),this.tickTutorial(t),this.tickRush(t)}visual(){const t=this.boostLeft>0?2:1,e=this.furnacePace();for(let s=0;s<this.lines.length;s+=1)this.lines[s].fillBay(this.bayViews[s],this.cycles),this.bayViews[s].furnaceLeft=this.lines[s].furnaceSeconds(e);we.forEach((s,r)=>{this.ingotFlags[r]=this.ingots.has(s.id)});const n=this.lines[this.active].picture(t,this.pendingCoins);return n.shake=this.reducedMotion?n.shake*.15:n.shake,{...n,activeLine:this.active,nozzle:this.nozzle,bays:this.bayViews,ingots:this.ingotFlags,forgeOn:this.forge!==null,focus:this.stepFocus(),pressSkin:this.pressSkin,furnaceSkin:this.furnaceSkin}}hud(){var o,a,l;const t=this.lines[this.active],e=t.hudSlice(),n=_h(t.def.levels,t.levelIndex()),s=this.furnacePace(),r=this.toast?{code:this.toast.code,itemId:this.toast.itemId,mutation:this.toast.mutation,amount:this.toast.amount,n:this.toast.n}:null;this.oreList.length=0,this.ingotList.length=0;for(const c of we)this.ores.has(c.id)&&this.oreList.push(c.id),this.ingots.has(c.id)&&this.ingotList.push(c.id);return{lang:this.lang,soundOn:this.soundOn,musicOn:this.musicOn,coins:this.coins,gears:this.gears,psi:t.psi(),pressLevel:t.levelNumber(),offer:e.offer,offerAffordable:!e.pressItem||e.pressItem.psi<=He(t.psi())+.01,crushReward:this.crushReward(e),pressPaid:e.pressPaid,offerGoesToWarehouse:e.phase!=="empty",warehouseCount:e.warehouseCount,canLoadWarehouse:e.canLoadWarehouse,warehouseTop:e.warehouseTop,phase:e.phase,crushActive:e.phase==="gauge"||e.phase==="overload"||e.phase==="ready"&&!!e.pressItem,crushMode:e.crushMode,pressItem:e.pressItem,gauge:e.gauge,cartCount:e.cartCount,furnaceMode:e.cartCount>0?"cart":e.phase==="ready"&&e.pressItem&&e.pressPaid?"whole":"none",furnaceActive:e.furnaceActive,furnaceItemId:e.furnaceItemId,furnaceLeft:t.furnaceSeconds(s),furnaceProgress:e.furnaceProgress,queueCount:e.queueCount,pendingCoins:this.pendingCoins,boostLeft:this.boostLeft,nextPsi:(n==null?void 0:n.psi)??null,upgradeCost:(n==null?void 0:n.cost)??null,smeltLevel:this.smeltLevel,smeltCost:this.smeltLevel<oi.length?oi[this.smeltLevel]:null,incomeLevel:this.incomeLevel,incomeCost:this.incomeLevel<ai.length?ai[this.incomeLevel]:null,indexProgress:this.progress(),discovered:this.discoveredList,toast:r,rebirthLocked:!this.lines.some(c=>c.isUnlocked()&&c.levelIndex()>=3),rebirths:this.rebirths,hint:this.hint(e.phase,((o=e.pressItem)==null?void 0:o.psi)??0,e.cartCount),activeLine:this.active,capPsi:t.cap(),lines:this.lines.map((c,h)=>({unlocked:c.isUnlocked(),psi:c.isUnlocked()?c.psi():c.def.levels[0].psi,unlockCost:c.def.unlockCost,auto:c.isUnlocked()&&h<this.newestLine()})),robots:{porter:t.robotOwned(0),presser:t.robotOwned(1),hauler:t.robotOwned(2)},robotCost:{porter:t.robotPrice(0),presser:t.robotPrice(1),hauler:t.robotPrice(2)},robotSec:{porter:this.cycles[0],presser:this.cycles[1],hauler:this.cycles[2]},speedLevel:{porter:this.speed[0],presser:this.speed[1],hauler:this.speed[2]},speedCost:{porter:this.speed[0]<Oe.length?Oe[this.speed[0]]:null,presser:this.speed[1]<Oe.length?Oe[this.speed[1]]:null,hauler:this.speed[2]<Oe.length?Oe[this.speed[2]]:null},sweetPct:Math.round(Cl(this.speed[1])*100),nozzle:this.nozzle,profit:this.profit(),hallPct:Math.round((na(this.ingotList)-1)*100),ores:this.oreList,ingots:this.ingotList,forgeLeft:((a=this.forge)==null?void 0:a.left)??0,forgeMutation:((l=this.forge)==null?void 0:l.mutation)??null,autoCycle:this.autoLatched,focus:this.stepFocus(),coach:this.tutorialDone&&!this.seenTip,cartPose:e.cartPose,upgradeReserve:!1,upgradeReady:n!==null&&this.coins>=n.cost,lineReserve:this.lines.map(()=>!1),robotReserve:{porter:!1,presser:!1,hauler:!1},dots:{upgrade:n!==null&&this.coins>=n.cost,shop:this.shopReady(),index:this.ores.size>0,rebirth:this.lines.some(c=>c.isUnlocked()&&c.levelIndex()>=3)},wheelReady:Date.now()>=this.wheelAt&&!this.wheelBusy,wheelLeft:Math.max(0,(this.wheelAt-Date.now())/1e3),wheelBag:this.wheelPurse(),pressSkin:this.pressSkin,furnaceSkin:this.furnaceSkin,ownedPress:this.ownedPressList,ownedFurnace:this.ownedFurnaceList,tutorial:this.tutorialView(),rush:this.rushKind?{id:this.rushKind,left:this.rushLeft}:{id:null,left:this.rushGap}}}pullEvents(){const t=this.events;return this.events=[],t}isDirty(){return this.dirty}clearDirty(){this.dirty=!1}setLang(t){this.lang!==t&&(this.lang=t,this.dirty=!0)}toggleSound(){return this.soundOn=!this.soundOn,ir(fo,this.soundOn),this.dirty=!0,this.soundOn}toggleMusic(){return this.musicOn=!this.musicOn,ir(po,this.musicOn),this.dirty=!0,this.musicOn}hold(t){this.lines[this.active].setHold(t)}selectLine(t){const e=this.lines[t];if(e){if(this.touch(),!e.isUnlocked()){if(t>0&&!this.lines[t-1].isUnlocked()){this.setToast({code:"lineLocked"});return}const n=e.def.unlockCost;if(this.coins<n){this.setToast({code:"noCoins"});return}if(!this.spend(n)){this.setToast({code:"noCoins"});return}e.unlock(!1),this.automateOlderLines(),this.setToast({code:"lineOpen",n:t+1})}this.active=t,this.dirty=!0}}skip(){this.touch(),this.lines[this.active].skip()}loadWarehouse(){this.touch(),this.lines[this.active].loadWarehouse()}crush(){this.touch();const t=this.lines[this.active],e=t.hudSlice().phase;t.crush();const n=t.hudSlice().phase;this.noteTutorial(e,n),this.lastPhase=n}toFurnace(){this.touch(),this.lines[this.active].toFurnace()}upgradePress(){this.touch(),this.lines[this.active].upgrade()}buyRobot(t){this.touch(),this.lines[this.active].hire(Dl[t])}buyShop(t){if(this.touch(),t==="porter"||t==="presser"||t==="hauler"||t==="auto"){const r=t==="auto"?0:Dl[t];this.upgradeRobot(r);return}const e=t==="smelt"?oi:ai,n=t==="smelt"?this.smeltLevel:this.incomeLevel;if(n>=e.length){this.setToast({code:"maxShop"});return}const s=e[n];if(this.gears<s){this.setToast({code:"noGears"});return}this.gears-=s,t==="smelt"?this.smeltLevel+=1:this.incomeLevel+=1,this.setToast({code:"shopOk"}),this.dirty=!0}equipNozzle(t){this.touch();const e=Ds.find(n=>n.id===t);if(!e||this.rebirths<e.rebirth){this.setToast({code:"nozzleLocked"});return}this.nozzle!==t&&(this.nozzle=t,this.setToast({code:"nozzleOk"}),this.dirty=!0)}startForge(t){if(this.touch(),this.forge){this.setToast({code:"forgeBusy"});return}if(this.ingots.has(t)){this.setToast({code:"forgeDone"});return}if(!this.ores.has(t)){this.setToast({code:"forgeNone"});return}this.forge={mutation:t,left:Fr},this.dirty=!0}rebirth(){if(this.touch(),!this.lines.some(t=>t.isUnlocked()&&t.levelIndex()>=3))return this.setToast({code:"rebirthLocked"}),!1;this.rebirths+=1,this.coins=Or,this.pendingCoins=0,this.boostLeft=0,this.coinLeft=0,this.heatLeft=0,this.forge=null;for(const t of this.lines)t.resetRun();return this.active=0,this.setToast({code:"rebirthOk"}),this.dirty=!0,!0}activateBoost(){this.boostLeft=Math.max(this.boostLeft,0)+yi,this.setToast({code:"boostOn"}),this.dirty=!0}notifyAdFail(){this.setToast({code:"adFail"})}startWheel(t){if(this.wheelBusy||t==="free"&&Date.now()<this.wheelAt)return null;const e=Math.floor(Math.random()*ho.length),n=ho[e]??"coins";return this.wheelBusy=!0,this.wheelFreeSpin=t==="free",this.wheelPrize=n,t==="free"&&(this.wheelAt=Date.now()+El),this.dirty=!0,{index:ho.indexOf(n)}}finishWheel(){const t=this.wheelPrize,e=this.wheelFreeSpin;return this.wheelPrize=null,this.wheelFreeSpin=!1,this.wheelBusy=!1,t?(this.grantWheel(t),e):!1}buySkin(t,e){return this.touch(),t==="press"?this.takePressSkin(e):this.takeFurnaceSkin(e)}grantSkin(t,e){if(t==="press"){const s=Ls.find(r=>r.id===e);if(!(s!=null&&s.ad))return;this.ownPress(s.id);return}const n=Is.find(s=>s.id===e);n!=null&&n.ad&&this.ownFurnace(n.id)}toSave(){return{v:2,savedAt:Date.now(),coins:this.coins,gears:this.gears,smeltLevel:this.smeltLevel,incomeLevel:this.incomeLevel,rebirths:this.rebirths,soundOn:this.soundOn,musicOn:this.musicOn,lang:this.lang,discovered:this.discoveredList,grantedDecile:this.grantedDecile,pendingCoins:this.pendingCoins,boostLeft:this.boostLeft,activeLine:this.active,lines:this.lines.map(t=>t.toSave()),nozzle:this.nozzle,robotSpeed:[this.speed[0],this.speed[1],this.speed[2]],ores:this.snapshotSet(this.ores),ingots:this.snapshotSet(this.ingots),forge:this.forge?{mutation:this.forge.mutation,left:this.forge.left}:null,lastCrush:this.lastCrush?{...this.lastCrush}:null,seenTip:this.seenTip,wheelAt:this.wheelAt,pressSkin:this.pressSkin,furnaceSkin:this.furnaceSkin,pressSkins:[...this.ownedPressList],furnaceSkins:[...this.ownedFurnaceList],coinBoostLeft:this.coinLeft,heatBoostLeft:this.heatLeft,tutorialCompleted:this.tutorialDone,tutorialStep:this.tutorialStep}}snapshotSet(t){const e=[];for(const n of we)t.has(n.id)&&e.push(n.id);return e}restore(t){var r,o,a,l;this.coins=Le(Kt(t.coins,Or),0,1e15),this.gears=Le(Math.floor(Kt(t.gears,0)),0,1e5),this.smeltLevel=Le(Math.floor(Kt(t.smeltLevel,0)),0,oi.length),this.incomeLevel=Le(Math.floor(Kt(t.incomeLevel,0)),0,ai.length),this.rebirths=Le(Math.floor(Kt(t.rebirths,0)),0,999),this.soundOn=t.soundOn!==!1,this.musicOn=t.musicOn!==!1,this.pendingCoins=Le(Kt(t.pendingCoins,0),0,1e15),this.boostLeft=Le(Kt(t.boostLeft,0),0,yi*4),this.coinLeft=Le(Kt(t.coinBoostLeft,0),0,yi*4),this.heatLeft=Le(Kt(t.heatBoostLeft,0),0,yi*4);const e=Date.now()+El,n=Kt(t.wheelAt,0);this.wheelAt=n>e?e:Math.max(0,n),this.pressSkin=Kr(t.pressSkin),this.furnaceSkin=$r(t.furnaceSkin),this.ownedPress.clear(),this.ownedPress.add("stock");for(const c of t.pressSkins??[]){const h=Kr(c);(h!=="stock"||c==="stock")&&this.ownedPress.add(h)}this.ownedPress.has(this.pressSkin)||(this.pressSkin="stock"),this.ownedFurnace.clear(),this.ownedFurnace.add("brick");for(const c of t.furnaceSkins??[])$r(c)===c&&this.ownedFurnace.add(c);this.ownedFurnace.has(this.furnaceSkin)||(this.furnaceSkin="brick"),this.syncSkins();for(const c of t.discovered??[])ph(c)&&this.discovered.add(c);this.discoveredList=[...this.discovered];const s=Math.min(10,Math.floor(this.progress()*10));this.grantedDecile=typeof t.grantedDecile=="number"?Le(Math.floor(t.grantedDecile),0,10):s,this.nozzle=Ds.some(c=>c.id===t.nozzle)?t.nozzle:"flat",this.rebirths<(((r=Ds.find(c=>c.id===this.nozzle))==null?void 0:r.rebirth)??0)&&(this.nozzle="flat"),this.speed[0]=Le(Math.floor(Kt((o=t.robotSpeed)==null?void 0:o[0],0)),0,di),this.speed[1]=Le(Math.floor(Kt((a=t.robotSpeed)==null?void 0:a[1],0)),0,di),this.speed[2]=Le(Math.floor(Kt((l=t.robotSpeed)==null?void 0:l[2],0)),0,di);for(const c of t.ores??[]){const h=fe(c);h&&this.ores.add(h.id)}for(const c of t.ingots??[]){const h=fe(c);h&&(this.ingots.add(h.id),this.ores.delete(h.id))}t.forge&&fe(t.forge.mutation)&&(this.forge={mutation:t.forge.mutation,left:Le(Kt(t.forge.left,Fr),.1,Fr)}),t.lastCrush&&dn(t.lastCrush.itemId)&&fe(t.lastCrush.mutation)&&(this.lastCrush={itemId:t.lastCrush.itemId,mutation:fe(t.lastCrush.mutation).id}),this.seenTip=t.seenTip===!0,this.tutorialDone=t.tutorialCompleted===!0,this.tutorialStep=Sh(t.tutorialStep),this.tutorialDone&&(this.seenTip=!0),this.lines.forEach((c,h)=>c.restore(t.lines[h]??null)),this.lines[0].isUnlocked()||this.lines[0].unlock(!1),this.active=Le(Math.floor(Kt(t.activeLine,0)),0,this.lines.length-1),this.lines[this.active].isUnlocked()||(this.active=0),this.cycles[0]=Zn(this.speed[0]),this.cycles[1]=Zn(this.speed[1]),this.cycles[2]=Zn(this.speed[2])}upgradeRobot(t){if(this.speed[t]>=Oe.length){this.setToast({code:"maxShop"});return}const e=Oe[this.speed[t]];if(this.gears<e){this.setToast({code:"noGears"});return}this.gears-=e,this.speed[t]+=1,this.cycles[t]=Zn(this.speed[t]),this.setToast({code:"shopOk"}),this.dirty=!0}spend(t){return this.coins<t?!1:(this.coins-=t,this.dirty=!0,!0)}addCoins(t){const e=Math.floor(t)*(this.coinLeft>0?2:1);return e<=0?0:(this.coins+=e,this.dirty=!0,e)}creditMelt(t){const e=Math.floor(t)*(this.coinLeft>0?2:1);e<=0||(this.coins+=e,this.dirty=!0,this.emitting&&this.events.push({type:"fountain",amount:e}))}crushReward(t){var s,r,o,a;const e=((s=t.pressItem)==null?void 0:s.itemId)??((r=t.offer)==null?void 0:r.itemId);if(!e)return 0;const n=((o=dn(e))==null?void 0:o.price)??((a=t.offer)==null?void 0:a.price)??0;return mh(n)}discover(t,e){const n=od(t,e);this.discovered.has(n)||(this.discovered.add(n),this.discoveredList=[...this.discovered],this.syncIndex(this.emitting),this.checkOres(this.emitting))}checkOres(t){let e=!1;for(const n of we)this.ores.has(n.id)||this.ingots.has(n.id)||yh(this.discoveredList,n.id)<ta()/we.length||(this.ores.add(n.id),e=!0,t&&this.setToast({code:"ore",mutation:n.id}));e&&(this.dirty=!0)}syncIndex(t){const e=Math.min(10,Math.floor(this.progress()*10));if(e<=this.grantedDecile)return;const n=e-this.grantedDecile;this.grantedDecile=e;const s=n*Xu;this.gears+=s,this.dirty=!0,t&&this.setToast({code:"indexGears",amount:s})}progress(){return this.discovered.size/ta()}profit(){return gh(this.incomeLevel,this.rebirths)*na(this.snapshotSet(this.ingots))}markup(t,e){return hd(t,e,this.nozzle,this.incomeLevel,this.rebirths,this.snapshotSet(this.ingots))}shopReady(){return this.smeltLevel<oi.length&&this.gears>=oi[this.smeltLevel]||this.incomeLevel<ai.length&&this.gears>=ai[this.incomeLevel]||this.speed[1]<Oe.length&&this.gears>=Oe[this.speed[1]]||this.speed[0]<Oe.length&&this.gears>=Oe[this.speed[0]]}maybeRescue(){if(!(this.coins>=Nu||this.pendingCoins>0)){for(const t of this.lines)if(t.isUnlocked()&&!t.pipelineEmpty())return;this.lines[this.active].grantRescue()}}skipTutorial(){this.completeTutorial()}finishTutorial(){this.completeTutorial()}notifyIndex(t){return this.tutorialDone||this.tutorialStep!=="index"?(this.indexOpened=!1,!1):t?(this.indexOpened=!0,!1):this.indexOpened?(this.indexOpened=!1,this.tutorialStep="finale",this.wheelFlash=1,this.markTutorial(),!0):!1}consumeTutorialSync(){const t=this.tutorialSync;return this.tutorialSync=!1,t}furnacePace(){const t=this.boostLeft>0?2:1,e=this.heatLeft>0?2:1;return ea(this.smeltLevel)*t*e}beginRush(t,e){this.rushKind=t,this.rushLeft=e,this.events.push({type:"alert"})}tickRush(t){if(this.rushLeft>0){this.rushLeft=Math.max(0,this.rushLeft-t),this.rushLeft<=0&&(this.rushKind=null,this.rushLeft=0,this.rushGap=Ol);return}if(this.rushGap-=t,this.rushGap>0)return;const e=Nl[this.rushCursor%Nl.length]??"gold";this.rushCursor+=1,this.beginRush(e,_d)}noteTutorial(t,e){this.tutorialDone||t===e||(this.tutorialStep==="crush"&&e==="gauge"?(this.tutorialStep="sweet",this.sweetArmed=!0,this.markTutorial()):this.tutorialStep==="crush"&&e==="overload"?(this.tutorialStep="sweet",this.markTutorial()):this.tutorialStep==="sweet"&&e==="gauge"?this.sweetArmed=!0:this.tutorialStep==="sweet"&&this.sweetArmed&&t==="gauge"?(this.tutorialStep="overload",this.sweetArmed=!1,this.markTutorial()):this.tutorialStep==="overload"&&e==="overload"?this.overloadArmed=!0:this.tutorialStep==="overload"&&this.overloadArmed&&t==="overload"&&(this.tutorialStep="furnace",this.overloadArmed=!1,this.furnaceDwell=0,this.markTutorial()))}tickTutorial(t){if(this.wheelFlash>0&&(this.wheelFlash=Math.max(0,this.wheelFlash-t)),this.tutorialDone)return;const n=this.lines[this.active].hudSlice();(n.cartPose!=="idle"||n.furnaceActive)&&(this.furnaceSeen=!0),n.phase!==this.lastPhase&&(this.noteTutorial(this.lastPhase,n.phase),this.lastPhase=n.phase),this.tutorialStep==="furnace"&&(this.furnaceSeen||n.furnaceActive||n.cartPose!=="idle")&&(n.furnaceActive&&(this.furnaceDwell+=t),this.furnaceDwell>=4.5&&(this.tutorialStep="index",this.furnaceDwell=0,this.indexOpened=!1,this.markTutorial()))}tutorialView(){var n,s;if(this.tutorialDone)return null;const t=this.lines[this.active],e=t.hudSlice();if(this.tutorialStep==="crush")return{step:"crush",target:"crush",finale:!1};if(this.tutorialStep==="sweet")return e.phase!=="gauge"?null:{step:"sweet",target:"gauge",finale:!1};if(this.tutorialStep==="overload"){const r=t.psi(),o=He(r),a=((n=e.pressItem)==null?void 0:n.psi)??((s=e.offer)==null?void 0:s.psi)??0,l=a>r+.01&&a<=o+.01;return e.phase!=="overload"&&!l?null:{step:"overload",target:"gauge",finale:!1}}return this.tutorialStep==="furnace"?!this.furnaceSeen&&e.cartPose==="idle"&&!e.furnaceActive?null:{step:"furnace",target:"furnace",finale:!1}:this.tutorialStep==="index"?{step:"index",target:"index",finale:!1}:{step:"finale",target:this.wheelFlash>0?"wheel":"none",finale:!0}}completeTutorial(){this.tutorialDone||(this.tutorialDone=!0,this.seenTip=!0,this.wheelFlash=0,this.markTutorial())}markTutorial(){this.tutorialSync=!0,this.dirty=!0}stepFocus(){const t=this.lines[this.active],e=t.hudSlice();return!this.tutorialDone&&this.tutorialStep==="furnace"?"furnace":!this.tutorialDone&&this.tutorialStep==="crush"||!this.tutorialDone&&this.tutorialStep==="sweet"&&e.phase==="gauge"||e.phase==="gauge"||e.phase==="overload"?"crush":e.phase==="ready"&&e.pressItem?e.pressItem.psi>He(t.psi())+.01?"none":"crush":e.cartCount>0||e.cartPose!=="idle"||e.phase==="crushed"||e.phase==="pushing"||e.phase==="slam"?"furnace":"none"}hint(t,e,n){return t==="gauge"?"sweet":t==="overload"?"overload":t==="ready"&&e>0?e>He(this.lines[this.active].psi())?"weak":"crush":n>0?"furnace":t==="pushing"||t==="crushed"||t==="slam"?"push":this.autoLatched?"auto":"crush"}say(t){this.emitting&&this.setToast(t)}setToast(t){this.toast={...t,until:performance.now()+2600}}newestLine(){let t=0;for(let e=0;e<this.lines.length;e+=1)this.lines[e].isUnlocked()&&(t=e);return t}automateOlderLines(){const t=this.newestLine();for(let e=0;e<t;e+=1)this.lines[e].automate()}touch(){this.idle=0,this.autoLatched=!1}wheelPurse(){var n;const t=((n=this.lines[this.active])==null?void 0:n.psi())??0;let e=0;for(const s of Ge)s.psi<=t+.001&&s.price>e&&(e=s.price);return e<=0&&(e=Ge[0].price),Math.max(40,this.markup(e,1)*4)}grantWheel(t){const e=this.wheelPurse();if(t==="coins"||t==="jackpot"){const n=this.addCoins(t==="jackpot"?e*5:e);n>0&&this.emitting&&this.events.push({type:"coins",amount:n}),this.setToast({code:t==="jackpot"?"wheelJackpot":"wheelCoins",amount:n});return}if(t==="gears10"||t==="gears25"){const n=t==="gears25"?25:10;this.gears=Math.min(1e5,this.gears+n),this.dirty=!0,this.setToast({code:"wheelGears",amount:n});return}if(t==="coins2"){this.coinLeft=Math.max(this.coinLeft,0)+yi,this.dirty=!0,this.setToast({code:"wheelCoins2"});return}this.heatLeft=Math.max(this.heatLeft,0)+yi,this.dirty=!0,this.setToast({code:"wheelHeat"})}takePressSkin(t){const e=Ls.find(n=>n.id===t);return e?this.ownedPress.has(e.id)?(this.pressSkin!==e.id&&(this.pressSkin=e.id,this.dirty=!0,this.setToast({code:"skinOk"})),"ok"):e.ad?"ad":this.paySkin(e.cost)?(this.ownPress(e.id),"ok"):"no":"no"}takeFurnaceSkin(t){const e=Is.find(n=>n.id===t);return e?this.ownedFurnace.has(e.id)?(this.furnaceSkin!==e.id&&(this.furnaceSkin=e.id,this.dirty=!0,this.setToast({code:"skinOk"})),"ok"):e.ad?"ad":this.paySkin(e.cost)?(this.ownFurnace(e.id),"ok"):"no":"no"}paySkin(t){return t<=0?!0:this.coins<t?(this.setToast({code:"noCoins"}),!1):this.spend(t)}ownPress(t){this.ownedPress.add(t),this.pressSkin=t,this.syncSkins(),this.setToast({code:"skinOk"}),this.dirty=!0}ownFurnace(t){this.ownedFurnace.add(t),this.furnaceSkin=t,this.syncSkins(),this.setToast({code:"skinOk"}),this.dirty=!0}syncSkins(){this.ownedPressList.length=0;for(const t of Ls)this.ownedPress.has(t.id)&&this.ownedPressList.push(t.id);this.ownedFurnaceList.length=0;for(const t of Is)this.ownedFurnace.has(t.id)&&this.ownedFurnaceList.push(t.id)}}function Br(i){return!i||typeof i!="object"?null:i}function xd(i,t,e){const n=Br(i),r=n??(!n&&e===0&&t?t:null),o=Array.isArray(r==null?void 0:r.robots)?r.robots:[];return{unlocked:e===0?(r==null?void 0:r.unlocked)!==!1:(r==null?void 0:r.unlocked)===!0,pressLevel:Kt(r==null?void 0:r.pressLevel,0),robots:[o[0]===!0,o[1]===!0,o[2]===!0],warehouse:Array.isArray(r==null?void 0:r.warehouse)?r.warehouse:[],cart:Array.isArray(r==null?void 0:r.cart)?r.cart:[],pressItem:(r==null?void 0:r.pressItem)??null,job:(r==null?void 0:r.job)??null,queue:Array.isArray(r==null?void 0:r.queue)?r.queue:[]}}function yd(i){const t=Br(i);if(!t||t.v!==1&&t.v!==2)return null;const e=t.v===1?t:null,n=pi.map((c,h)=>xd(Array.isArray(t.lines)?t.lines[h]:null,e,h));t.v===1&&(n[0].unlocked=!0);const s=t.nozzle==="axe"||t.nozzle==="waffle"||t.nozzle==="flat"?t.nozzle:"flat",r=Array.isArray(t.robotSpeed)?t.robotSpeed:[],o=Br(t.lastCrush),a=Br(t.forge),l=typeof(a==null?void 0:a.mutation)=="string"?fe(a.mutation):null;return{v:2,savedAt:Kt(t.savedAt,0),coins:Kt(t.coins,Or),gears:Kt(t.gears,0),smeltLevel:Kt(t.smeltLevel,0),incomeLevel:Kt(t.incomeLevel,0),rebirths:Kt(t.rebirths,0),soundOn:t.soundOn!==!1,musicOn:t.musicOn!==!1,lang:t.lang==="ru"||t.lang==="en"?t.lang:null,discovered:Array.isArray(t.discovered)?t.discovered.filter(c=>typeof c=="string"):[],grantedDecile:Kt(t.grantedDecile,0),pendingCoins:Kt(t.pendingCoins,0),boostLeft:Kt(t.boostLeft,0),activeLine:Kt(t.activeLine,0),lines:n,nozzle:s,robotSpeed:[Kt(r[0],0),Kt(r[1],0),Kt(r[2],0)],ores:Array.isArray(t.ores)?t.ores.filter(c=>typeof c=="string"):[],ingots:Array.isArray(t.ingots)?t.ingots.filter(c=>typeof c=="string"):[],forge:l?{mutation:l.id,left:Kt(a==null?void 0:a.left,Fr)}:null,lastCrush:o&&typeof o.itemId=="string"&&typeof o.mutation=="string"&&fe(o.mutation)?{itemId:o.itemId,mutation:fe(o.mutation).id}:null,seenTip:typeof t.seenTip=="boolean"?t.seenTip:!0,wheelAt:Kt(t.wheelAt,0),pressSkin:Kr(t.pressSkin),furnaceSkin:$r(t.furnaceSkin),pressSkins:Array.isArray(t.pressSkins)?t.pressSkins.filter(c=>Kr(c)===c):[],furnaceSkins:Array.isArray(t.furnaceSkins)?t.furnaceSkins.filter(c=>$r(c)===c):[],coinBoostLeft:Kt(t.coinBoostLeft,0),heatBoostLeft:Kt(t.heatBoostLeft,0),tutorialCompleted:typeof t.tutorialCompleted=="boolean"?t.tutorialCompleted:!0,tutorialStep:Sh(t.tutorialStep)}}function Kr(i){return i==="gold"||i==="cyber"||i==="inferno"||i==="stock"?i:"stock"}function $r(i){return i==="emerald"||i==="quantum"||i==="brick"?i:"brick"}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Za="170",Md=0,Fl=1,Sd=2,bh=1,wh=2,Tn=3,Yn=0,Ue=1,Cn=2,Xn=0,Zi=1,kl=2,Bl=3,zl=4,bd=5,ci=100,wd=101,Ed=102,Td=103,Ad=104,Cd=200,Rd=201,Pd=202,Ld=203,ia=204,sa=205,Id=206,Dd=207,Ud=208,Nd=209,Od=210,Fd=211,kd=212,Bd=213,zd=214,ra=0,oa=1,aa=2,ts=3,la=4,ca=5,ha=6,ua=7,Eh=0,Vd=1,Hd=2,qn=0,Gd=1,Wd=2,Xd=3,Th=4,qd=5,Yd=6,Kd=7,Ah=300,es=301,ns=302,da=303,fa=304,eo=306,In=1e3,Qe=1001,pa=1002,We=1003,$d=1004,sr=1005,pn=1006,mo=1007,ui=1008,Dn=1009,Ch=1010,Rh=1011,Hs=1012,ja=1013,mi=1014,mn=1015,Ks=1016,Ja=1017,Qa=1018,is=1020,Ph=35902,Lh=1021,Ih=1022,hn=1023,Dh=1024,Uh=1025,ji=1026,ss=1027,tl=1028,el=1029,Nh=1030,nl=1031,il=1033,zr=33776,Vr=33777,Hr=33778,Gr=33779,ma=35840,ga=35841,_a=35842,va=35843,xa=36196,ya=37492,Ma=37496,Sa=37808,ba=37809,wa=37810,Ea=37811,Ta=37812,Aa=37813,Ca=37814,Ra=37815,Pa=37816,La=37817,Ia=37818,Da=37819,Ua=37820,Na=37821,Wr=36492,Oa=36494,Fa=36495,Oh=36283,ka=36284,Ba=36285,za=36286,Zd=3200,jd=3201,Fh=0,Jd=1,Gn="",ve="srgb",as="srgb-linear",no="linear",se="srgb",Mi=7680,Vl=519,Qd=512,tf=513,ef=514,kh=515,nf=516,sf=517,rf=518,of=519,Va=35044,Hl="300 es",Rn=2e3,Zr=2001;class ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gl=1234567;const Us=Math.PI/180,Gs=180/Math.PI;function gn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function sl(i,t){return(i%t+t)%t}function af(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function lf(i,t,e){return i!==t?(e-i)/(t-i):0}function Ns(i,t,e){return(1-e)*i+e*t}function cf(i,t,e,n){return Ns(i,t,1-Math.exp(-e*n))}function hf(i,t=1){return t-Math.abs(sl(i,t*2)-t)}function uf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function df(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ff(i,t){return i+Math.floor(Math.random()*(t-i+1))}function pf(i,t){return i+Math.random()*(t-i)}function mf(i){return i*(.5-Math.random())}function gf(i){i!==void 0&&(Gl=i);let t=Gl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _f(i){return i*Us}function vf(i){return i*Gs}function xf(i){return(i&i-1)===0&&i!==0}function yf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const sn={DEG2RAD:Us,RAD2DEG:Gs,generateUUID:gn,clamp:Ee,euclideanModulo:sl,mapLinear:af,inverseLerp:lf,lerp:Ns,damp:cf,pingpong:hf,smoothstep:uf,smootherstep:df,randInt:ff,randFloat:pf,randFloatSpread:mf,seededRandom:gf,degToRad:_f,radToDeg:vf,isPowerOfTwo:xf,ceilPowerOfTwo:yf,floorPowerOfTwo:Mf,setQuaternionFromProperEuler:Sf,normalize:ne,denormalize:cn};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,s,r,o,a,l,c){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],b=s[1],M=s[4],_=s[7],D=s[2],C=s[5],P=s[8];return r[0]=o*v+a*b+l*D,r[3]=o*m+a*M+l*C,r[6]=o*p+a*_+l*P,r[1]=c*v+h*b+u*D,r[4]=c*m+h*M+u*C,r[7]=c*p+h*_+u*P,r[2]=d*v+f*b+g*D,r[5]=d*m+f*M+g*C,r[8]=d*p+f*_+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(go.makeScale(t,e)),this}rotate(t){return this.premultiply(go.makeRotation(-t)),this}translate(t,e){return this.premultiply(go.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const go=new Ht;function Bh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bf(){const i=jr("canvas");return i.style.display="block",i}const Wl={};function Cs(i){i in Wl||(Wl[i]=!0,console.warn(i))}function wf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ef(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Tf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const $t={enabled:!0,workingColorSpace:as,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(i.r=Pn(i.r),i.g=Pn(i.g),i.b=Pn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(i.r=Ji(i.r),i.g=Ji(i.g),i.b=Ji(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gn?no:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Xl=[.64,.33,.3,.6,.15,.06],ql=[.2126,.7152,.0722],Yl=[.3127,.329],Kl=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$l=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$t.define({[as]:{primaries:Xl,whitePoint:Yl,transfer:no,toXYZ:Kl,fromXYZ:$l,luminanceCoefficients:ql,workingColorSpaceConfig:{unpackColorSpace:ve},outputColorSpaceConfig:{drawingBufferColorSpace:ve}},[ve]:{primaries:Xl,whitePoint:Yl,transfer:se,toXYZ:Kl,fromXYZ:$l,luminanceCoefficients:ql,outputColorSpaceConfig:{drawingBufferColorSpace:ve}}});let Si;class Af{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Si===void 0&&(Si=jr("canvas")),Si.width=t.width,Si.height=t.height;const n=Si.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Si}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=jr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pn(e[n]/255)*255):e[n]=Pn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Cf=0;class zh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=gn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_o(s[o].image)):r.push(_o(s[o]))}else r=_o(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function _o(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Af.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rf=0;class Pe extends ls{constructor(t=Pe.DEFAULT_IMAGE,e=Pe.DEFAULT_MAPPING,n=Qe,s=Qe,r=pn,o=ui,a=hn,l=Dn,c=Pe.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=gn(),this.name="",this.source=new zh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case In:t.x=t.x-Math.floor(t.x);break;case Qe:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case In:t.y=t.y-Math.floor(t.y);break;case Qe:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=Ah;Pe.DEFAULT_ANISOTROPY=1;class re{constructor(t=0,e=0,n=0,s=1){re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,_=(f+1)/2,D=(p+1)/2,C=(h+d)/4,P=(u+v)/4,I=(g+m)/4;return M>_&&M>D?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=C/n,r=P/n):_>D?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=C/s,r=I/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=P/r,s=I/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pf extends ls{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Pe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new zh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi extends Pf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Vh extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lf extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*v,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const D=Math.sqrt(M),C=Math.atan2(D,p*b);m=Math.sin(m*C)/D,a=Math.sin(a*C)/D}const _=a*b;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-a){const D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vo.copy(this).projectOnVector(t),this.sub(vo)}reflect(t){return this.sub(vo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vo=new L,Zl=new cs;class vi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(t.matrixWorld),this.union(rr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ps),or.subVectors(this.max,ps),bi.subVectors(t.a,ps),wi.subVectors(t.b,ps),Ei.subVectors(t.c,ps),On.subVectors(wi,bi),Fn.subVectors(Ei,wi),jn.subVectors(bi,Ei);let e=[0,-On.z,On.y,0,-Fn.z,Fn.y,0,-jn.z,jn.y,On.z,0,-On.x,Fn.z,0,-Fn.x,jn.z,0,-jn.x,-On.y,On.x,0,-Fn.y,Fn.x,0,-jn.y,jn.x,0];return!xo(e,bi,wi,Ei,or)||(e=[1,0,0,0,1,0,0,0,1],!xo(e,bi,wi,Ei,or))?!1:(ar.crossVectors(On,Fn),e=[ar.x,ar.y,ar.z],xo(e,bi,wi,Ei,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mn=[new L,new L,new L,new L,new L,new L,new L,new L],rn=new L,rr=new vi,bi=new L,wi=new L,Ei=new L,On=new L,Fn=new L,jn=new L,ps=new L,or=new L,ar=new L,Jn=new L;function xo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Jn.fromArray(i,r);const a=s.x*Math.abs(Jn.x)+s.y*Math.abs(Jn.y)+s.z*Math.abs(Jn.z),l=t.dot(Jn),c=e.dot(Jn),h=n.dot(Jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const If=new vi,ms=new L,yo=new L;class $s{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):If.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);const e=ms.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(yo)),this.expandByPoint(ms.copy(t.center).sub(yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new L,Mo=new L,lr=new L,kn=new L,So=new L,cr=new L,bo=new L;class Df{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mo.copy(t).add(e).multiplyScalar(.5),lr.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(Mo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(lr),a=kn.dot(this.direction),l=-kn.dot(lr),c=kn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mo).addScaledVector(lr,d),f}intersectSphere(t,e){Sn.subVectors(t.center,this.origin);const n=Sn.dot(this.direction),s=Sn.dot(Sn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,n,s,r){So.subVectors(e,t),cr.subVectors(n,t),bo.crossVectors(So,cr);let o=this.direction.dot(bo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,t);const l=a*this.direction.dot(cr.crossVectors(kn,cr));if(l<0)return null;const c=a*this.direction.dot(So.cross(kn));if(c<0||l+c>o)return null;const h=-a*kn.dot(bo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,v,m){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,v,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ti.setFromMatrixColumn(t,0).length(),r=1/Ti.setFromMatrixColumn(t,1).length(),o=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uf,t,Nf)}lookAt(t,e,n){const s=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),Bn.crossVectors(n,ze),Bn.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),Bn.crossVectors(n,ze)),Bn.normalize(),hr.crossVectors(ze,Bn),s[0]=Bn.x,s[4]=hr.x,s[8]=ze.x,s[1]=Bn.y,s[5]=hr.y,s[9]=ze.y,s[2]=Bn.z,s[6]=hr.z,s[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],b=n[3],M=n[7],_=n[11],D=n[15],C=s[0],P=s[4],I=s[8],w=s[12],y=s[1],R=s[5],B=s[9],k=s[13],X=s[2],$=s[6],W=s[10],j=s[14],G=s[3],ht=s[7],mt=s[11],Mt=s[15];return r[0]=o*C+a*y+l*X+c*G,r[4]=o*P+a*R+l*$+c*ht,r[8]=o*I+a*B+l*W+c*mt,r[12]=o*w+a*k+l*j+c*Mt,r[1]=h*C+u*y+d*X+f*G,r[5]=h*P+u*R+d*$+f*ht,r[9]=h*I+u*B+d*W+f*mt,r[13]=h*w+u*k+d*j+f*Mt,r[2]=g*C+v*y+m*X+p*G,r[6]=g*P+v*R+m*$+p*ht,r[10]=g*I+v*B+m*W+p*mt,r[14]=g*w+v*k+m*j+p*Mt,r[3]=b*C+M*y+_*X+D*G,r[7]=b*P+M*R+_*$+D*ht,r[11]=b*I+M*B+_*W+D*mt,r[15]=b*w+M*k+_*j+D*Mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+v*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],b=u*m*c-v*d*c+v*l*f-a*m*f-u*l*p+a*d*p,M=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,_=h*v*c-g*u*c+g*a*f-o*v*f-h*a*p+o*u*p,D=g*u*l-h*v*l-g*a*d+o*v*d+h*a*m-o*u*m,C=e*b+n*M+s*_+r*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/C;return t[0]=b*P,t[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*P,t[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*P,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*P,t[4]=M*P,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*P,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*P,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*P,t[8]=_*P,t[9]=(g*u*r-h*v*r-g*n*f+e*v*f+h*n*p-e*u*p)*P,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*p+e*a*p)*P,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*P,t[12]=D*P,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*P,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*m-e*a*m)*P,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,b=l*c,M=l*h,_=l*u,D=n.x,C=n.y,P=n.z;return s[0]=(1-(v+p))*D,s[1]=(f+_)*D,s[2]=(g-M)*D,s[3]=0,s[4]=(f-_)*C,s[5]=(1-(d+p))*C,s[6]=(m+b)*C,s[7]=0,s[8]=(g+M)*P,s[9]=(m-b)*P,s[10]=(1-(d+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ti.set(s[0],s[1],s[2]).length();const o=Ti.set(s[4],s[5],s[6]).length(),a=Ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],on.copy(this);const c=1/r,h=1/o,u=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Rn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===Rn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Zr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Rn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h;let g,v;if(a===Rn)g=(o+r)*u,v=-2*u;else if(a===Zr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ti=new L,on=new oe,Uf=new L(0,0,0),Nf=new L(1,1,1),Bn=new L,hr=new L,ze=new L,jl=new oe,Jl=new cs;class _n{constructor(t=0,e=0,n=0,s=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class Hh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Of=0;const Ql=new L,Ai=new cs,bn=new oe,ur=new L,gs=new L,Ff=new L,kf=new cs,tc=new L(1,0,0),ec=new L(0,1,0),nc=new L(0,0,1),ic={type:"added"},Bf={type:"removed"},Ci={type:"childadded",child:null},wo={type:"childremoved",child:null};class xe extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new L,e=new _n,n=new cs,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Ht}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis(tc,t)}rotateY(t){return this.rotateOnAxis(ec,t)}rotateZ(t){return this.rotateOnAxis(nc,t)}translateOnAxis(t,e){return Ql.copy(t).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tc,t)}translateY(t){return this.translateOnAxis(ec,t)}translateZ(t){return this.translateOnAxis(nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ur.copy(t):ur.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(gs,ur,this.up):bn.lookAt(ur,gs,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),Ai.setFromRotationMatrix(bn),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ic),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bf),wo.child=t,this.dispatchEvent(wo),wo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ic),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}xe.DEFAULT_UP=new L(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new L,wn=new L,Eo=new L,En=new L,Ri=new L,Pi=new L,sc=new L,To=new L,Ao=new L,Co=new L,Ro=new re,Po=new re,Lo=new re;class Je{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),wn.subVectors(n,e),Eo.subVectors(t,e);const o=an.dot(an),a=an.dot(wn),l=an.dot(Eo),c=wn.dot(wn),h=wn.dot(Eo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,En.x),l.addScaledVector(o,En.y),l.addScaledVector(a,En.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ro.setScalar(0),Po.setScalar(0),Lo.setScalar(0),Ro.fromBufferAttribute(t,e),Po.fromBufferAttribute(t,n),Lo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ro,r.x),o.addScaledVector(Po,r.y),o.addScaledVector(Lo,r.z),o}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),wn.subVectors(t,e),an.cross(wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),an.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Je.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Je.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Je.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Je.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Je.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ri.subVectors(s,n),Pi.subVectors(r,n),To.subVectors(t,n);const l=Ri.dot(To),c=Pi.dot(To);if(l<=0&&c<=0)return e.copy(n);Ao.subVectors(t,s);const h=Ri.dot(Ao),u=Pi.dot(Ao);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ri,o);Co.subVectors(t,r);const f=Ri.dot(Co),g=Pi.dot(Co);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Pi,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return sc.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(sc,a);const p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Ri,o).addScaledVector(Pi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},dr={h:0,s:0,l:0};function Io(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=sl(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Io(o,r,t+1/3),this.g=Io(o,r,t),this.b=Io(o,r,t-1/3)}return $t.toWorkingColorSpace(this,s),this}setStyle(t,e=ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){const n=Gh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return $t.fromWorkingColorSpace(Ce.copy(this),t),Math.round(Ee(Ce.r*255,0,255))*65536+Math.round(Ee(Ce.g*255,0,255))*256+Math.round(Ee(Ce.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(Ce.copy(this),e);const n=Ce.r,s=Ce.g,r=Ce.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=ve){$t.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,n=Ce.g,s=Ce.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(dr);const n=Ns(zn.h,dr.h,e),s=Ns(zn.s,dr.s,e),r=Ns(zn.l,dr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new Ut;Ut.NAMES=Gh;let zf=0;class hs extends ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=gn(),this.name="",this.blending=Zi,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=sa,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ia&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Wn extends hs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new L,fr=new ct;class tn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Va,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fr.fromBufferAttribute(this,e),fr.applyMatrix3(t),this.setXY(e,fr.x,fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Va&&(t.usage=this.usage),t}}class Wh extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Xh extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ge extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Vf=0;const Ye=new oe,Do=new xe,Li=new L,Ve=new vi,_s=new vi,Se=new L;class Xe extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bh(t)?Xh:Wh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return Do.lookAt(t),Do.updateMatrix(),this.applyMatrix4(Do.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ve.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(Se.addVectors(Ve.min,_s.min),Ve.expandByPoint(Se),Se.addVectors(Ve.max,_s.max),Ve.expandByPoint(Se)):(Ve.expandByPoint(_s.min),Ve.expandByPoint(_s.max))}Ve.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Se.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Se));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Se.fromBufferAttribute(a,c),l&&(Li.fromBufferAttribute(t,c),Se.add(Li)),s=Math.max(s,n.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new L,l[I]=new L;const c=new L,h=new L,u=new L,d=new ct,f=new ct,g=new ct,v=new L,m=new L;function p(I,w,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[I].add(v),a[w].add(v),a[y].add(v),l[I].add(m),l[w].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,w=b.length;I<w;++I){const y=b[I],R=y.start,B=y.count;for(let k=R,X=R+B;k<X;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const M=new L,_=new L,D=new L,C=new L;function P(I){D.fromBufferAttribute(s,I),C.copy(D);const w=a[I];M.copy(w),M.sub(D.multiplyScalar(D.dot(w))).normalize(),_.crossVectors(C,w);const R=_.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,R)}for(let I=0,w=b.length;I<w;++I){const y=b[I],R=y.start,B=y.count;for(let k=R,X=R+B;k<X;k+=3)P(t.getX(k+0)),P(t.getX(k+1)),P(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new tn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Xe,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rc=new oe,Qn=new Df,pr=new $s,oc=new L,mr=new L,gr=new L,_r=new L,Uo=new L,vr=new L,ac=new L,xr=new L;class H extends xe{constructor(t=new Xe,e=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Uo.fromBufferAttribute(u,t),o?vr.addScaledVector(Uo,h):vr.addScaledVector(Uo.sub(e),h))}e.add(vr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(r),Qn.copy(t.ray).recast(t.near),!(pr.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(pr,oc)===null||Qn.origin.distanceToSquared(oc)>(t.far-t.near)**2))&&(rc.copy(r).invert(),Qn.copy(t.ray).applyMatrix4(rc),!(n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,D=M;_<D;_+=3){const C=a.getX(_),P=a.getX(_+1),I=a.getX(_+2);s=yr(this,p,t,n,c,h,u,C,P,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const b=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=yr(this,o,t,n,c,h,u,b,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,D=M;_<D;_+=3){const C=_,P=_+1,I=_+2;s=yr(this,p,t,n,c,h,u,C,P,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const b=m,M=m+1,_=m+2;s=yr(this,o,t,n,c,h,u,b,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Hf(i,t,e,n,s,r,o,a){let l;if(t.side===Ue?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Yn,a),l===null)return null;xr.copy(a),xr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(xr);return c<e.near||c>e.far?null:{distance:c,point:xr.clone(),object:i}}function yr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,mr),i.getVertexPosition(l,gr),i.getVertexPosition(c,_r);const h=Hf(i,t,e,n,mr,gr,_r,ac);if(h){const u=new L;Je.getBarycoord(ac,mr,gr,_r,u),s&&(h.uv=Je.getInterpolatedAttribute(s,a,l,c,u,new ct)),r&&(h.uv1=Je.getInterpolatedAttribute(r,a,l,c,u,new ct)),o&&(h.normal=Je.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new L,materialIndex:0};Je.getNormal(mr,gr,_r,d.normal),h.face=d,h.barycoord=u}return h}class ke extends Xe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function g(v,m,p,b,M,_,D,C,P,I,w){const y=_/P,R=D/I,B=_/2,k=D/2,X=C/2,$=P+1,W=I+1;let j=0,G=0;const ht=new L;for(let mt=0;mt<W;mt++){const Mt=mt*R-k;for(let Ft=0;Ft<$;Ft++){const Zt=Ft*y-B;ht[v]=Zt*b,ht[m]=Mt*M,ht[p]=X,c.push(ht.x,ht.y,ht.z),ht[v]=0,ht[m]=0,ht[p]=C>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(Ft/P),u.push(1-mt/I),j+=1}}for(let mt=0;mt<I;mt++)for(let Mt=0;Mt<P;Mt++){const Ft=d+Mt+$*mt,Zt=d+Mt+$*(mt+1),K=d+(Mt+1)+$*(mt+1),ot=d+(Mt+1)+$*mt;l.push(Ft,Zt,ot),l.push(Zt,K,ot),G+=6}a.addGroup(f,G,w),f+=G,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function De(i){const t={};for(let e=0;e<i.length;e++){const n=rs(i[e]);for(const s in n)t[s]=n[s]}return t}function Gf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const Wf={clone:rs,merge:De};var Xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kn extends hs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xf,this.fragmentShader=qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=Gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Yh extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Rn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new L,lc=new ct,cc=new ct;class Fe extends Yh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z)}getViewSize(t,e){return this.getViewBounds(t,lc,cc),e.subVectors(cc,lc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Us*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ii=-90,Di=1;class Yf extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fe(Ii,Di,t,e);s.layers=this.layers,this.add(s);const r=new Fe(Ii,Di,t,e);r.layers=this.layers,this.add(r);const o=new Fe(Ii,Di,t,e);o.layers=this.layers,this.add(o);const a=new Fe(Ii,Di,t,e);a.layers=this.layers,this.add(a);const l=new Fe(Ii,Di,t,e);l.layers=this.layers,this.add(l);const c=new Fe(Ii,Di,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Kh extends Pe{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:es,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Kf extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ke(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:Xn});r.uniforms.tEquirect.value=e;const o=new H(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=pn),new Yf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const No=new L,$f=new L,Zf=new Ht;class Hn{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=No.subVectors(n,e).cross($f.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(No),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Zf.getNormalMatrix(t),s=this.coplanarPoint(No).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ti=new $s,Mr=new L;class rl{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],b=s[13],M=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+o,d+h,m+g,_+b).normalize(),n[3].setComponents(l-o,d-h,m-g,_-b).normalize(),n[4].setComponents(l-a,d-u,m-v,_-M).normalize(),e===Rn)n[5].setComponents(l+a,d+u,m+v,_+M).normalize();else if(e===Zr)n[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(t){return ti.center.set(0,0,0),ti.radius=.7071067811865476,ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Mr.x=s.normal.x>0?t.max.x:t.min.x,Mr.y=s.normal.y>0?t.max.y:t.min.y,Mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function $h(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jf(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Zs extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const b=p*d-o;for(let M=0;M<c;M++){const _=M*u-r;g.push(_,-b,0),v.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){const M=b+c*p,_=b+c*(p+1),D=b+1+c*(p+1),C=b+1+c*p;f.push(M,_,C),f.push(_,D,C)}this.setIndex(f),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zs(t.width,t.height,t.widthSegments,t.heightSegments)}}var Jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,op=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,up=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,dp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Mp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Sp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,bp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ip=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Wp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$p=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Zp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,am=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ym=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Om=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,km=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,s0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,r0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,o0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,h0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,u0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,d0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,p0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,g0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,v0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,x0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,S0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,T0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,A0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,R0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,P0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wt={alphahash_fragment:Jf,alphahash_pars_fragment:Qf,alphamap_fragment:tp,alphamap_pars_fragment:ep,alphatest_fragment:np,alphatest_pars_fragment:ip,aomap_fragment:sp,aomap_pars_fragment:rp,batching_pars_vertex:op,batching_vertex:ap,begin_vertex:lp,beginnormal_vertex:cp,bsdfs:hp,iridescence_fragment:up,bumpmap_pars_fragment:dp,clipping_planes_fragment:fp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:gp,color_fragment:_p,color_pars_fragment:vp,color_pars_vertex:xp,color_vertex:yp,common:Mp,cube_uv_reflection_fragment:Sp,defaultnormal_vertex:bp,displacementmap_pars_vertex:wp,displacementmap_vertex:Ep,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ap,colorspace_fragment:Cp,colorspace_pars_fragment:Rp,envmap_fragment:Pp,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Ip,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Wp,envmap_vertex:Up,fog_vertex:Np,fog_pars_vertex:Op,fog_fragment:Fp,fog_pars_fragment:kp,gradientmap_pars_fragment:Bp,lightmap_pars_fragment:zp,lights_lambert_fragment:Vp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Gp,lights_toon_fragment:Xp,lights_toon_pars_fragment:qp,lights_phong_fragment:Yp,lights_phong_pars_fragment:Kp,lights_physical_fragment:$p,lights_physical_pars_fragment:Zp,lights_fragment_begin:jp,lights_fragment_maps:Jp,lights_fragment_end:Qp,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:im,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:om,map_particle_pars_fragment:am,metalnessmap_fragment:lm,metalnessmap_pars_fragment:cm,morphinstance_vertex:hm,morphcolor_vertex:um,morphnormal_vertex:dm,morphtarget_pars_vertex:fm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:_m,normal_pars_vertex:vm,normal_vertex:xm,normalmap_pars_fragment:ym,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:bm,iridescence_pars_fragment:wm,opaque_fragment:Em,packing:Tm,premultiplied_alpha_fragment:Am,project_vertex:Cm,dithering_fragment:Rm,dithering_pars_fragment:Pm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Um,shadowmap_vertex:Nm,shadowmask_pars_fragment:Om,skinbase_vertex:Fm,skinning_pars_vertex:km,skinning_vertex:Bm,skinnormal_vertex:zm,specularmap_fragment:Vm,specularmap_pars_fragment:Hm,tonemapping_fragment:Gm,tonemapping_pars_fragment:Wm,transmission_fragment:Xm,transmission_pars_fragment:qm,uv_pars_fragment:Ym,uv_pars_vertex:Km,uv_vertex:$m,worldpos_vertex:Zm,background_vert:jm,background_frag:Jm,backgroundCube_vert:Qm,backgroundCube_frag:t0,cube_vert:e0,cube_frag:n0,depth_vert:i0,depth_frag:s0,distanceRGBA_vert:r0,distanceRGBA_frag:o0,equirect_vert:a0,equirect_frag:l0,linedashed_vert:c0,linedashed_frag:h0,meshbasic_vert:u0,meshbasic_frag:d0,meshlambert_vert:f0,meshlambert_frag:p0,meshmatcap_vert:m0,meshmatcap_frag:g0,meshnormal_vert:_0,meshnormal_frag:v0,meshphong_vert:x0,meshphong_frag:y0,meshphysical_vert:M0,meshphysical_frag:S0,meshtoon_vert:b0,meshtoon_frag:w0,points_vert:E0,points_frag:T0,shadow_vert:A0,shadow_frag:C0,sprite_vert:R0,sprite_frag:P0},ut={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},fn={basic:{uniforms:De([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:De([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:De([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:De([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:De([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:De([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:De([ut.points,ut.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:De([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:De([ut.common,ut.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:De([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:De([ut.sprite,ut.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:De([ut.common,ut.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:De([ut.lights,ut.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};fn.physical={uniforms:De([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const Sr={r:0,b:0,g:0},ei=new _n,L0=new oe;function I0(i,t,e,n,s,r,o){const a=new Ut(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function v(b){let M=!1;const _=g(b);_===null?p(a,l):_&&_.isColor&&(p(_,1),M=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===eo)?(h===void 0&&(h=new H(new ke(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:rs(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ei.copy(M.backgroundRotation),ei.x*=-1,ei.y*=-1,ei.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(ei)),h.material.toneMapped=$t.getTransfer(_.colorSpace)!==se,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new H(new Zs(2,2),new Kn({name:"BackgroundMaterial",uniforms:rs(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=$t.getTransfer(_.colorSpace)!==se,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(Sr,qh(i)),n.buffers.color.setClear(Sr.r,Sr.g,Sr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:v,addToRenderList:m}}function D0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(y,R,B,k,X){let $=!1;const W=u(k,B,R);r!==W&&(r=W,c(r.object)),$=f(y,k,B,X),$&&g(y,k,B,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,_(y,R,B,k),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,R,B){const k=B.wireframe===!0;let X=n[y.id];X===void 0&&(X={},n[y.id]=X);let $=X[R.id];$===void 0&&($={},X[R.id]=$);let W=$[k];return W===void 0&&(W=d(l()),$[k]=W),W}function d(y){const R=[],B=[],k=[];for(let X=0;X<e;X++)R[X]=0,B[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:k,object:y,attributes:{},index:null}}function f(y,R,B,k){const X=r.attributes,$=R.attributes;let W=0;const j=B.getAttributes();for(const G in j)if(j[G].location>=0){const mt=X[G];let Mt=$[G];if(Mt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(Mt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(Mt=y.instanceColor)),mt===void 0||mt.attribute!==Mt||Mt&&mt.data!==Mt.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function g(y,R,B,k){const X={},$=R.attributes;let W=0;const j=B.getAttributes();for(const G in j)if(j[G].location>=0){let mt=$[G];mt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(mt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(mt=y.instanceColor));const Mt={};Mt.attribute=mt,mt&&mt.data&&(Mt.data=mt.data),X[G]=Mt,W++}r.attributes=X,r.attributesNum=W,r.index=k}function v(){const y=r.newAttributes;for(let R=0,B=y.length;R<B;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){const B=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;B[y]=1,k[y]===0&&(i.enableVertexAttribArray(y),k[y]=1),X[y]!==R&&(i.vertexAttribDivisor(y,R),X[y]=R)}function b(){const y=r.newAttributes,R=r.enabledAttributes;for(let B=0,k=R.length;B<k;B++)R[B]!==y[B]&&(i.disableVertexAttribArray(B),R[B]=0)}function M(y,R,B,k,X,$,W){W===!0?i.vertexAttribIPointer(y,R,B,X,$):i.vertexAttribPointer(y,R,B,k,X,$)}function _(y,R,B,k){v();const X=k.attributes,$=B.getAttributes(),W=R.defaultAttributeValues;for(const j in $){const G=$[j];if(G.location>=0){let ht=X[j];if(ht===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor)),ht!==void 0){const mt=ht.normalized,Mt=ht.itemSize,Ft=t.get(ht);if(Ft===void 0)continue;const Zt=Ft.buffer,K=Ft.type,ot=Ft.bytesPerElement,bt=K===i.INT||K===i.UNSIGNED_INT||ht.gpuType===ja;if(ht.isInterleavedBufferAttribute){const at=ht.data,It=at.stride,Ot=ht.offset;if(at.isInstancedInterleavedBuffer){for(let Dt=0;Dt<G.locationSize;Dt++)p(G.location+Dt,at.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Dt=0;Dt<G.locationSize;Dt++)m(G.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let Dt=0;Dt<G.locationSize;Dt++)M(G.location+Dt,Mt/G.locationSize,K,mt,It*ot,(Ot+Mt/G.locationSize*Dt)*ot,bt)}else{if(ht.isInstancedBufferAttribute){for(let at=0;at<G.locationSize;at++)p(G.location+at,ht.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let at=0;at<G.locationSize;at++)m(G.location+at);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let at=0;at<G.locationSize;at++)M(G.location+at,Mt/G.locationSize,K,mt,Mt*ot,Mt/G.locationSize*at*ot,bt)}}else if(W!==void 0){const mt=W[j];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(G.location,mt);break;case 3:i.vertexAttrib3fv(G.location,mt);break;case 4:i.vertexAttrib4fv(G.location,mt);break;default:i.vertexAttrib1fv(G.location,mt)}}}}b()}function D(){I();for(const y in n){const R=n[y];for(const B in R){const k=R[B];for(const X in k)h(k[X].object),delete k[X];delete R[B]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const B in R){const k=R[B];for(const X in k)h(k[X].object),delete k[X];delete R[B]}delete n[y.id]}function P(y){for(const R in n){const B=n[R];if(B[y.id]===void 0)continue;const k=B[y.id];for(const X in k)h(k[X].object),delete k[X];delete B[y.id]}}function I(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function U0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function N0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==hn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const I=P===Ks&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Dn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==mn&&!I)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:D,maxSamples:C}}function O0(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Hn,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const b=r?0:n,M=b*4;let _=p.clippingState||null;l.value=_,_=h(g,d,M,f);for(let D=0;D!==M;++D)_[D]=e[D];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==v;++M,_+=4)o.copy(u[M]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function F0(i){let t=new WeakMap;function e(o,a){return a===da?o.mapping=es:a===fa&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===da||a===fa)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Kf(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Zh extends Yh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Yi=4,hc=[.125,.215,.35,.446,.526,.582],hi=20,Oo=new Zh,uc=new Ut;let Fo=null,ko=0,Bo=0,zo=!1;const li=(1+Math.sqrt(5))/2,Ui=1/li,dc=[new L(-li,Ui,0),new L(li,Ui,0),new L(-Ui,0,li),new L(Ui,0,li),new L(0,li,-Ui),new L(0,li,Ui),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Ha{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Fo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fo,ko,Bo),this._renderer.xr.enabled=zo,t.scissorTest=!1,br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Ks,format:hn,colorSpace:as,depthBuffer:!1},s=fc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k0(r)),this._blurMaterial=B0(r,t,e)}return s}_compileMaterial(t){const e=new H(this._lodPlanes[0],t);this._renderer.compile(e,Oo)}_sceneToCubeUV(t,e,n,s){const a=new Fe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(uc),h.toneMapping=qn,h.autoClear=!1;const f=new Wn({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),g=new H(new ke,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(uc),v=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const M=this._cubeSize;br(s,b*M,p>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===es||t.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new H(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;br(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Oo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dc[(s-r-1)%dc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new H(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):hi;m>hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hi}`);const p=[];let b=0;for(let P=0;P<hi;++P){const I=P/v,w=Math.exp(-I*I/2);p.push(w),P===0?b+=w:P<m&&(b+=2*w)}for(let P=0;P<p.length;P++)p[P]=p[P]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const _=this._sizeLods[s],D=3*_*(s>M-Yi?s-M+Yi:0),C=4*(this._cubeSize-_);br(e,D,C,3*_,2*_),l.setRenderTarget(e),l.render(u,Oo)}}function k0(i){const t=[],e=[],n=[];let s=i;const r=i-Yi+1+hc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Yi?l=hc[o-i+Yi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*f),M=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let C=0;C<f;C++){const P=C%3*2/3-1,I=C>2?0:-1,w=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];b.set(w,v*g*C),M.set(d,m*g*C);const y=[C,C,C,C,C,C];_.set(y,p*g*C)}const D=new Xe;D.setAttribute("position",new tn(b,v)),D.setAttribute("uv",new tn(M,m)),D.setAttribute("faceIndex",new tn(_,p)),t.push(D),s>Yi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function fc(i,t,e){const n=new gi(i,t,e);return n.texture.mapping=eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function br(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function B0(i,t,e){const n=new Float32Array(hi),s=new L(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function pc(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function mc(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function ol(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function z0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===da||l===fa,h=l===es||l===ns;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ha(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ha(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function V0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Cs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function H0(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const b=f.array;v=f.version;for(let M=0,_=b.length;M<_;M+=3){const D=b[M+0],C=b[M+1],P=b[M+2];d.push(D,C,C,P,P,D)}}else if(g!==void 0){const b=g.array;v=g.version;for(let M=0,_=b.length/3-1;M<_;M+=3){const D=M+0,C=M+1,P=M+2;d.push(D,C,C,P,P,D)}}else return;const m=new(Bh(d)?Xh:Wh)(d,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function G0(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*v[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function W0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function X0(i,t,e){const n=new WeakMap,s=new re;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let y=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let D=a.attributes.position.count*_,C=1;D>t.maxTextureSize&&(C=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const P=new Float32Array(D*C*4*u),I=new Vh(P,D,C,u);I.type=mn,I.needsUpdate=!0;const w=_*4;for(let R=0;R<u;R++){const B=p[R],k=b[R],X=M[R],$=D*C*4*R;for(let W=0;W<B.count;W++){const j=W*w;g===!0&&(s.fromBufferAttribute(B,W),P[$+j+0]=s.x,P[$+j+1]=s.y,P[$+j+2]=s.z,P[$+j+3]=0),v===!0&&(s.fromBufferAttribute(k,W),P[$+j+4]=s.x,P[$+j+5]=s.y,P[$+j+6]=s.z,P[$+j+7]=0),m===!0&&(s.fromBufferAttribute(X,W),P[$+j+8]=s.x,P[$+j+9]=s.y,P[$+j+10]=s.z,P[$+j+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new ct(D,C)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function q0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class jh extends Pe{constructor(t,e,n,s,r,o,a,l,c,h=ji){if(h!==ji&&h!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ji&&(n=mi),n===void 0&&h===ss&&(n=is),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:We,this.minFilter=l!==void 0?l:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Jh=new Pe,gc=new jh(1,1),Qh=new Vh,tu=new Lf,eu=new Kh,_c=[],vc=[],xc=new Float32Array(16),yc=new Float32Array(9),Mc=new Float32Array(4);function us(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=_c[s];if(r===void 0&&(r=new Float32Array(s),_c[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function io(i,t){let e=vc[t];e===void 0&&(e=new Int32Array(t),vc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Y0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2fv(this.addr,t),Me(e,t)}}function $0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;i.uniform3fv(this.addr,t),Me(e,t)}}function Z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4fv(this.addr,t),Me(e,t)}}function j0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;Mc.set(n),i.uniformMatrix2fv(this.addr,!1,Mc),Me(e,n)}}function J0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;yc.set(n),i.uniformMatrix3fv(this.addr,!1,yc),Me(e,n)}}function Q0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;xc.set(n),i.uniformMatrix4fv(this.addr,!1,xc),Me(e,n)}}function tg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2iv(this.addr,t),Me(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3iv(this.addr,t),Me(e,t)}}function ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4iv(this.addr,t),Me(e,t)}}function sg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2uiv(this.addr,t),Me(e,t)}}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3uiv(this.addr,t),Me(e,t)}}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4uiv(this.addr,t),Me(e,t)}}function lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gc.compareFunction=kh,r=gc):r=Jh,e.setTexture2D(t||r,s)}function cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tu,s)}function hg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||eu,s)}function ug(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qh,s)}function dg(i){switch(i){case 5126:return Y0;case 35664:return K0;case 35665:return $0;case 35666:return Z0;case 35674:return j0;case 35675:return J0;case 35676:return Q0;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return og;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}function fg(i,t){i.uniform1fv(this.addr,t)}function pg(i,t){const e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function mg(i,t){const e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function gg(i,t){const e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function _g(i,t){const e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vg(i,t){const e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xg(i,t){const e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function yg(i,t){i.uniform1iv(this.addr,t)}function Mg(i,t){i.uniform2iv(this.addr,t)}function Sg(i,t){i.uniform3iv(this.addr,t)}function bg(i,t){i.uniform4iv(this.addr,t)}function wg(i,t){i.uniform1uiv(this.addr,t)}function Eg(i,t){i.uniform2uiv(this.addr,t)}function Tg(i,t){i.uniform3uiv(this.addr,t)}function Ag(i,t){i.uniform4uiv(this.addr,t)}function Cg(i,t,e){const n=this.cache,s=t.length,r=io(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Jh,r[o])}function Rg(i,t,e){const n=this.cache,s=t.length,r=io(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tu,r[o])}function Pg(i,t,e){const n=this.cache,s=t.length,r=io(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||eu,r[o])}function Lg(i,t,e){const n=this.cache,s=t.length,r=io(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qh,r[o])}function Ig(i){switch(i){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return _g;case 35675:return vg;case 35676:return xg;case 5124:case 35670:return yg;case 35667:case 35671:return Mg;case 35668:case 35672:return Sg;case 35669:case 35673:return bg;case 5125:return wg;case 36294:return Eg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}class Dg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dg(e.type)}}class Ug{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ig(e.type)}}class Ng{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Vo=/(\w+)(\])?(\[|\.)?/g;function Sc(i,t){i.seq.push(t),i.map[t.id]=t}function Og(i,t,e){const n=i.name,s=n.length;for(Vo.lastIndex=0;;){const r=Vo.exec(n),o=Vo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sc(e,c===void 0?new Dg(a,i,t):new Ug(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ng(a),Sc(e,u)),e=u}}}class Xr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Og(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function bc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Fg=37297;let kg=0;function Bg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const wc=new Ht;function zg(i){$t._getMatrix(wc,$t.workingColorSpace,i);const t=`mat3( ${wc.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case no:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ec(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Bg(i.getShaderSource(t),o)}else return s}function Vg(i,t){const e=zg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hg(i,t){let e;switch(t){case Gd:e="Linear";break;case Wd:e="Reinhard";break;case Xd:e="Cineon";break;case Th:e="ACESFilmic";break;case Yd:e="AgX";break;case Kd:e="Neutral";break;case qd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wr=new L;function Gg(){$t.getLuminanceCoefficients(wr);const i=wr.x.toFixed(4),t=wr.y.toFixed(4),e=wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function Xg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Rs(i){return i!==""}function Tc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ac(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ga(i){return i.replace(Yg,$g)}const Kg=new Map;function $g(i,t){let e=Wt[t];if(e===void 0){const n=Kg.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ga(e)}const Zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cc(i){return i.replace(Zg,jg)}function jg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Jg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(t="SHADOWMAP_TYPE_VSM"),t}function Qg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function t_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ns:t="ENVMAP_MODE_REFRACTION";break}return t}function e_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Eh:t="ENVMAP_BLENDING_MULTIPLY";break;case Vd:t="ENVMAP_BLENDING_MIX";break;case Hd:t="ENVMAP_BLENDING_ADD";break}return t}function n_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function i_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Jg(e),c=Qg(e),h=t_(e),u=e_(e),d=n_(e),f=Wg(e),g=Xg(r),v=s.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(m=[Rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[Rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==qn?Hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Vg("linearToOutputTexel",e.outputColorSpace),Gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),o=Ga(o),o=Tc(o,e),o=Ac(o,e),a=Ga(a),a=Tc(a,e),a=Ac(a,e),o=Cc(o),a=Cc(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=b+m+o,_=b+p+a,D=bc(s,s.VERTEX_SHADER,M),C=bc(s,s.FRAGMENT_SHADER,_);s.attachShader(v,D),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(R){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(D).trim(),X=s.getShaderInfoLog(C).trim();let $=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,C);else{const j=Ec(s,D,"vertex"),G=Ec(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+j+`
`+G)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||X==="")&&(W=!1);W&&(R.diagnostics={runnable:$,programLog:B,vertexShader:{log:k,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(D),s.deleteShader(C),I=new Xr(s,v),w=qg(s,v)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Fg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=C,this}let s_=0;class r_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new o_(t),e.set(t,n)),n}}class o_{constructor(t){this.id=s_++,this.code=t,this.usedTimes=0}}function a_(i,t,e,n,s,r,o){const a=new Hh,l=new r_,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,R,B,k){const X=B.fog,$=k.geometry,W=w.isMeshStandardMaterial?B.environment:null,j=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),G=j&&j.mapping===eo?j.image.height:null,ht=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const mt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Mt=mt!==void 0?mt.length:0;let Ft=0;$.morphAttributes.position!==void 0&&(Ft=1),$.morphAttributes.normal!==void 0&&(Ft=2),$.morphAttributes.color!==void 0&&(Ft=3);let Zt,K,ot,bt;if(ht){const ee=fn[ht];Zt=ee.vertexShader,K=ee.fragmentShader}else Zt=w.vertexShader,K=w.fragmentShader,l.update(w),ot=l.getVertexShaderID(w),bt=l.getFragmentShaderID(w);const at=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),Ot=k.isInstancedMesh===!0,Dt=k.isBatchedMesh===!0,Xt=!!w.map,J=!!w.matcap,st=!!j,A=!!w.aoMap,Tt=!!w.lightMap,it=!!w.bumpMap,xt=!!w.normalMap,tt=!!w.displacementMap,yt=!!w.emissiveMap,ft=!!w.metalnessMap,T=!!w.roughnessMap,x=w.anisotropy>0,F=w.clearcoat>0,Y=w.dispersion>0,et=w.iridescence>0,Z=w.sheen>0,At=w.transmission>0,dt=x&&!!w.anisotropyMap,St=F&&!!w.clearcoatMap,qt=F&&!!w.clearcoatNormalMap,rt=F&&!!w.clearcoatRoughnessMap,wt=et&&!!w.iridescenceMap,Nt=et&&!!w.iridescenceThicknessMap,kt=Z&&!!w.sheenColorMap,Et=Z&&!!w.sheenRoughnessMap,Yt=!!w.specularMap,Gt=!!w.specularColorMap,ae=!!w.specularIntensityMap,U=At&&!!w.transmissionMap,pt=At&&!!w.thicknessMap,q=!!w.gradientMap,Q=!!w.alphaMap,vt=w.alphaTest>0,gt=!!w.alphaHash,zt=!!w.extensions;let me=qn;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(me=i.toneMapping);const Te={shaderID:ht,shaderType:w.type,shaderName:w.name,vertexShader:Zt,fragmentShader:K,defines:w.defines,customVertexShaderID:ot,customFragmentShaderID:bt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Dt,batchingColor:Dt&&k._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&k.instanceColor!==null,instancingMorph:Ot&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:as,alphaToCoverage:!!w.alphaToCoverage,map:Xt,matcap:J,envMap:st,envMapMode:st&&j.mapping,envMapCubeUVHeight:G,aoMap:A,lightMap:Tt,bumpMap:it,normalMap:xt,displacementMap:d&&tt,emissiveMap:yt,normalMapObjectSpace:xt&&w.normalMapType===Jd,normalMapTangentSpace:xt&&w.normalMapType===Fh,metalnessMap:ft,roughnessMap:T,anisotropy:x,anisotropyMap:dt,clearcoat:F,clearcoatMap:St,clearcoatNormalMap:qt,clearcoatRoughnessMap:rt,dispersion:Y,iridescence:et,iridescenceMap:wt,iridescenceThicknessMap:Nt,sheen:Z,sheenColorMap:kt,sheenRoughnessMap:Et,specularMap:Yt,specularColorMap:Gt,specularIntensityMap:ae,transmission:At,transmissionMap:U,thicknessMap:pt,gradientMap:q,opaque:w.transparent===!1&&w.blending===Zi&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:vt,alphaHash:gt,combine:w.combine,mapUv:Xt&&v(w.map.channel),aoMapUv:A&&v(w.aoMap.channel),lightMapUv:Tt&&v(w.lightMap.channel),bumpMapUv:it&&v(w.bumpMap.channel),normalMapUv:xt&&v(w.normalMap.channel),displacementMapUv:tt&&v(w.displacementMap.channel),emissiveMapUv:yt&&v(w.emissiveMap.channel),metalnessMapUv:ft&&v(w.metalnessMap.channel),roughnessMapUv:T&&v(w.roughnessMap.channel),anisotropyMapUv:dt&&v(w.anisotropyMap.channel),clearcoatMapUv:St&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Et&&v(w.sheenRoughnessMap.channel),specularMapUv:Yt&&v(w.specularMap.channel),specularColorMapUv:Gt&&v(w.specularColorMap.channel),specularIntensityMapUv:ae&&v(w.specularIntensityMap.channel),transmissionMapUv:U&&v(w.transmissionMap.channel),thicknessMapUv:pt&&v(w.thicknessMap.channel),alphaMapUv:Q&&v(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(xt||x),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(Xt||Q),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:It,skinning:k.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Ft,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:Xt&&w.map.isVideoTexture===!0&&$t.getTransfer(w.map.colorSpace)===se,decodeVideoTextureEmissive:yt&&w.emissiveMap.isVideoTexture===!0&&$t.getTransfer(w.emissiveMap.colorSpace)===se,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Cn,flipSided:w.side===Ue,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:zt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&w.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const R in w.defines)y.push(R),y.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(b(y,w),M(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function b(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function M(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const y=g[w.type];let R;if(y){const B=fn[y];R=Wf.clone(B.uniforms)}else R=w.uniforms;return R}function D(w,y){let R;for(let B=0,k=h.length;B<k;B++){const X=h[B];if(X.cacheKey===y){R=X,++R.usedTimes;break}}return R===void 0&&(R=new i_(i,y,w,r),h.push(R)),R}function C(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function P(w){l.remove(w)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:D,releaseProgram:C,releaseShaderCache:P,programs:h,dispose:I}}function l_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function c_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Pc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||c_),n.length>1&&n.sort(d||Pc),s.length>1&&s.sort(d||Pc)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function h_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Lc,i.set(n,[o])):s>=r.length?(o=new Lc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function u_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ut};break;case"SpotLight":e={position:new L,direction:new L,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function d_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let f_=0;function p_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function m_(i){const t=new u_,e=d_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new oe,o=new oe;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,b=0,M=0,_=0,D=0,C=0,P=0;c.sort(p_);for(let w=0,y=c.length;w<y;w++){const R=c[w],B=R.color,k=R.intensity,X=R.distance,$=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=B.r*k,u+=B.g*k,d+=B.b*k;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],k);P++}else if(R.isDirectionalLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const j=R.shadow,G=e.get(R);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=R.shadow.matrix,b++}n.directional[f]=W,f++}else if(R.isSpotLight){const W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(B).multiplyScalar(k),W.distance=X,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[v]=W;const j=R.shadow;if(R.map&&(n.spotLightMap[D]=R.map,D++,j.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[v]=j.matrix,R.castShadow){const G=e.get(R);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=$,_++}v++}else if(R.isRectAreaLight){const W=t.get(R);W.color.copy(B).multiplyScalar(k),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=W,m++}else if(R.isPointLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){const j=R.shadow,G=e.get(R);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=W,g++}else if(R.isHemisphereLight){const W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(k),W.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==M||I.numSpotShadows!==_||I.numSpotMaps!==D||I.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+D-C,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=M,I.numSpotShadows=_,I.numSpotMaps=D,I.numLightProbes=P,n.version=f_++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const M=c[p];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Ic(i){const t=new m_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function g_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ic(i),t.set(s,[a])):r>=o.length?(a=new Ic(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class __ extends hs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class v_ extends hs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const x_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function M_(i,t,e){let n=new rl;const s=new ct,r=new ct,o=new re,a=new __({depthPacking:jd}),l=new v_,c={},h=e.maxTextureSize,u={[Yn]:Ue,[Ue]:Yn,[Cn]:Cn},d=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:x_,fragmentShader:y_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Xe;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new H(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bh;let p=this.type;this.render=function(C,P,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const w=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Xn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const k=p!==Tn&&this.type===Tn,X=p===Tn&&this.type!==Tn;for(let $=0,W=C.length;$<W;$++){const j=C[$],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ht=G.getFrameExtents();if(s.multiply(ht),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,G.mapSize.y=r.y)),G.map===null||k===!0||X===!0){const Mt=this.type!==Tn?{minFilter:We,magFilter:We}:{};G.map!==null&&G.map.dispose(),G.map=new gi(s.x,s.y,Mt),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const mt=G.getViewportCount();for(let Mt=0;Mt<mt;Mt++){const Ft=G.getViewport(Mt);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),B.viewport(o),G.updateMatrices(j,Mt),n=G.getFrustum(),_(P,I,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===Tn&&b(G,I),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,y,R)};function b(C,P){const I=t.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new gi(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,I,d,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,I,f,v,null)}function M(C,P,I,w){let y=null;const R=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)y=R;else if(y=I.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const B=y.uuid,k=P.uuid;let X=c[B];X===void 0&&(X={},c[B]=X);let $=X[k];$===void 0&&($=y.clone(),X[k]=$,P.addEventListener("dispose",D)),y=$}if(y.visible=P.visible,y.wireframe=P.wireframe,w===Tn?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:u[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=i.properties.get(y);B.light=I}return y}function _(C,P,I,w,y){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Tn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const k=t.update(C),X=C.material;if(Array.isArray(X)){const $=k.groups;for(let W=0,j=$.length;W<j;W++){const G=$[W],ht=X[G.materialIndex];if(ht&&ht.visible){const mt=M(C,ht,w,y);C.onBeforeShadow(i,C,P,I,k,mt,G),i.renderBufferDirect(I,null,k,mt,C,G),C.onAfterShadow(i,C,P,I,k,mt,G)}}}else if(X.visible){const $=M(C,X,w,y);C.onBeforeShadow(i,C,P,I,k,$,null),i.renderBufferDirect(I,null,k,$,C,null),C.onAfterShadow(i,C,P,I,k,$,null)}}const B=C.children;for(let k=0,X=B.length;k<X;k++)_(B[k],P,I,w,y)}function D(C){C.target.removeEventListener("dispose",D);for(const I in c){const w=c[I],y=C.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const S_={[ra]:oa,[aa]:ha,[la]:ua,[ts]:ca,[oa]:ra,[ha]:aa,[ua]:la,[ca]:ts};function b_(i,t){function e(){let U=!1;const pt=new re;let q=null;const Q=new re(0,0,0,0);return{setMask:function(vt){q!==vt&&!U&&(i.colorMask(vt,vt,vt,vt),q=vt)},setLocked:function(vt){U=vt},setClear:function(vt,gt,zt,me,Te){Te===!0&&(vt*=me,gt*=me,zt*=me),pt.set(vt,gt,zt,me),Q.equals(pt)===!1&&(i.clearColor(vt,gt,zt,me),Q.copy(pt))},reset:function(){U=!1,q=null,Q.set(-1,0,0,0)}}}function n(){let U=!1,pt=!1,q=null,Q=null,vt=null;return{setReversed:function(gt){if(pt!==gt){const zt=t.get("EXT_clip_control");pt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const me=vt;vt=null,this.setClear(me)}pt=gt},getReversed:function(){return pt},setTest:function(gt){gt?at(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(gt){q!==gt&&!U&&(i.depthMask(gt),q=gt)},setFunc:function(gt){if(pt&&(gt=S_[gt]),Q!==gt){switch(gt){case ra:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case la:i.depthFunc(i.EQUAL);break;case ca:i.depthFunc(i.GEQUAL);break;case ha:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=gt}},setLocked:function(gt){U=gt},setClear:function(gt){vt!==gt&&(pt&&(gt=1-gt),i.clearDepth(gt),vt=gt)},reset:function(){U=!1,q=null,Q=null,vt=null,pt=!1}}}function s(){let U=!1,pt=null,q=null,Q=null,vt=null,gt=null,zt=null,me=null,Te=null;return{setTest:function(ee){U||(ee?at(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(ee){pt!==ee&&!U&&(i.stencilMask(ee),pt=ee)},setFunc:function(ee,en,xn){(q!==ee||Q!==en||vt!==xn)&&(i.stencilFunc(ee,en,xn),q=ee,Q=en,vt=xn)},setOp:function(ee,en,xn){(gt!==ee||zt!==en||me!==xn)&&(i.stencilOp(ee,en,xn),gt=ee,zt=en,me=xn)},setLocked:function(ee){U=ee},setClear:function(ee){Te!==ee&&(i.clearStencil(ee),Te=ee)},reset:function(){U=!1,pt=null,q=null,Q=null,vt=null,gt=null,zt=null,me=null,Te=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,M=null,_=null,D=null,C=null,P=new Ut(0,0,0),I=0,w=!1,y=null,R=null,B=null,k=null,X=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,j=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=j>=2);let ht=null,mt={};const Mt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),Zt=new re().fromArray(Mt),K=new re().fromArray(Ft);function ot(U,pt,q,Q){const vt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(U,gt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<q;zt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(pt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return gt}const bt={};bt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(ts),it(!1),xt(Fl),at(i.CULL_FACE),A(Xn);function at(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function It(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ot(U,pt){return u[U]!==pt?(i.bindFramebuffer(U,pt),u[U]=pt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function Dt(U,pt){let q=f,Q=!1;if(U){q=d.get(pt),q===void 0&&(q=[],d.set(pt,q));const vt=U.textures;if(q.length!==vt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,zt=vt.length;gt<zt;gt++)q[gt]=i.COLOR_ATTACHMENT0+gt;q.length=vt.length,Q=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,Q=!0);Q&&i.drawBuffers(q)}function Xt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const J={[ci]:i.FUNC_ADD,[wd]:i.FUNC_SUBTRACT,[Ed]:i.FUNC_REVERSE_SUBTRACT};J[Td]=i.MIN,J[Ad]=i.MAX;const st={[Cd]:i.ZERO,[Rd]:i.ONE,[Pd]:i.SRC_COLOR,[ia]:i.SRC_ALPHA,[Od]:i.SRC_ALPHA_SATURATE,[Ud]:i.DST_COLOR,[Id]:i.DST_ALPHA,[Ld]:i.ONE_MINUS_SRC_COLOR,[sa]:i.ONE_MINUS_SRC_ALPHA,[Nd]:i.ONE_MINUS_DST_COLOR,[Dd]:i.ONE_MINUS_DST_ALPHA,[Fd]:i.CONSTANT_COLOR,[kd]:i.ONE_MINUS_CONSTANT_COLOR,[Bd]:i.CONSTANT_ALPHA,[zd]:i.ONE_MINUS_CONSTANT_ALPHA};function A(U,pt,q,Q,vt,gt,zt,me,Te,ee){if(U===Xn){v===!0&&(It(i.BLEND),v=!1);return}if(v===!1&&(at(i.BLEND),v=!0),U!==bd){if(U!==m||ee!==w){if((p!==ci||_!==ci)&&(i.blendEquation(i.FUNC_ADD),p=ci,_=ci),ee)switch(U){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFunc(i.ONE,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,M=null,D=null,C=null,P.set(0,0,0),I=0,m=U,w=ee}return}vt=vt||pt,gt=gt||q,zt=zt||Q,(pt!==p||vt!==_)&&(i.blendEquationSeparate(J[pt],J[vt]),p=pt,_=vt),(q!==b||Q!==M||gt!==D||zt!==C)&&(i.blendFuncSeparate(st[q],st[Q],st[gt],st[zt]),b=q,M=Q,D=gt,C=zt),(me.equals(P)===!1||Te!==I)&&(i.blendColor(me.r,me.g,me.b,Te),P.copy(me),I=Te),m=U,w=!1}function Tt(U,pt){U.side===Cn?It(i.CULL_FACE):at(i.CULL_FACE);let q=U.side===Ue;pt&&(q=!q),it(q),U.blending===Zi&&U.transparent===!1?A(Xn):A(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const Q=U.stencilWrite;a.setTest(Q),Q&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),yt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function xt(U){U!==Md?(at(i.CULL_FACE),U!==R&&(U===Fl?i.cullFace(i.BACK):U===Sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),R=U}function tt(U){U!==B&&(W&&i.lineWidth(U),B=U)}function yt(U,pt,q){U?(at(i.POLYGON_OFFSET_FILL),(k!==pt||X!==q)&&(i.polygonOffset(pt,q),k=pt,X=q)):It(i.POLYGON_OFFSET_FILL)}function ft(U){U?at(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function T(U){U===void 0&&(U=i.TEXTURE0+$-1),ht!==U&&(i.activeTexture(U),ht=U)}function x(U,pt,q){q===void 0&&(ht===null?q=i.TEXTURE0+$-1:q=ht);let Q=mt[q];Q===void 0&&(Q={type:void 0,texture:void 0},mt[q]=Q),(Q.type!==U||Q.texture!==pt)&&(ht!==q&&(i.activeTexture(q),ht=q),i.bindTexture(U,pt||bt[U]),Q.type=U,Q.texture=pt)}function F(){const U=mt[ht];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function kt(U){Zt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Zt.copy(U))}function Et(U){K.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function Yt(U,pt){let q=c.get(pt);q===void 0&&(q=new WeakMap,c.set(pt,q));let Q=q.get(U);Q===void 0&&(Q=i.getUniformBlockIndex(pt,U.name),q.set(U,Q))}function Gt(U,pt){const Q=c.get(pt).get(U);l.get(pt)!==Q&&(i.uniformBlockBinding(pt,Q,U.__bindingPointIndex),l.set(pt,Q))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ht=null,mt={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,M=null,_=null,D=null,C=null,P=new Ut(0,0,0),I=0,w=!1,y=null,R=null,B=null,k=null,X=null,Zt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:It,bindFramebuffer:Ot,drawBuffers:Dt,useProgram:Xt,setBlending:A,setMaterial:Tt,setFlipSided:it,setCullFace:xt,setLineWidth:tt,setPolygonOffset:yt,setScissorTest:ft,activeTexture:T,bindTexture:x,unbindTexture:F,compressedTexImage2D:Y,compressedTexImage3D:et,texImage2D:wt,texImage3D:Nt,updateUBOMapping:Yt,uniformBlockBinding:Gt,texStorage2D:qt,texStorage3D:rt,texSubImage2D:Z,texSubImage3D:At,compressedTexSubImage2D:dt,compressedTexSubImage3D:St,scissor:kt,viewport:Et,reset:ae}}function Dc(i,t,e,n){const s=w_(n);switch(e){case Lh:return i*t;case Dh:return i*t;case Uh:return i*t*2;case tl:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case Nh:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case Ih:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case zr:case Vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:case va:return Math.max(i,16)*Math.max(t,8)/4;case ma:case _a:return Math.max(i,8)*Math.max(t,8)/2;case xa:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wr:case Oa:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Oh:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ba:case za:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w_(i){switch(i){case Dn:case Ch:return{byteLength:1,components:1};case Hs:case Rh:case Ks:return{byteLength:2,components:1};case Ja:case Qa:return{byteLength:2,components:4};case mi:case ja:case mn:return{byteLength:4,components:1};case Ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function E_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return f?new OffscreenCanvas(T,x):jr("canvas")}function v(T,x,F){let Y=1;const et=ft(T);if((et.width>F||et.height>F)&&(Y=F/Math.max(et.width,et.height)),Y<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Z=Math.floor(Y*et.width),At=Math.floor(Y*et.height);u===void 0&&(u=g(Z,At));const dt=x?g(Z,At):u;return dt.width=Z,dt.height=At,dt.getContext("2d").drawImage(T,0,0,Z,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Z+"x"+At+")."),dt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,x,F,Y,et=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Z=x;if(x===i.RED&&(F===i.FLOAT&&(Z=i.R32F),F===i.HALF_FLOAT&&(Z=i.R16F),F===i.UNSIGNED_BYTE&&(Z=i.R8)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.R8UI),F===i.UNSIGNED_SHORT&&(Z=i.R16UI),F===i.UNSIGNED_INT&&(Z=i.R32UI),F===i.BYTE&&(Z=i.R8I),F===i.SHORT&&(Z=i.R16I),F===i.INT&&(Z=i.R32I)),x===i.RG&&(F===i.FLOAT&&(Z=i.RG32F),F===i.HALF_FLOAT&&(Z=i.RG16F),F===i.UNSIGNED_BYTE&&(Z=i.RG8)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RG8UI),F===i.UNSIGNED_SHORT&&(Z=i.RG16UI),F===i.UNSIGNED_INT&&(Z=i.RG32UI),F===i.BYTE&&(Z=i.RG8I),F===i.SHORT&&(Z=i.RG16I),F===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),F===i.UNSIGNED_INT&&(Z=i.RGB32UI),F===i.BYTE&&(Z=i.RGB8I),F===i.SHORT&&(Z=i.RGB16I),F===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),F===i.UNSIGNED_INT&&(Z=i.RGBA32UI),F===i.BYTE&&(Z=i.RGBA8I),F===i.SHORT&&(Z=i.RGBA16I),F===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),x===i.RGBA){const At=et?no:$t.getTransfer(Y);F===i.FLOAT&&(Z=i.RGBA32F),F===i.HALF_FLOAT&&(Z=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Z=At===se?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(T,x){let F;return T?x===null||x===mi||x===is?F=i.DEPTH24_STENCIL8:x===mn?F=i.DEPTH32F_STENCIL8:x===Hs&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===mi||x===is?F=i.DEPTH_COMPONENT24:x===mn?F=i.DEPTH_COMPONENT32F:x===Hs&&(F=i.DEPTH_COMPONENT16),F}function D(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==We&&T.minFilter!==pn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function C(T){const x=T.target;x.removeEventListener("dispose",C),I(x),x.isVideoTexture&&h.delete(x)}function P(T){const x=T.target;x.removeEventListener("dispose",P),y(x)}function I(T){const x=n.get(T);if(x.__webglInit===void 0)return;const F=T.source,Y=d.get(F);if(Y){const et=Y[x.__cacheKey];et.usedTimes--,et.usedTimes===0&&w(T),Object.keys(Y).length===0&&d.delete(F)}n.remove(T)}function w(T){const x=n.get(T);i.deleteTexture(x.__webglTexture);const F=T.source,Y=d.get(F);delete Y[x.__cacheKey],o.memory.textures--}function y(T){const x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let et=0;et<x.__webglFramebuffer[Y].length;et++)i.deleteFramebuffer(x.__webglFramebuffer[Y][et]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const F=T.textures;for(let Y=0,et=F.length;Y<et;Y++){const Z=n.get(F[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(F[Y])}n.remove(T)}let R=0;function B(){R=0}function k(){const T=R;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),R+=1,T}function X(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function $(T,x){const F=n.get(T);if(T.isVideoTexture&&tt(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){const Y=T.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(F,T,x);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function W(T,x){const F=n.get(T);if(T.version>0&&F.__version!==T.version){K(F,T,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function j(T,x){const F=n.get(T);if(T.version>0&&F.__version!==T.version){K(F,T,x);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function G(T,x){const F=n.get(T);if(T.version>0&&F.__version!==T.version){ot(F,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}const ht={[In]:i.REPEAT,[Qe]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},mt={[We]:i.NEAREST,[$d]:i.NEAREST_MIPMAP_NEAREST,[sr]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[mo]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},Mt={[Qd]:i.NEVER,[of]:i.ALWAYS,[tf]:i.LESS,[kh]:i.LEQUAL,[ef]:i.EQUAL,[rf]:i.GEQUAL,[nf]:i.GREATER,[sf]:i.NOTEQUAL};function Ft(T,x){if(x.type===mn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===pn||x.magFilter===mo||x.magFilter===sr||x.magFilter===ui||x.minFilter===pn||x.minFilter===mo||x.minFilter===sr||x.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ht[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ht[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ht[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,mt[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,mt[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Mt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===We||x.minFilter!==sr&&x.minFilter!==ui||x.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Zt(T,x){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",C));const Y=x.source;let et=d.get(Y);et===void 0&&(et={},d.set(Y,et));const Z=X(x);if(Z!==T.__cacheKey){et[Z]===void 0&&(et[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),et[Z].usedTimes++;const At=et[T.__cacheKey];At!==void 0&&(et[T.__cacheKey].usedTimes--,At.usedTimes===0&&w(x)),T.__cacheKey=Z,T.__webglTexture=et[Z].texture}return F}function K(T,x,F){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);const et=Zt(T,x),Z=x.source;e.bindTexture(Y,T.__webglTexture,i.TEXTURE0+F);const At=n.get(Z);if(Z.version!==At.__version||et===!0){e.activeTexture(i.TEXTURE0+F);const dt=$t.getPrimaries($t.workingColorSpace),St=x.colorSpace===Gn?null:$t.getPrimaries(x.colorSpace),qt=x.colorSpace===Gn||dt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let rt=v(x.image,!1,s.maxTextureSize);rt=yt(x,rt);const wt=r.convert(x.format,x.colorSpace),Nt=r.convert(x.type);let kt=M(x.internalFormat,wt,Nt,x.colorSpace,x.isVideoTexture);Ft(Y,x);let Et;const Yt=x.mipmaps,Gt=x.isVideoTexture!==!0,ae=At.__version===void 0||et===!0,U=Z.dataReady,pt=D(x,rt);if(x.isDepthTexture)kt=_(x.format===ss,x.type),ae&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,kt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,kt,rt.width,rt.height,0,wt,Nt,null));else if(x.isDataTexture)if(Yt.length>0){Gt&&ae&&e.texStorage2D(i.TEXTURE_2D,pt,kt,Yt[0].width,Yt[0].height);for(let q=0,Q=Yt.length;q<Q;q++)Et=Yt[q],Gt?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Et.width,Et.height,wt,Nt,Et.data):e.texImage2D(i.TEXTURE_2D,q,kt,Et.width,Et.height,0,wt,Nt,Et.data);x.generateMipmaps=!1}else Gt?(ae&&e.texStorage2D(i.TEXTURE_2D,pt,kt,rt.width,rt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,wt,Nt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,kt,rt.width,rt.height,0,wt,Nt,rt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Gt&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,kt,Yt[0].width,Yt[0].height,rt.depth);for(let q=0,Q=Yt.length;q<Q;q++)if(Et=Yt[q],x.format!==hn)if(wt!==null)if(Gt){if(U)if(x.layerUpdates.size>0){const vt=Dc(Et.width,Et.height,x.format,x.type);for(const gt of x.layerUpdates){const zt=Et.data.subarray(gt*vt/Et.data.BYTES_PER_ELEMENT,(gt+1)*vt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,gt,Et.width,Et.height,1,wt,zt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Et.width,Et.height,rt.depth,wt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,kt,Et.width,Et.height,rt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Et.width,Et.height,rt.depth,wt,Nt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,kt,Et.width,Et.height,rt.depth,0,wt,Nt,Et.data)}else{Gt&&ae&&e.texStorage2D(i.TEXTURE_2D,pt,kt,Yt[0].width,Yt[0].height);for(let q=0,Q=Yt.length;q<Q;q++)Et=Yt[q],x.format!==hn?wt!==null?Gt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Et.width,Et.height,wt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,q,kt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Et.width,Et.height,wt,Nt,Et.data):e.texImage2D(i.TEXTURE_2D,q,kt,Et.width,Et.height,0,wt,Nt,Et.data)}else if(x.isDataArrayTexture)if(Gt){if(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,kt,rt.width,rt.height,rt.depth),U)if(x.layerUpdates.size>0){const q=Dc(rt.width,rt.height,x.format,x.type);for(const Q of x.layerUpdates){const vt=rt.data.subarray(Q*q/rt.data.BYTES_PER_ELEMENT,(Q+1)*q/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,wt,Nt,vt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,wt,Nt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,rt.width,rt.height,rt.depth,0,wt,Nt,rt.data);else if(x.isData3DTexture)Gt?(ae&&e.texStorage3D(i.TEXTURE_3D,pt,kt,rt.width,rt.height,rt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,wt,Nt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,kt,rt.width,rt.height,rt.depth,0,wt,Nt,rt.data);else if(x.isFramebufferTexture){if(ae)if(Gt)e.texStorage2D(i.TEXTURE_2D,pt,kt,rt.width,rt.height);else{let q=rt.width,Q=rt.height;for(let vt=0;vt<pt;vt++)e.texImage2D(i.TEXTURE_2D,vt,kt,q,Q,0,wt,Nt,null),q>>=1,Q>>=1}}else if(Yt.length>0){if(Gt&&ae){const q=ft(Yt[0]);e.texStorage2D(i.TEXTURE_2D,pt,kt,q.width,q.height)}for(let q=0,Q=Yt.length;q<Q;q++)Et=Yt[q],Gt?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,wt,Nt,Et):e.texImage2D(i.TEXTURE_2D,q,kt,wt,Nt,Et);x.generateMipmaps=!1}else if(Gt){if(ae){const q=ft(rt);e.texStorage2D(i.TEXTURE_2D,pt,kt,q.width,q.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Nt,rt)}else e.texImage2D(i.TEXTURE_2D,0,kt,wt,Nt,rt);m(x)&&p(Y),At.__version=Z.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ot(T,x,F){if(x.image.length!==6)return;const Y=Zt(T,x),et=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);const Z=n.get(et);if(et.version!==Z.__version||Y===!0){e.activeTexture(i.TEXTURE0+F);const At=$t.getPrimaries($t.workingColorSpace),dt=x.colorSpace===Gn?null:$t.getPrimaries(x.colorSpace),St=x.colorSpace===Gn||At===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const qt=x.isCompressedTexture||x.image[0].isCompressedTexture,rt=x.image[0]&&x.image[0].isDataTexture,wt=[];for(let Q=0;Q<6;Q++)!qt&&!rt?wt[Q]=v(x.image[Q],!0,s.maxCubemapSize):wt[Q]=rt?x.image[Q].image:x.image[Q],wt[Q]=yt(x,wt[Q]);const Nt=wt[0],kt=r.convert(x.format,x.colorSpace),Et=r.convert(x.type),Yt=M(x.internalFormat,kt,Et,x.colorSpace),Gt=x.isVideoTexture!==!0,ae=Z.__version===void 0||Y===!0,U=et.dataReady;let pt=D(x,Nt);Ft(i.TEXTURE_CUBE_MAP,x);let q;if(qt){Gt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Yt,Nt.width,Nt.height);for(let Q=0;Q<6;Q++){q=wt[Q].mipmaps;for(let vt=0;vt<q.length;vt++){const gt=q[vt];x.format!==hn?kt!==null?Gt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,0,0,gt.width,gt.height,kt,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,Yt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,0,0,gt.width,gt.height,kt,Et,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,Yt,gt.width,gt.height,0,kt,Et,gt.data)}}}else{if(q=x.mipmaps,Gt&&ae){q.length>0&&pt++;const Q=ft(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Yt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){Gt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,wt[Q].width,wt[Q].height,kt,Et,wt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Yt,wt[Q].width,wt[Q].height,0,kt,Et,wt[Q].data);for(let vt=0;vt<q.length;vt++){const zt=q[vt].image[Q].image;Gt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,0,0,zt.width,zt.height,kt,Et,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,Yt,zt.width,zt.height,0,kt,Et,zt.data)}}else{Gt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,kt,Et,wt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Yt,kt,Et,wt[Q]);for(let vt=0;vt<q.length;vt++){const gt=q[vt];Gt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,0,0,kt,Et,gt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,Yt,kt,Et,gt.image[Q])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),Z.__version=et.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function bt(T,x,F,Y,et,Z){const At=r.convert(F.format,F.colorSpace),dt=r.convert(F.type),St=M(F.internalFormat,At,dt,F.colorSpace),qt=n.get(x),rt=n.get(F);if(rt.__renderTarget=x,!qt.__hasExternalTextures){const wt=Math.max(1,x.width>>Z),Nt=Math.max(1,x.height>>Z);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,Z,St,wt,Nt,x.depth,0,At,dt,null):e.texImage2D(et,Z,St,wt,Nt,0,At,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),xt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,et,rt.__webglTexture,0,it(x)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,et,rt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(T,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){const Y=x.depthTexture,et=Y&&Y.isDepthTexture?Y.type:null,Z=_(x.stencilBuffer,et),At=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=it(x);xt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,Z,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,T)}else{const Y=x.textures;for(let et=0;et<Y.length;et++){const Z=Y[et],At=r.convert(Z.format,Z.colorSpace),dt=r.convert(Z.type),St=M(Z.internalFormat,At,dt,Z.colorSpace),qt=it(x);F&&xt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,St,x.width,x.height):xt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,St,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,St,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),$(x.depthTexture,0);const et=Y.__webglTexture,Z=it(x);if(x.depthTexture.format===ji)xt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(x.depthTexture.format===ss)xt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ot(T){const x=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const Y=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){const et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",et)};Y.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=Y}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");It(x.__webglFramebuffer,T)}else if(F){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),at(x.__webglDepthbuffer[Y],T,!1);else{const et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),at(x.__webglDepthbuffer,T,!1);else{const Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(T,x,F){const Y=n.get(T);x!==void 0&&bt(Y.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ot(T)}function Xt(T){const x=T.texture,F=n.get(T),Y=n.get(x);T.addEventListener("dispose",P);const et=T.textures,Z=T.isWebGLCubeRenderTarget===!0,At=et.length>1;if(At||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,o.memory.textures++),Z){F.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[dt]=[];for(let St=0;St<x.mipmaps.length;St++)F.__webglFramebuffer[dt][St]=i.createFramebuffer()}else F.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let dt=0;dt<x.mipmaps.length;dt++)F.__webglFramebuffer[dt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(At)for(let dt=0,St=et.length;dt<St;dt++){const qt=n.get(et[dt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&xt(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let dt=0;dt<et.length;dt++){const St=et[dt];F.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[dt]);const qt=r.convert(St.format,St.colorSpace),rt=r.convert(St.type),wt=M(St.internalFormat,qt,rt,St.colorSpace,T.isXRRenderTarget===!0),Nt=it(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,wt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,F.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),at(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,x);for(let dt=0;dt<6;dt++)if(x.mipmaps&&x.mipmaps.length>0)for(let St=0;St<x.mipmaps.length;St++)bt(F.__webglFramebuffer[dt][St],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,St);else bt(F.__webglFramebuffer[dt],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(x)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let dt=0,St=et.length;dt<St;dt++){const qt=et[dt],rt=n.get(qt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Ft(i.TEXTURE_2D,qt),bt(F.__webglFramebuffer,T,qt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(dt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,Y.__webglTexture),Ft(dt,x),x.mipmaps&&x.mipmaps.length>0)for(let St=0;St<x.mipmaps.length;St++)bt(F.__webglFramebuffer[St],T,x,i.COLOR_ATTACHMENT0,dt,St);else bt(F.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,dt,0);m(x)&&p(dt),e.unbindTexture()}T.depthBuffer&&Ot(T)}function J(T){const x=T.textures;for(let F=0,Y=x.length;F<Y;F++){const et=x[F];if(m(et)){const Z=b(T),At=n.get(et).__webglTexture;e.bindTexture(Z,At),p(Z),e.unbindTexture()}}}const st=[],A=[];function Tt(T){if(T.samples>0){if(xt(T)===!1){const x=T.textures,F=T.width,Y=T.height;let et=i.COLOR_BUFFER_BIT;const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(T),dt=x.length>1;if(dt)for(let St=0;St<x.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let St=0;St<x.length;St++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const qt=n.get(x[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,F,Y,0,0,F,Y,et,i.NEAREST),l===!0&&(st.length=0,A.length=0,st.push(i.COLOR_ATTACHMENT0+St),T.depthBuffer&&T.resolveDepthBuffer===!1&&(st.push(Z),A.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let St=0;St<x.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const qt=n.get(x[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function it(T){return Math.min(s.maxSamples,T.samples)}function xt(T){const x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function tt(T){const x=o.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function yt(T,x){const F=T.colorSpace,Y=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==as&&F!==Gn&&($t.getTransfer(F)===se?(Y!==hn||et!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function ft(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=Dt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=xt}function T_(i,t){function e(n,s=Gn){let r;const o=$t.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.BYTE;if(n===Rh)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===Ks)return i.HALF_FLOAT;if(n===Lh)return i.ALPHA;if(n===Ih)return i.RGB;if(n===hn)return i.RGBA;if(n===Dh)return i.LUMINANCE;if(n===Uh)return i.LUMINANCE_ALPHA;if(n===ji)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===tl)return i.RED;if(n===el)return i.RED_INTEGER;if(n===Nh)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===zr||n===Vr||n===Hr||n===Gr)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ma||n===ga||n===_a||n===va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xa||n===ya||n===Ma)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xa||n===ya)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ma)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sa||n===ba||n===wa||n===Ea||n===Ta||n===Aa||n===Ca||n===Ra||n===Pa||n===La||n===Ia||n===Da||n===Ua||n===Na)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ba)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ea)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ta)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Aa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ca)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wr||n===Oa||n===Fa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wr)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oh||n===ka||n===Ba||n===za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class A_ extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ie extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const C_={type:"move"};class Ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const R_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class L_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Pe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Kn({vertexShader:R_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new H(new Zs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I_ extends ls{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new L_,m=e.getContextAttributes();let p=null,b=null;const M=[],_=[],D=new ct;let C=null;const P=new Fe;P.viewport=new re;const I=new Fe;I.viewport=new re;const w=[P,I],y=new A_;let R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ot=M[K];return ot===void 0&&(ot=new Ho,M[K]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(K){let ot=M[K];return ot===void 0&&(ot=new Ho,M[K]=ot),ot.getGripSpace()},this.getHand=function(K){let ot=M[K];return ot===void 0&&(ot=new Ho,M[K]=ot),ot.getHandSpace()};function k(K){const ot=_.indexOf(K.inputSource);if(ot===-1)return;const bt=M[ot];bt!==void 0&&(bt.update(K.inputSource,K.frame,c||o),bt.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",$);for(let K=0;K<M.length;K++){const ot=_[K];ot!==null&&(_[K]=null,M[K].disconnect(ot))}R=null,B=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,b=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",X),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){const ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new gi(f.framebufferWidth,f.framebufferHeight,{format:hn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,bt=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?ss:ji,bt=m.stencil?is:mi);const It={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(It),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new gi(d.textureWidth,d.textureHeight,{format:hn,type:Dn,depthTexture:new jh(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(K){for(let ot=0;ot<K.removed.length;ot++){const bt=K.removed[ot],at=_.indexOf(bt);at>=0&&(_[at]=null,M[at].disconnect(bt))}for(let ot=0;ot<K.added.length;ot++){const bt=K.added[ot];let at=_.indexOf(bt);if(at===-1){for(let Ot=0;Ot<M.length;Ot++)if(Ot>=_.length){_.push(bt),at=Ot;break}else if(_[Ot]===null){_[Ot]=bt,at=Ot;break}if(at===-1)break}const It=M[at];It&&It.connect(bt)}}const W=new L,j=new L;function G(K,ot,bt){W.setFromMatrixPosition(ot.matrixWorld),j.setFromMatrixPosition(bt.matrixWorld);const at=W.distanceTo(j),It=ot.projectionMatrix.elements,Ot=bt.projectionMatrix.elements,Dt=It[14]/(It[10]-1),Xt=It[14]/(It[10]+1),J=(It[9]+1)/It[5],st=(It[9]-1)/It[5],A=(It[8]-1)/It[0],Tt=(Ot[8]+1)/Ot[0],it=Dt*A,xt=Dt*Tt,tt=at/(-A+Tt),yt=tt*-A;if(ot.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(yt),K.translateZ(tt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),It[10]===-1)K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const ft=Dt+tt,T=Xt+tt,x=it-yt,F=xt+(at-yt),Y=J*Xt/T*ft,et=st*Xt/T*ft;K.projectionMatrix.makePerspective(x,F,Y,et,ft,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ht(K,ot){ot===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ot.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ot=K.near,bt=K.far;v.texture!==null&&(v.depthNear>0&&(ot=v.depthNear),v.depthFar>0&&(bt=v.depthFar)),y.near=I.near=P.near=ot,y.far=I.far=P.far=bt,(R!==y.near||B!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,B=y.far),P.layers.mask=K.layers.mask|2,I.layers.mask=K.layers.mask|4,y.layers.mask=P.layers.mask|I.layers.mask;const at=K.parent,It=y.cameras;ht(y,at);for(let Ot=0;Ot<It.length;Ot++)ht(It[Ot],at);It.length===2?G(y,P,I):y.projectionMatrix.copy(P.projectionMatrix),mt(K,y,at)};function mt(K,ot,bt){bt===null?K.matrix.copy(ot.matrixWorld):(K.matrix.copy(bt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ot.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Gs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let Mt=null;function Ft(K,ot){if(h=ot.getViewerPose(c||o),g=ot,h!==null){const bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let at=!1;bt.length!==y.cameras.length&&(y.cameras.length=0,at=!0);for(let Ot=0;Ot<bt.length;Ot++){const Dt=bt[Ot];let Xt=null;if(f!==null)Xt=f.getViewport(Dt);else{const st=u.getViewSubImage(d,Dt);Xt=st.viewport,Ot===0&&(t.setRenderTargetTextures(b,st.colorTexture,d.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(b))}let J=w[Ot];J===void 0&&(J=new Fe,J.layers.enable(Ot),J.viewport=new re,w[Ot]=J),J.matrix.fromArray(Dt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Dt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Ot===0&&(y.matrix.copy(J.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),at===!0&&y.cameras.push(J)}const It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){const Ot=u.getDepthInformation(bt[0]);Ot&&Ot.isValid&&Ot.texture&&v.init(t,Ot,s.renderState)}}for(let bt=0;bt<M.length;bt++){const at=_[bt],It=M[bt];at!==null&&It!==void 0&&It.update(at,ot,c||o)}Mt&&Mt(K,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}const Zt=new $h;Zt.setAnimationLoop(Ft),this.setAnimationLoop=function(K){Mt=K},this.dispose=function(){}}}const ni=new _n,D_=new oe;function U_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,qh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ue&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ue&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),M=b.envMap,_=b.envMapRotation;M&&(m.envMap.value=M,ni.copy(_),ni.x*=-1,ni.y*=-1,ni.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),m.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(ni)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ue&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){const _=M.program;n.uniformBlockBinding(b,_)}function c(b,M){let _=s[b.id];_===void 0&&(g(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",m));const D=M.program;n.updateUBOMapping(b,D);const C=t.render.frame;r[b.id]!==C&&(d(b),r[b.id]=C)}function h(b){const M=u();b.__bindingPointIndex=M;const _=i.createBuffer(),D=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,D,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const M=s[b.id],_=b.uniforms,D=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let C=0,P=_.length;C<P;C++){const I=Array.isArray(_[C])?_[C]:[_[C]];for(let w=0,y=I.length;w<y;w++){const R=I[w];if(f(R,C,w,D)===!0){const B=R.__offset,k=Array.isArray(R.value)?R.value:[R.value];let X=0;for(let $=0;$<k.length;$++){const W=k[$],j=v(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,B+X,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,X),X+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,M,_,D){const C=b.value,P=M+"_"+_;if(D[P]===void 0)return typeof C=="number"||typeof C=="boolean"?D[P]=C:D[P]=C.clone(),!0;{const I=D[P];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return D[P]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function g(b){const M=b.uniforms;let _=0;const D=16;for(let P=0,I=M.length;P<I;P++){const w=Array.isArray(M[P])?M[P]:[M[P]];for(let y=0,R=w.length;y<R;y++){const B=w[y],k=Array.isArray(B.value)?B.value:[B.value];for(let X=0,$=k.length;X<$;X++){const W=k[X],j=v(W),G=_%D,ht=G%j.boundary,mt=G+ht;_+=ht,mt!==0&&D-mt<j.storage&&(_+=D-mt),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=j.storage}}}const C=_%D;return C>0&&(_+=D-C),b.__size=_,b.__cache={},this}function v(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){const M=b.target;M.removeEventListener("dispose",m);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class nu{constructor(t={}){const{canvas:e=bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=qn,this.toneMappingExposure=1;const _=this;let D=!1,C=0,P=0,I=null,w=-1,y=null;const R=new re,B=new re;let k=null;const X=new Ut(0);let $=0,W=e.width,j=e.height,G=1,ht=null,mt=null;const Mt=new re(0,0,W,j),Ft=new re(0,0,W,j);let Zt=!1;const K=new rl;let ot=!1,bt=!1;const at=new oe,It=new oe,Ot=new L,Dt=new re,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function st(){return I===null?G:1}let A=n;function Tt(S,N){return e.getContext(S,N)}try{const S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Za}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),A===null){const N="webgl2";if(A=Tt(N,S),A===null)throw Tt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let it,xt,tt,yt,ft,T,x,F,Y,et,Z,At,dt,St,qt,rt,wt,Nt,kt,Et,Yt,Gt,ae,U;function pt(){it=new V0(A),it.init(),Gt=new T_(A,it),xt=new N0(A,it,t,Gt),tt=new b_(A,it),xt.reverseDepthBuffer&&d&&tt.buffers.depth.setReversed(!0),yt=new W0(A),ft=new l_,T=new E_(A,it,tt,ft,xt,Gt,yt),x=new F0(_),F=new z0(_),Y=new jf(A),ae=new D0(A,Y),et=new H0(A,Y,yt,ae),Z=new q0(A,et,Y,yt),kt=new X0(A,xt,T),rt=new O0(ft),At=new a_(_,x,F,it,xt,ae,rt),dt=new U_(_,ft),St=new h_,qt=new g_(it),Nt=new I0(_,x,F,tt,Z,f,l),wt=new M_(_,Z,xt),U=new N_(A,yt,xt,tt),Et=new U0(A,it,yt),Yt=new G0(A,it,yt),yt.programs=At.programs,_.capabilities=xt,_.extensions=it,_.properties=ft,_.renderLists=St,_.shadowMap=wt,_.state=tt,_.info=yt}pt();const q=new I_(_,A);this.xr=q,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const S=it.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=it.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(S){S!==void 0&&(G=S,this.setSize(W,j,!1))},this.getSize=function(S){return S.set(W,j)},this.setSize=function(S,N,z=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,j=N,e.width=Math.floor(S*G),e.height=Math.floor(N*G),z===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(W*G,j*G).floor()},this.setDrawingBufferSize=function(S,N,z){W=S,j=N,G=z,e.width=Math.floor(S*z),e.height=Math.floor(N*z),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(Mt)},this.setViewport=function(S,N,z,V){S.isVector4?Mt.set(S.x,S.y,S.z,S.w):Mt.set(S,N,z,V),tt.viewport(R.copy(Mt).multiplyScalar(G).round())},this.getScissor=function(S){return S.copy(Ft)},this.setScissor=function(S,N,z,V){S.isVector4?Ft.set(S.x,S.y,S.z,S.w):Ft.set(S,N,z,V),tt.scissor(B.copy(Ft).multiplyScalar(G).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(S){tt.setScissorTest(Zt=S)},this.setOpaqueSort=function(S){ht=S},this.setTransparentSort=function(S){mt=S},this.getClearColor=function(S){return S.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(S=!0,N=!0,z=!0){let V=0;if(S){let O=!1;if(I!==null){const lt=I.texture.format;O=lt===il||lt===nl||lt===el}if(O){const lt=I.texture.type,_t=lt===Dn||lt===mi||lt===Hs||lt===is||lt===Ja||lt===Qa,Ct=Nt.getClearColor(),Rt=Nt.getClearAlpha(),Bt=Ct.r,Vt=Ct.g,Pt=Ct.b;_t?(g[0]=Bt,g[1]=Vt,g[2]=Pt,g[3]=Rt,A.clearBufferuiv(A.COLOR,0,g)):(v[0]=Bt,v[1]=Vt,v[2]=Pt,v[3]=Rt,A.clearBufferiv(A.COLOR,0,v))}else V|=A.COLOR_BUFFER_BIT}N&&(V|=A.DEPTH_BUFFER_BIT),z&&(V|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),St.dispose(),qt.dispose(),ft.dispose(),x.dispose(),F.dispose(),Z.dispose(),ae.dispose(),U.dispose(),At.dispose(),q.dispose(),q.removeEventListener("sessionstart",dl),q.removeEventListener("sessionend",fl),$n.stop()};function Q(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const S=yt.autoReset,N=wt.enabled,z=wt.autoUpdate,V=wt.needsUpdate,O=wt.type;pt(),yt.autoReset=S,wt.enabled=N,wt.autoUpdate=z,wt.needsUpdate=V,wt.type=O}function gt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function zt(S){const N=S.target;N.removeEventListener("dispose",zt),me(N)}function me(S){Te(S),ft.remove(S)}function Te(S){const N=ft.get(S).programs;N!==void 0&&(N.forEach(function(z){At.releaseProgram(z)}),S.isShaderMaterial&&At.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,z,V,O,lt){N===null&&(N=Xt);const _t=O.isMesh&&O.matrixWorld.determinant()<0,Ct=_u(S,N,z,V,O);tt.setMaterial(V,_t);let Rt=z.index,Bt=1;if(V.wireframe===!0){if(Rt=et.getWireframeAttribute(z),Rt===void 0)return;Bt=2}const Vt=z.drawRange,Pt=z.attributes.position;let jt=Vt.start*Bt,le=(Vt.start+Vt.count)*Bt;lt!==null&&(jt=Math.max(jt,lt.start*Bt),le=Math.min(le,(lt.start+lt.count)*Bt)),Rt!==null?(jt=Math.max(jt,0),le=Math.min(le,Rt.count)):Pt!=null&&(jt=Math.max(jt,0),le=Math.min(le,Pt.count));const ce=le-jt;if(ce<0||ce===1/0)return;ae.setup(O,V,Ct,z,Rt);let Ne,Jt=Et;if(Rt!==null&&(Ne=Y.get(Rt),Jt=Yt,Jt.setIndex(Ne)),O.isMesh)V.wireframe===!0?(tt.setLineWidth(V.wireframeLinewidth*st()),Jt.setMode(A.LINES)):Jt.setMode(A.TRIANGLES);else if(O.isLine){let Lt=V.linewidth;Lt===void 0&&(Lt=1),tt.setLineWidth(Lt*st()),O.isLineSegments?Jt.setMode(A.LINES):O.isLineLoop?Jt.setMode(A.LINE_LOOP):Jt.setMode(A.LINE_STRIP)}else O.isPoints?Jt.setMode(A.POINTS):O.isSprite&&Jt.setMode(A.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Jt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Jt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Lt=O._multiDrawStarts,yn=O._multiDrawCounts,Qt=O._multiDrawCount,nn=Rt?Y.get(Rt).bytesPerElement:1,xi=ft.get(V).currentProgram.getUniforms();for(let Be=0;Be<Qt;Be++)xi.setValue(A,"_gl_DrawID",Be),Jt.render(Lt[Be]/nn,yn[Be])}else if(O.isInstancedMesh)Jt.renderInstances(jt,ce,O.count);else if(z.isInstancedBufferGeometry){const Lt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,yn=Math.min(z.instanceCount,Lt);Jt.renderInstances(jt,ce,yn)}else Jt.render(jt,ce)};function ee(S,N,z){S.transparent===!0&&S.side===Cn&&S.forceSinglePass===!1?(S.side=Ue,S.needsUpdate=!0,tr(S,N,z),S.side=Yn,S.needsUpdate=!0,tr(S,N,z),S.side=Cn):tr(S,N,z)}this.compile=function(S,N,z=null){z===null&&(z=S),p=qt.get(z),p.init(N),M.push(p),z.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),S!==z&&S.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const V=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const lt=O.material;if(lt)if(Array.isArray(lt))for(let _t=0;_t<lt.length;_t++){const Ct=lt[_t];ee(Ct,z,O),V.add(Ct)}else ee(lt,z,O),V.add(lt)}),M.pop(),p=null,V},this.compileAsync=function(S,N,z=null){const V=this.compile(S,N,z);return new Promise(O=>{function lt(){if(V.forEach(function(_t){ft.get(_t).currentProgram.isReady()&&V.delete(_t)}),V.size===0){O(S);return}setTimeout(lt,10)}it.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let en=null;function xn(S){en&&en(S)}function dl(){$n.stop()}function fl(){$n.start()}const $n=new $h;$n.setAnimationLoop(xn),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(S){en=S,q.setAnimationLoop(S),S===null?$n.stop():$n.start()},q.addEventListener("sessionstart",dl),q.addEventListener("sessionend",fl),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,N,I),p=qt.get(S,M.length),p.init(N),M.push(p),It.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(It),bt=this.localClippingEnabled,ot=rt.init(this.clippingPlanes,bt),m=St.get(S,b.length),m.init(),b.push(m),q.enabled===!0&&q.isPresenting===!0){const lt=_.xr.getDepthSensingMesh();lt!==null&&ao(lt,N,-1/0,_.sortObjects)}ao(S,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ht,mt),J=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,J&&Nt.addToRenderList(m,S),this.info.render.frame++,ot===!0&&rt.beginShadows();const z=p.state.shadowsArray;wt.render(z,S,N),ot===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,O=m.transmissive;if(p.setupLights(),N.isArrayCamera){const lt=N.cameras;if(O.length>0)for(let _t=0,Ct=lt.length;_t<Ct;_t++){const Rt=lt[_t];ml(V,O,S,Rt)}J&&Nt.render(S);for(let _t=0,Ct=lt.length;_t<Ct;_t++){const Rt=lt[_t];pl(m,S,Rt,Rt.viewport)}}else O.length>0&&ml(V,O,S,N),J&&Nt.render(S),pl(m,S,N);I!==null&&(T.updateMultisampleRenderTarget(I),T.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(_,S,N),ae.resetDefaultState(),w=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],ot===!0&&rt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ao(S,N,z,V){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||K.intersectsSprite(S)){V&&Dt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(It);const _t=Z.update(S),Ct=S.material;Ct.visible&&m.push(S,_t,Ct,z,Dt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||K.intersectsObject(S))){const _t=Z.update(S),Ct=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Dt.copy(S.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Dt.copy(_t.boundingSphere.center)),Dt.applyMatrix4(S.matrixWorld).applyMatrix4(It)),Array.isArray(Ct)){const Rt=_t.groups;for(let Bt=0,Vt=Rt.length;Bt<Vt;Bt++){const Pt=Rt[Bt],jt=Ct[Pt.materialIndex];jt&&jt.visible&&m.push(S,_t,jt,z,Dt.z,Pt)}}else Ct.visible&&m.push(S,_t,Ct,z,Dt.z,null)}}const lt=S.children;for(let _t=0,Ct=lt.length;_t<Ct;_t++)ao(lt[_t],N,z,V)}function pl(S,N,z,V){const O=S.opaque,lt=S.transmissive,_t=S.transparent;p.setupLightsView(z),ot===!0&&rt.setGlobalState(_.clippingPlanes,z),V&&tt.viewport(R.copy(V)),O.length>0&&Qs(O,N,z),lt.length>0&&Qs(lt,N,z),_t.length>0&&Qs(_t,N,z),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function ml(S,N,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new gi(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Ks:Dn,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const lt=p.state.transmissionRenderTarget[V.id],_t=V.viewport||R;lt.setSize(_t.z,_t.w);const Ct=_.getRenderTarget();_.setRenderTarget(lt),_.getClearColor(X),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),J&&Nt.render(z);const Rt=_.toneMapping;_.toneMapping=qn;const Bt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),ot===!0&&rt.setGlobalState(_.clippingPlanes,V),Qs(S,z,V),T.updateMultisampleRenderTarget(lt),T.updateRenderTargetMipmap(lt),it.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Pt=0,jt=N.length;Pt<jt;Pt++){const le=N[Pt],ce=le.object,Ne=le.geometry,Jt=le.material,Lt=le.group;if(Jt.side===Cn&&ce.layers.test(V.layers)){const yn=Jt.side;Jt.side=Ue,Jt.needsUpdate=!0,gl(ce,z,V,Ne,Jt,Lt),Jt.side=yn,Jt.needsUpdate=!0,Vt=!0}}Vt===!0&&(T.updateMultisampleRenderTarget(lt),T.updateRenderTargetMipmap(lt))}_.setRenderTarget(Ct),_.setClearColor(X,$),Bt!==void 0&&(V.viewport=Bt),_.toneMapping=Rt}function Qs(S,N,z){const V=N.isScene===!0?N.overrideMaterial:null;for(let O=0,lt=S.length;O<lt;O++){const _t=S[O],Ct=_t.object,Rt=_t.geometry,Bt=V===null?_t.material:V,Vt=_t.group;Ct.layers.test(z.layers)&&gl(Ct,N,z,Rt,Bt,Vt)}}function gl(S,N,z,V,O,lt){S.onBeforeRender(_,N,z,V,O,lt),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(_,N,z,V,S,lt),O.transparent===!0&&O.side===Cn&&O.forceSinglePass===!1?(O.side=Ue,O.needsUpdate=!0,_.renderBufferDirect(z,N,V,O,S,lt),O.side=Yn,O.needsUpdate=!0,_.renderBufferDirect(z,N,V,O,S,lt),O.side=Cn):_.renderBufferDirect(z,N,V,O,S,lt),S.onAfterRender(_,N,z,V,O,lt)}function tr(S,N,z){N.isScene!==!0&&(N=Xt);const V=ft.get(S),O=p.state.lights,lt=p.state.shadowsArray,_t=O.state.version,Ct=At.getParameters(S,O.state,lt,N,z),Rt=At.getProgramCacheKey(Ct);let Bt=V.programs;V.environment=S.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(S.isMeshStandardMaterial?F:x).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Bt===void 0&&(S.addEventListener("dispose",zt),Bt=new Map,V.programs=Bt);let Vt=Bt.get(Rt);if(Vt!==void 0){if(V.currentProgram===Vt&&V.lightsStateVersion===_t)return vl(S,Ct),Vt}else Ct.uniforms=At.getUniforms(S),S.onBeforeCompile(Ct,_),Vt=At.acquireProgram(Ct,Rt),Bt.set(Rt,Vt),V.uniforms=Ct.uniforms;const Pt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pt.clippingPlanes=rt.uniform),vl(S,Ct),V.needsLights=xu(S),V.lightsStateVersion=_t,V.needsLights&&(Pt.ambientLightColor.value=O.state.ambient,Pt.lightProbe.value=O.state.probe,Pt.directionalLights.value=O.state.directional,Pt.directionalLightShadows.value=O.state.directionalShadow,Pt.spotLights.value=O.state.spot,Pt.spotLightShadows.value=O.state.spotShadow,Pt.rectAreaLights.value=O.state.rectArea,Pt.ltc_1.value=O.state.rectAreaLTC1,Pt.ltc_2.value=O.state.rectAreaLTC2,Pt.pointLights.value=O.state.point,Pt.pointLightShadows.value=O.state.pointShadow,Pt.hemisphereLights.value=O.state.hemi,Pt.directionalShadowMap.value=O.state.directionalShadowMap,Pt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Pt.spotShadowMap.value=O.state.spotShadowMap,Pt.spotLightMatrix.value=O.state.spotLightMatrix,Pt.spotLightMap.value=O.state.spotLightMap,Pt.pointShadowMap.value=O.state.pointShadowMap,Pt.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=Vt,V.uniformsList=null,Vt}function _l(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=Xr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function vl(S,N){const z=ft.get(S);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function _u(S,N,z,V,O){N.isScene!==!0&&(N=Xt),T.resetTextureUnits();const lt=N.fog,_t=V.isMeshStandardMaterial?N.environment:null,Ct=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:as,Rt=(V.isMeshStandardMaterial?F:x).get(V.envMap||_t),Bt=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Vt=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pt=!!z.morphAttributes.position,jt=!!z.morphAttributes.normal,le=!!z.morphAttributes.color;let ce=qn;V.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ce=_.toneMapping);const Ne=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Jt=Ne!==void 0?Ne.length:0,Lt=ft.get(V),yn=p.state.lights;if(ot===!0&&(bt===!0||S!==y)){const qe=S===y&&V.id===w;rt.setState(V,S,qe)}let Qt=!1;V.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==yn.state.version||Lt.outputColorSpace!==Ct||O.isBatchedMesh&&Lt.batching===!1||!O.isBatchedMesh&&Lt.batching===!0||O.isBatchedMesh&&Lt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Lt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Lt.instancing===!1||!O.isInstancedMesh&&Lt.instancing===!0||O.isSkinnedMesh&&Lt.skinning===!1||!O.isSkinnedMesh&&Lt.skinning===!0||O.isInstancedMesh&&Lt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Lt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Lt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Lt.instancingMorph===!1&&O.morphTexture!==null||Lt.envMap!==Rt||V.fog===!0&&Lt.fog!==lt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==rt.numPlanes||Lt.numIntersection!==rt.numIntersection)||Lt.vertexAlphas!==Bt||Lt.vertexTangents!==Vt||Lt.morphTargets!==Pt||Lt.morphNormals!==jt||Lt.morphColors!==le||Lt.toneMapping!==ce||Lt.morphTargetsCount!==Jt)&&(Qt=!0):(Qt=!0,Lt.__version=V.version);let nn=Lt.currentProgram;Qt===!0&&(nn=tr(V,N,O));let xi=!1,Be=!1,ds=!1;const he=nn.getUniforms(),un=Lt.uniforms;if(tt.useProgram(nn.program)&&(xi=!0,Be=!0,ds=!0),V.id!==w&&(w=V.id,Be=!0),xi||y!==S){tt.buffers.depth.getReversed()?(at.copy(S.projectionMatrix),Ef(at),Tf(at),he.setValue(A,"projectionMatrix",at)):he.setValue(A,"projectionMatrix",S.projectionMatrix),he.setValue(A,"viewMatrix",S.matrixWorldInverse);const Un=he.map.cameraPosition;Un!==void 0&&Un.setValue(A,Ot.setFromMatrixPosition(S.matrixWorld)),xt.logarithmicDepthBuffer&&he.setValue(A,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&he.setValue(A,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,Be=!0,ds=!0)}if(O.isSkinnedMesh){he.setOptional(A,O,"bindMatrix"),he.setOptional(A,O,"bindMatrixInverse");const qe=O.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),he.setValue(A,"boneTexture",qe.boneTexture,T))}O.isBatchedMesh&&(he.setOptional(A,O,"batchingTexture"),he.setValue(A,"batchingTexture",O._matricesTexture,T),he.setOptional(A,O,"batchingIdTexture"),he.setValue(A,"batchingIdTexture",O._indirectTexture,T),he.setOptional(A,O,"batchingColorTexture"),O._colorsTexture!==null&&he.setValue(A,"batchingColorTexture",O._colorsTexture,T));const fs=z.morphAttributes;if((fs.position!==void 0||fs.normal!==void 0||fs.color!==void 0)&&kt.update(O,z,nn),(Be||Lt.receiveShadow!==O.receiveShadow)&&(Lt.receiveShadow=O.receiveShadow,he.setValue(A,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(un.envMap.value=Rt,un.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(un.envMapIntensity.value=N.environmentIntensity),Be&&(he.setValue(A,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&vu(un,ds),lt&&V.fog===!0&&dt.refreshFogUniforms(un,lt),dt.refreshMaterialUniforms(un,V,G,j,p.state.transmissionRenderTarget[S.id]),Xr.upload(A,_l(Lt),un,T)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Xr.upload(A,_l(Lt),un,T),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&he.setValue(A,"center",O.center),he.setValue(A,"modelViewMatrix",O.modelViewMatrix),he.setValue(A,"normalMatrix",O.normalMatrix),he.setValue(A,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const qe=V.uniformsGroups;for(let Un=0,Nn=qe.length;Un<Nn;Un++){const xl=qe[Un];U.update(xl,nn),U.bind(xl,nn)}}return nn}function vu(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function xu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,N,z){ft.get(S.texture).__webglTexture=N,ft.get(S.depthTexture).__webglTexture=z;const V=ft.get(S);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=z===void 0,V.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){const z=ft.get(S);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,z=0){I=S,C=N,P=z;let V=!0,O=null,lt=!1,_t=!1;if(S){const Rt=ft.get(S);if(Rt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(A.FRAMEBUFFER,null),V=!1;else if(Rt.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(Rt.__hasExternalTextures)T.rebindTextures(S,ft.get(S.texture).__webglTexture,ft.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Pt=S.depthTexture;if(Rt.__boundDepthTexture!==Pt){if(Pt!==null&&ft.has(Pt)&&(S.width!==Pt.image.width||S.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}const Bt=S.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(_t=!0);const Vt=ft.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Vt[N])?O=Vt[N][z]:O=Vt[N],lt=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?O=ft.get(S).__webglMultisampledFramebuffer:Array.isArray(Vt)?O=Vt[z]:O=Vt,R.copy(S.viewport),B.copy(S.scissor),k=S.scissorTest}else R.copy(Mt).multiplyScalar(G).floor(),B.copy(Ft).multiplyScalar(G).floor(),k=Zt;if(tt.bindFramebuffer(A.FRAMEBUFFER,O)&&V&&tt.drawBuffers(S,O),tt.viewport(R),tt.scissor(B),tt.setScissorTest(k),lt){const Rt=ft.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+N,Rt.__webglTexture,z)}else if(_t){const Rt=ft.get(S.texture),Bt=N||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Rt.__webglTexture,z||0,Bt)}w=-1},this.readRenderTargetPixels=function(S,N,z,V,O,lt,_t){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_t!==void 0&&(Ct=Ct[_t]),Ct){tt.bindFramebuffer(A.FRAMEBUFFER,Ct);try{const Rt=S.texture,Bt=Rt.format,Vt=Rt.type;if(!xt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-V&&z>=0&&z<=S.height-O&&A.readPixels(N,z,V,O,Gt.convert(Bt),Gt.convert(Vt),lt)}finally{const Rt=I!==null?ft.get(I).__webglFramebuffer:null;tt.bindFramebuffer(A.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(S,N,z,V,O,lt,_t){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_t!==void 0&&(Ct=Ct[_t]),Ct){const Rt=S.texture,Bt=Rt.format,Vt=Rt.type;if(!xt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-V&&z>=0&&z<=S.height-O){tt.bindFramebuffer(A.FRAMEBUFFER,Ct);const Pt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Pt),A.bufferData(A.PIXEL_PACK_BUFFER,lt.byteLength,A.STREAM_READ),A.readPixels(N,z,V,O,Gt.convert(Bt),Gt.convert(Vt),0);const jt=I!==null?ft.get(I).__webglFramebuffer:null;tt.bindFramebuffer(A.FRAMEBUFFER,jt);const le=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await wf(A,le,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Pt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,lt),A.deleteBuffer(Pt),A.deleteSync(le),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,z=0){S.isTexture!==!0&&(Cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);const V=Math.pow(2,-z),O=Math.floor(S.image.width*V),lt=Math.floor(S.image.height*V),_t=N!==null?N.x:0,Ct=N!==null?N.y:0;T.setTexture2D(S,0),A.copyTexSubImage2D(A.TEXTURE_2D,z,0,0,_t,Ct,O,lt),tt.unbindTexture()},this.copyTextureToTexture=function(S,N,z=null,V=null,O=0){S.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,S=arguments[1],N=arguments[2],O=arguments[3]||0,z=null);let lt,_t,Ct,Rt,Bt,Vt,Pt,jt,le;const ce=S.isCompressedTexture?S.mipmaps[O]:S.image;z!==null?(lt=z.max.x-z.min.x,_t=z.max.y-z.min.y,Ct=z.isBox3?z.max.z-z.min.z:1,Rt=z.min.x,Bt=z.min.y,Vt=z.isBox3?z.min.z:0):(lt=ce.width,_t=ce.height,Ct=ce.depth||1,Rt=0,Bt=0,Vt=0),V!==null?(Pt=V.x,jt=V.y,le=V.z):(Pt=0,jt=0,le=0);const Ne=Gt.convert(N.format),Jt=Gt.convert(N.type);let Lt;N.isData3DTexture?(T.setTexture3D(N,0),Lt=A.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),Lt=A.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),Lt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,N.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,N.unpackAlignment);const yn=A.getParameter(A.UNPACK_ROW_LENGTH),Qt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),nn=A.getParameter(A.UNPACK_SKIP_PIXELS),xi=A.getParameter(A.UNPACK_SKIP_ROWS),Be=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,ce.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ce.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Rt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Bt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Vt);const ds=S.isDataArrayTexture||S.isData3DTexture,he=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const un=ft.get(S),fs=ft.get(N),qe=ft.get(un.__renderTarget),Un=ft.get(fs.__renderTarget);tt.bindFramebuffer(A.READ_FRAMEBUFFER,qe.__webglFramebuffer),tt.bindFramebuffer(A.DRAW_FRAMEBUFFER,Un.__webglFramebuffer);for(let Nn=0;Nn<Ct;Nn++)ds&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ft.get(S).__webglTexture,O,Vt+Nn),S.isDepthTexture?(he&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ft.get(N).__webglTexture,O,le+Nn),A.blitFramebuffer(Rt,Bt,lt,_t,Pt,jt,lt,_t,A.DEPTH_BUFFER_BIT,A.NEAREST)):he?A.copyTexSubImage3D(Lt,O,Pt,jt,le+Nn,Rt,Bt,lt,_t):A.copyTexSubImage2D(Lt,O,Pt,jt,le+Nn,Rt,Bt,lt,_t);tt.bindFramebuffer(A.READ_FRAMEBUFFER,null),tt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else he?S.isDataTexture||S.isData3DTexture?A.texSubImage3D(Lt,O,Pt,jt,le,lt,_t,Ct,Ne,Jt,ce.data):N.isCompressedArrayTexture?A.compressedTexSubImage3D(Lt,O,Pt,jt,le,lt,_t,Ct,Ne,ce.data):A.texSubImage3D(Lt,O,Pt,jt,le,lt,_t,Ct,Ne,Jt,ce):S.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,O,Pt,jt,lt,_t,Ne,Jt,ce.data):S.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,O,Pt,jt,ce.width,ce.height,Ne,ce.data):A.texSubImage2D(A.TEXTURE_2D,O,Pt,jt,lt,_t,Ne,Jt,ce);A.pixelStorei(A.UNPACK_ROW_LENGTH,yn),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Qt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,nn),A.pixelStorei(A.UNPACK_SKIP_ROWS,xi),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Be),O===0&&N.generateMipmaps&&A.generateMipmap(Lt),tt.unbindTexture()},this.copyTextureToTexture3D=function(S,N,z=null,V=null,O=0){return S.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,V=arguments[1]||null,S=arguments[2],N=arguments[3],O=arguments[4]||0),Cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,z,V,O)},this.initRenderTarget=function(S){ft.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),tt.unbindTexture()},this.resetState=function(){C=0,P=0,I=null,tt.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}class al{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new al(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ll extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class O_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Va,this.updateRanges=[],this.version=0,this.uuid=gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ie=new L;class Jr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Jr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Wa extends hs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ni;const vs=new L,Oi=new L,Fi=new L,ki=new ct,xs=new ct,iu=new oe,Er=new L,ys=new L,Tr=new L,Uc=new ct,Go=new ct,Nc=new ct;class Oc extends xe{constructor(t=new Wa){if(super(),this.isSprite=!0,this.type="Sprite",Ni===void 0){Ni=new Xe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new O_(e,5);Ni.setIndex([0,1,2,0,2,3]),Ni.setAttribute("position",new Jr(n,3,0,!1)),Ni.setAttribute("uv",new Jr(n,2,3,!1))}this.geometry=Ni,this.material=t,this.center=new ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oi.setFromMatrixScale(this.matrixWorld),iu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oi.multiplyScalar(-Fi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ar(Er.set(-.5,-.5,0),Fi,o,Oi,s,r),Ar(ys.set(.5,-.5,0),Fi,o,Oi,s,r),Ar(Tr.set(.5,.5,0),Fi,o,Oi,s,r),Uc.set(0,0),Go.set(1,0),Nc.set(1,1);let a=t.ray.intersectTriangle(Er,ys,Tr,!1,vs);if(a===null&&(Ar(ys.set(-.5,.5,0),Fi,o,Oi,s,r),Go.set(0,1),a=t.ray.intersectTriangle(Er,Tr,ys,!1,vs),a===null))return;const l=t.ray.origin.distanceTo(vs);l<t.near||l>t.far||e.push({distance:l,point:vs.clone(),uv:Je.getInterpolation(vs,Er,ys,Tr,Uc,Go,Nc,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ar(i,t,e,n,s,r){ki.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(xs.x=r*ki.x-s*ki.y,xs.y=s*ki.x+r*ki.y):xs.copy(ki),i.copy(t),i.x+=xs.x,i.y+=xs.y,i.applyMatrix4(iu)}class F_ extends Pe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=We,h=We,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fc extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bi=new oe,kc=new oe,Cr=[],Bc=new vi,k_=new oe,Ms=new H,Ss=new $s;class B_ extends H{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,k_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),Bc.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(Bc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),Ss.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bi),kc.multiplyMatrices(n,Bi),Ms.matrixWorld=kc,Ms.raycast(t,Cr);for(let o=0,a=Cr.length;o<a;o++){const l=Cr[o];l.instanceId=r,l.object=this,e.push(l)}Cr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new F_(new Float32Array(s*this.count),s,this.count,tl,mn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class os extends Pe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],r=[],o=[],a=new L,l=new oe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ee(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ee(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class cl extends vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class z_ extends cl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function hl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Rr=new L,Wo=new hl,Xo=new hl,qo=new hl;class V_ extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Rr.subVectors(s[0],s[1]).add(s[0]),c=Rr);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Rr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Wo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Xo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),qo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Wo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Xo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),qo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Wo.calc(l),Xo.calc(l),qo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function H_(i,t){const e=1-i;return e*e*t}function G_(i,t){return 2*(1-i)*i*t}function W_(i,t){return i*i*t}function Os(i,t,e,n){return H_(i,t)+G_(i,e)+W_(i,n)}function X_(i,t){const e=1-i;return e*e*e*t}function q_(i,t){const e=1-i;return 3*e*e*i*t}function Y_(i,t){return 3*(1-i)*i*i*t}function K_(i,t){return i*i*i*t}function Fs(i,t,e,n,s){return X_(i,t)+q_(i,e)+Y_(i,n)+K_(i,s)}class su extends vn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(t,s.x,r.x,o.x,a.x),Fs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $_ extends vn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(t,s.x,r.x,o.x,a.x),Fs(t,s.y,r.y,o.y,a.y),Fs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ru extends vn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Z_ extends vn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ou extends vn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Os(t,s.x,r.x,o.x),Os(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class j_ extends vn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Os(t,s.x,r.x,o.x),Os(t,s.y,r.y,o.y),Os(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class au extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(zc(a,l.x,c.x,h.x,u.x),zc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ct().fromArray(s))}return this}}var Xa=Object.freeze({__proto__:null,ArcCurve:z_,CatmullRomCurve3:V_,CubicBezierCurve:su,CubicBezierCurve3:$_,EllipseCurve:cl,LineCurve:ru,LineCurve3:Z_,QuadraticBezierCurve:ou,QuadraticBezierCurve3:j_,SplineCurve:au});class J_ extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Xa[s.type]().fromJSON(s))}return this}}class Ws extends J_{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ru(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ou(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new su(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new au(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new cl(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ln extends Xe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(f,2));function b(){const _=new L,D=new L;let C=0;const P=(e-t)/n;for(let I=0;I<=r;I++){const w=[],y=I/r,R=y*(e-t)+t;for(let B=0;B<=s;B++){const k=B/s,X=k*l+a,$=Math.sin(X),W=Math.cos(X);D.x=R*$,D.y=-y*n+m,D.z=R*W,u.push(D.x,D.y,D.z),_.set($,P,W).normalize(),d.push(_.x,_.y,_.z),f.push(k,1-y),w.push(g++)}v.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){const y=v[w][I],R=v[w+1][I],B=v[w+1][I+1],k=v[w][I+1];(t>0||w!==0)&&(h.push(y,R,k),C+=3),(e>0||w!==r-1)&&(h.push(R,B,k),C+=3)}c.addGroup(p,C,0),p+=C}function M(_){const D=g,C=new ct,P=new L;let I=0;const w=_===!0?t:e,y=_===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const R=g;for(let B=0;B<=s;B++){const X=B/s*l+a,$=Math.cos(X),W=Math.sin(X);P.x=w*W,P.y=m*y,P.z=w*$,u.push(P.x,P.y,P.z),d.push(0,y,0),C.x=$*.5+.5,C.y=W*.5*y+.5,f.push(C.x,C.y),g++}for(let B=0;B<s;B++){const k=D+B,X=R+B;_===!0?h.push(X,X+1,k):h.push(X+1,X,k),I+=3}c.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ul extends Xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const M=new L,_=new L,D=new L;for(let C=0;C<e.length;C+=3)f(e[C+0],M),f(e[C+1],_),f(e[C+2],D),l(M,_,D,b)}function l(b,M,_,D){const C=D+1,P=[];for(let I=0;I<=C;I++){P[I]=[];const w=b.clone().lerp(_,I/C),y=M.clone().lerp(_,I/C),R=C-I;for(let B=0;B<=R;B++)B===0&&I===C?P[I][B]=w:P[I][B]=w.clone().lerp(y,B/R)}for(let I=0;I<C;I++)for(let w=0;w<2*(C-I)-1;w++){const y=Math.floor(w/2);w%2===0?(d(P[I][y+1]),d(P[I+1][y]),d(P[I][y])):(d(P[I][y+1]),d(P[I+1][y+1]),d(P[I+1][y]))}}function c(b){const M=new L;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(b),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){const b=new L;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];const _=m(b)/2/Math.PI+.5,D=p(b)/Math.PI+.5;o.push(_,1-D)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){const M=o[b+0],_=o[b+2],D=o[b+4],C=Math.max(M,_,D),P=Math.min(M,_,D);C>.9&&P<.1&&(M<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),D<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,M){const _=b*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const b=new L,M=new L,_=new L,D=new L,C=new ct,P=new ct,I=new ct;for(let w=0,y=0;w<r.length;w+=9,y+=6){b.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),C.set(o[y+0],o[y+1]),P.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),D.copy(b).add(M).add(_).divideScalar(3);const R=m(D);v(C,y+0,b,R),v(P,y+2,M,R),v(I,y+4,_,R)}}function v(b,M,_,D){D<0&&b.x===1&&(o[M]=b.x-1),_.x===0&&_.z===0&&(o[M]=D/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ul(t.vertices,t.indices,t.radius,t.details)}}class ks extends Ws{constructor(t){super(t),this.uuid=gn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Ws().fromJSON(s))}return this}}const Q_={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=lu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=sv(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Xs(r,o,e,a,l,f,0),o}};function lu(i,t,e,n,s){let r,o;if(s===mv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Vc(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Vc(r,i[r],i[r+1],o);return o&&so(o,o.next)&&(Ys(o),o=o.next),o}function _i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(so(e,e.next)||pe(e.prev,e,e.next)===0)){if(Ys(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&cv(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?ev(i,n,s,r):tv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ys(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=nv(_i(i),t,e),Xs(i,t,e,n,s,r,2)):o===2&&iv(i,t,e,n,s,r):Xs(_i(i),t,e,n,s,r,1);break}}}function tv(i){const t=i.prev,e=i,n=i.next;if(pe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ki(s,a,r,l,o,c,g.x,g.y)&&pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ev(i,t,e,n){const s=i.prev,r=i,o=i.next;if(pe(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=qa(f,g,t,e,n),b=qa(v,m,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=p&&_&&_.z<=b;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ki(a,h,l,u,c,d,M.x,M.y)&&pe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ki(a,h,l,u,c,d,_.x,_.y)&&pe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ki(a,h,l,u,c,d,M.x,M.y)&&pe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ki(a,h,l,u,c,d,_.x,_.y)&&pe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function nv(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!so(s,r)&&cu(s,n,n.next,r)&&qs(s,r)&&qs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ys(n),Ys(n.next),n=i=r),n=n.next}while(n!==i);return _i(n)}function iv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dv(o,a)){let l=hu(o,a);o=_i(o,o.next),l=_i(l,l.next),Xs(o,t,e,n,s,r,0),Xs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function sv(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=lu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(uv(c));for(s.sort(rv),r=0;r<s.length;r++)e=ov(s[r],e);return e}function rv(i,t){return i.x-t.x}function ov(i,t){const e=av(i,t);if(!e)return t;const n=hu(e,i);return _i(n,n.next),_i(e,e.next)}function av(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ki(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),qs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&lv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function lv(i,t){return pe(i.prev,i,t.prev)<0&&pe(t.next,i,i.next)<0}function cv(i,t,e,n){let s=i;do s.z===0&&(s.z=qa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hv(s)}function hv(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function qa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function uv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ki(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function dv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!fv(i,t)&&(qs(i,t)&&qs(t,i)&&pv(i,t)&&(pe(i.prev,i,t.prev)||pe(i,t.prev,t))||so(i,t)&&pe(i.prev,i,i.next)>0&&pe(t.prev,t,t.next)>0)}function pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function so(i,t){return i.x===t.x&&i.y===t.y}function cu(i,t,e,n){const s=Lr(pe(i,t,e)),r=Lr(pe(i,t,n)),o=Lr(pe(e,n,i)),a=Lr(pe(e,n,t));return!!(s!==r&&o!==a||s===0&&Pr(i,e,t)||r===0&&Pr(i,n,t)||o===0&&Pr(e,i,n)||a===0&&Pr(e,t,n))}function Pr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Lr(i){return i>0?1:i<0?-1:0}function fv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qs(i,t){return pe(i.prev,i,i.next)<0?pe(i,t,i.next)>=0&&pe(i,i.prev,t)>=0:pe(i,t,i.prev)<0||pe(i,i.next,t)<0}function pv(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hu(i,t){const e=new Ya(i.i,i.x,i.y),n=new Ya(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vc(i,t,e,n){const s=new Ya(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ys(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ya(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Bs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Bs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Hc(t),Gc(n,t);let o=t.length;e.forEach(Hc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Gc(n,e[l]);const a=Q_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Hc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Qi extends Xe{constructor(t=new ks([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ge(s,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:gv;let M,_=!1,D,C,P,I;p&&(M=p.getSpacedPoints(h),_=!0,d=!1,D=p.computeFrenetFrames(h,!1),C=new L,P=new L,I=new L),d||(m=0,f=0,g=0,v=0);const w=a.extractPoints(c);let y=w.shape;const R=w.holes;if(!Bs.isClockWise(y)){y=y.reverse();for(let J=0,st=R.length;J<st;J++){const A=R[J];Bs.isClockWise(A)&&(R[J]=A.reverse())}}const k=Bs.triangulateShape(y,R),X=y;for(let J=0,st=R.length;J<st;J++){const A=R[J];y=y.concat(A)}function $(J,st,A){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(st,A)}const W=y.length,j=k.length;function G(J,st,A){let Tt,it,xt;const tt=J.x-st.x,yt=J.y-st.y,ft=A.x-J.x,T=A.y-J.y,x=tt*tt+yt*yt,F=tt*T-yt*ft;if(Math.abs(F)>Number.EPSILON){const Y=Math.sqrt(x),et=Math.sqrt(ft*ft+T*T),Z=st.x-yt/Y,At=st.y+tt/Y,dt=A.x-T/et,St=A.y+ft/et,qt=((dt-Z)*T-(St-At)*ft)/(tt*T-yt*ft);Tt=Z+tt*qt-J.x,it=At+yt*qt-J.y;const rt=Tt*Tt+it*it;if(rt<=2)return new ct(Tt,it);xt=Math.sqrt(rt/2)}else{let Y=!1;tt>Number.EPSILON?ft>Number.EPSILON&&(Y=!0):tt<-Number.EPSILON?ft<-Number.EPSILON&&(Y=!0):Math.sign(yt)===Math.sign(T)&&(Y=!0),Y?(Tt=-yt,it=tt,xt=Math.sqrt(x)):(Tt=tt,it=yt,xt=Math.sqrt(x/2))}return new ct(Tt/xt,it/xt)}const ht=[];for(let J=0,st=X.length,A=st-1,Tt=J+1;J<st;J++,A++,Tt++)A===st&&(A=0),Tt===st&&(Tt=0),ht[J]=G(X[J],X[A],X[Tt]);const mt=[];let Mt,Ft=ht.concat();for(let J=0,st=R.length;J<st;J++){const A=R[J];Mt=[];for(let Tt=0,it=A.length,xt=it-1,tt=Tt+1;Tt<it;Tt++,xt++,tt++)xt===it&&(xt=0),tt===it&&(tt=0),Mt[Tt]=G(A[Tt],A[xt],A[tt]);mt.push(Mt),Ft=Ft.concat(Mt)}for(let J=0;J<m;J++){const st=J/m,A=f*Math.cos(st*Math.PI/2),Tt=g*Math.sin(st*Math.PI/2)+v;for(let it=0,xt=X.length;it<xt;it++){const tt=$(X[it],ht[it],Tt);at(tt.x,tt.y,-A)}for(let it=0,xt=R.length;it<xt;it++){const tt=R[it];Mt=mt[it];for(let yt=0,ft=tt.length;yt<ft;yt++){const T=$(tt[yt],Mt[yt],Tt);at(T.x,T.y,-A)}}}const Zt=g+v;for(let J=0;J<W;J++){const st=d?$(y[J],Ft[J],Zt):y[J];_?(P.copy(D.normals[0]).multiplyScalar(st.x),C.copy(D.binormals[0]).multiplyScalar(st.y),I.copy(M[0]).add(P).add(C),at(I.x,I.y,I.z)):at(st.x,st.y,0)}for(let J=1;J<=h;J++)for(let st=0;st<W;st++){const A=d?$(y[st],Ft[st],Zt):y[st];_?(P.copy(D.normals[J]).multiplyScalar(A.x),C.copy(D.binormals[J]).multiplyScalar(A.y),I.copy(M[J]).add(P).add(C),at(I.x,I.y,I.z)):at(A.x,A.y,u/h*J)}for(let J=m-1;J>=0;J--){const st=J/m,A=f*Math.cos(st*Math.PI/2),Tt=g*Math.sin(st*Math.PI/2)+v;for(let it=0,xt=X.length;it<xt;it++){const tt=$(X[it],ht[it],Tt);at(tt.x,tt.y,u+A)}for(let it=0,xt=R.length;it<xt;it++){const tt=R[it];Mt=mt[it];for(let yt=0,ft=tt.length;yt<ft;yt++){const T=$(tt[yt],Mt[yt],Tt);_?at(T.x,T.y+M[h-1].y,M[h-1].x+A):at(T.x,T.y,u+A)}}}K(),ot();function K(){const J=s.length/3;if(d){let st=0,A=W*st;for(let Tt=0;Tt<j;Tt++){const it=k[Tt];It(it[2]+A,it[1]+A,it[0]+A)}st=h+m*2,A=W*st;for(let Tt=0;Tt<j;Tt++){const it=k[Tt];It(it[0]+A,it[1]+A,it[2]+A)}}else{for(let st=0;st<j;st++){const A=k[st];It(A[2],A[1],A[0])}for(let st=0;st<j;st++){const A=k[st];It(A[0]+W*h,A[1]+W*h,A[2]+W*h)}}n.addGroup(J,s.length/3-J,0)}function ot(){const J=s.length/3;let st=0;bt(X,st),st+=X.length;for(let A=0,Tt=R.length;A<Tt;A++){const it=R[A];bt(it,st),st+=it.length}n.addGroup(J,s.length/3-J,1)}function bt(J,st){let A=J.length;for(;--A>=0;){const Tt=A;let it=A-1;it<0&&(it=J.length-1);for(let xt=0,tt=h+m*2;xt<tt;xt++){const yt=W*xt,ft=W*(xt+1),T=st+Tt+yt,x=st+it+yt,F=st+it+ft,Y=st+Tt+ft;Ot(T,x,F,Y)}}}function at(J,st,A){l.push(J),l.push(st),l.push(A)}function It(J,st,A){Dt(J),Dt(st),Dt(A);const Tt=s.length/3,it=b.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);Xt(it[0]),Xt(it[1]),Xt(it[2])}function Ot(J,st,A,Tt){Dt(J),Dt(st),Dt(Tt),Dt(st),Dt(A),Dt(Tt);const it=s.length/3,xt=b.generateSideWallUV(n,s,it-6,it-3,it-2,it-1);Xt(xt[0]),Xt(xt[1]),Xt(xt[3]),Xt(xt[1]),Xt(xt[2]),Xt(xt[3])}function Dt(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Xt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _v(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xa[s.type]().fromJSON(s)),new Qi(n,t.options)}}const gv={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,o),new ct(a,l),new ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-u),new ct(d,1-g),new ct(v,1-p)]:[new ct(a,1-l),new ct(h,1-u),new ct(f,1-g),new ct(m,1-p)]}};function _v(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ro extends ul{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ro(t.radius,t.detail)}}class Ze extends Xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new L,d=new L,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const b=[],M=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let D=0;D<=e;D++){const C=D/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(C+_,1-M),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){const M=h[p][b+1],_=h[p][b],D=h[p+1][b],C=h[p+1][b+1];(p!==0||o>0)&&f.push(M,_,C),(p!==n-1||l<Math.PI)&&f.push(_,D,C)}this.setIndex(f),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class je extends Xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(v,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class te extends hs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class oo extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class uu extends oo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Yo=new oe,Wc=new L,Xc=new L;class du{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wc),Xc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xc),e.updateMatrixWorld(),Yo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const qc=new oe,bs=new L,Ko=new L;class vv extends du{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),bs.setFromMatrixPosition(t.matrixWorld),n.position.copy(bs),Ko.copy(n.position),Ko.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ko),n.updateMatrixWorld(),s.makeTranslation(-bs.x,-bs.y,-bs.z),qc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qc)}}class qr extends oo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class xv extends du{constructor(){super(new Zh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fu extends oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new xv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yv extends oo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Za);const ws=new L;function Ke(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ws.copy(t),ws[n]=0,ws.normalize();const c=.5*o/(o+a),h=1-ws.angleTo(i)/l;return Math.sign(ws[e])===1?h*c:a/(o+a)+c+c*(1-h)}class pu extends ke{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new L,l=new L,c=new L(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new L,v=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=Ke(g,l,"z","y",r,n),d[p+1]=1-Ke(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[p+0]=1-Ke(g,l,"z","y",r,n),d[p+1]=1-Ke(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[p+0]=1-Ke(g,l,"x","z",r,t),d[p+1]=Ke(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[p+0]=1-Ke(g,l,"x","z",r,t),d[p+1]=1-Ke(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[p+0]=1-Ke(g,l,"x","y",r,t),d[p+1]=1-Ke(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[p+0]=Ke(g,l,"x","y",r,t),d[p+1]=1-Ke(g,l,"y","x",r,e);break}}}const Yc=["","K","M","B","T","Qa"];function be(i){if(!Number.isFinite(i))return"0";const t=i<0?"-":"";let e=Math.abs(i),n=0;for(;e>=1e3&&n<Yc.length-1;)e/=1e3,n+=1;const s=n===0||e>=100?0:e>=10?1:2;let r=e.toFixed(s);return s>0&&(r=r.replace(/\.0+$/,"").replace(/(\.\d*?)0+$/,"$1")),t+r+Yc[n]}function Kc(i,t=!1){const e=Math.max(0,Math.ceil(i)),n=Math.floor(e/60),s=e%60;return`${t?String(n).padStart(2,"0"):String(n)}:${s.toString().padStart(2,"0")}`}function Es(i){const t=Math.max(0,Math.ceil(i)),e=Math.floor(t/60),n=t%60;return e<=0?`${n}`:`${e}:${n.toString().padStart(2,"0")}`}function Ir(i){return`x${i.toFixed(2)}`}const $c=new Map,Zc=new Map;function ue(i,t){let e=$c.get(i);return e||(e=t(),$c.set(i,e)),e}function zs(i){if(i.g==="sphere")return ue(`s${i.s[0]}`,()=>new Ze(i.s[0],12,8));if(i.g==="cyl"){const t=i.s[2]||i.s[0];return ue(`c${i.s[0]}_${i.s[1]}_${t}`,()=>new Ln(i.s[0],t,i.s[1],10))}if(i.g==="torus")return ue(`t${i.s[0]}_${i.s[1]}`,()=>new je(i.s[0],i.s[1],6,10));if(i.g==="round"){const t=Math.min(i.s[0],i.s[1],i.s[2])*.18;return ue(`r${i.s.join("_")}`,()=>new pu(i.s[0],i.s[1],i.s[2],2,t))}return ue(`b${i.s.join("_")}`,()=>new ke(i.s[0],i.s[1],i.s[2]))}function Mv(i,t){let e=t.metal??.08,n=t.rough??.55;i==="gold"?(e=.94,n=.16):i==="diamond"?(e=.18,n=.04):i==="cyber"?(e=Math.max(e,.74),n=.2):i==="galaxy"?(e=Math.max(e,.5),n=.3):i==="fire"?(e=Math.max(e,.3),n=.36):i==="rainbow"&&(e=.58,n=.2);const s=!(t.glass||i==="gold"||i==="diamond");return{metal:e,rough:n,flat:s}}function Vs(i,t,e,n){const s=fe(t),r=(s==null?void 0:s.color)??16777215,o=(s==null?void 0:s.animated)??!1,a=new Ut(i);t==="gold"?a.lerp(new Ut(16765514),.78):t==="diamond"?a.lerp(new Ut(15203327),.62):t==="galaxy"?(a.lerp(new Ut(r),.4),a.lerp(new Ut(1181727),.45)):t!=="normal"&&a.lerp(new Ut(r),.48);const l=new Ut(e.e??(t==="normal"?0:r)),c=e.e?.5:t==="normal"?0:o?.55:t==="gold"?.18:.32,h=Mv(t,e),u=`${a.getHexString()}_${l.getHexString()}_${c}_${h.metal}_${h.rough}_${h.flat?1:0}_${e.glass?1:0}`;if(!o){const f=Zc.get(u);if(f)return f}const d=new te({color:a,emissive:l,emissiveIntensity:c,metalness:h.metal,roughness:h.rough,flatShading:h.flat,transparent:!!e.glass,opacity:e.glass?.42:1,envMapIntensity:h.metal>.5?1.35:.9});return o?n.push(d):Zc.set(u,d),d}const mu={watermelon:[{g:"sphere",s:[.34,0,0],p:[0,.34,0],c:3120708},{g:"torus",s:[.3,.03,0],p:[0,.34,0],c:1338414,rot:[Math.PI/2,.25,.4]},{g:"torus",s:[.24,.028,0],p:[0,.4,0],c:1604148,rot:[1.15,.5,.2]},{g:"torus",s:[.18,.024,0],p:[0,.28,0],c:1006628,rot:[1.45,1.1,.6]},{g:"cyl",s:[.045,.1,.045],p:[0,.68,0],c:7031339},{g:"sphere",s:[.055,0,0],p:[0,.72,0],c:4042314}],duck:[{g:"sphere",s:[.28,0,0],p:[0,.28,0],c:16762967},{g:"sphere",s:[.16,0,0],p:[0,.52,.18],c:16766314},{g:"box",s:[.16,.07,.16],p:[0,.5,.32],c:16747008},{g:"sphere",s:[.035,0,0],p:[.07,.58,.28],c:1776411}],can:[{g:"cyl",s:[.18,.42,.18],p:[0,.24,0],c:14015459,metal:.8,rough:.25},{g:"cyl",s:[.185,.14,.185],p:[0,.24,0],c:13777723},{g:"cyl",s:[.19,.04,.19],p:[0,.45,0],c:15659766,metal:.85,rough:.2},{g:"cyl",s:[.19,.04,.19],p:[0,.04,0],c:12963028,metal:.85,rough:.2}],brick:[{g:"round",s:[.72,.28,.34],p:[0,.14,0],c:12667700,rough:.9}],toaster:[{g:"round",s:[.52,.36,.32],p:[0,.2,0],c:14147046,metal:.7,rough:.3},{g:"box",s:[.1,.08,.18],p:[-.1,.4,0],c:2764600},{g:"box",s:[.1,.08,.18],p:[.1,.4,0],c:2764600},{g:"box",s:[.06,.16,.06],p:[.28,.28,0],c:2237998}],skateboard:[{g:"round",s:[.28,.08,.92],p:[0,.16,0],c:15778125},{g:"cyl",s:[.07,.08,.07],p:[-.12,.07,.28],c:2236962,rot:[0,0,Math.PI/2]},{g:"cyl",s:[.07,.08,.07],p:[.12,.07,.28],c:2236962,rot:[0,0,Math.PI/2]},{g:"cyl",s:[.07,.08,.07],p:[-.12,.07,-.28],c:2236962,rot:[0,0,Math.PI/2]},{g:"cyl",s:[.07,.08,.07],p:[.12,.07,-.28],c:2236962,rot:[0,0,Math.PI/2]}],safe:[{g:"round",s:[.56,.62,.48],p:[0,.31,0],c:5134696,metal:.62,rough:.35},{g:"box",s:[.5,.5,.04],p:[0,.32,.24],c:3949906,metal:.55,rough:.4},{g:"cyl",s:[.1,.06,.1],p:[.08,.32,.28],c:15783050,metal:.7,rot:[Math.PI/2,0,0]},{g:"box",s:[.16,.04,.04],p:[-.16,.34,.28],c:14147046,metal:.6}],microwave:[{g:"round",s:[.7,.46,.42],p:[0,.26,0],c:15199730},{g:"box",s:[.32,.24,.04],p:[-.08,.28,.22],c:1520202,e:1920649},{g:"box",s:[.08,.22,.04],p:[.24,.3,.22],c:2830650}],guitar:[{g:"sphere",s:[.22,0,0],p:[0,.24,0],c:13778282},{g:"box",s:[.08,.7,.06],p:[0,.78,0],c:15917764},{g:"box",s:[.16,.08,.08],p:[0,1.14,0],c:2763306}],kettlebell:[{g:"sphere",s:[.3,0,0],p:[0,.3,0],c:2896184,metal:.45,rough:.45},{g:"torus",s:[.18,.04,0],p:[0,.62,0],c:3817803,metal:.5,rot:[Math.PI/2,0,0]}],pc:[{g:"round",s:[.36,.78,.52],p:[0,.39,0],c:3028287},{g:"box",s:[.04,.28,.02],p:[0,.48,.27],c:3800968,e:1935946},{g:"sphere",s:[.04,0,0],p:[.1,.68,.27],c:4114175,e:1342106}],arcade:[{g:"round",s:[.62,1.15,.5],p:[0,.58,0],c:2381526},{g:"box",s:[.4,.28,.04],p:[0,.78,.24],c:9169407,e:1929114},{g:"box",s:[.46,.12,.08],p:[0,1.08,.1],c:16731501,e:10100800}],v8:[{g:"box",s:[.7,.32,.4],p:[0,.22,0],c:5594731,metal:.6,rough:.35},{g:"box",s:[.5,.16,.28],p:[0,.44,0],c:12597547,metal:.4},{g:"cyl",s:[.05,.28,.05],p:[.22,.4,.16],c:14015459,metal:.7,rot:[0,0,Math.PI/2]},{g:"cyl",s:[.05,.28,.05],p:[-.22,.4,-.1],c:14015459,metal:.7,rot:[0,0,Math.PI/2]}],bust:[{g:"box",s:[.36,.16,.36],p:[0,.08,0],c:14275527},{g:"box",s:[.42,.22,.22],p:[0,.28,0],c:15657698},{g:"sphere",s:[.16,0,0],p:[0,.56,0],c:16250094}],vase:[{g:"cyl",s:[.16,.2,.22],p:[0,.12,0],c:10414079,glass:!0,metal:.1,rough:.05},{g:"cyl",s:[.12,.28,.16],p:[0,.36,0],c:14219263,glass:!0,metal:.1,rough:.05},{g:"torus",s:[.1,.025,0],p:[0,.52,0],c:15728639,rot:[Math.PI/2,0,0]}],vault:[{g:"cyl",s:[.42,.18,.42],p:[0,.42,0],c:9279395,metal:.7,rough:.32,rot:[Math.PI/2,0,0]},{g:"box",s:[.46,.06,.06],p:[0,.42,.08],c:15783050,metal:.6},{g:"box",s:[.06,.46,.06],p:[0,.42,.08],c:15783050,metal:.6}],anvil:[{g:"box",s:[.62,.16,.36],p:[0,.08,0],c:6055792,metal:.65,rough:.35},{g:"box",s:[.28,.16,.24],p:[0,.22,0],c:7175302,metal:.62,rough:.32},{g:"box",s:[.86,.18,.32],p:[.04,.36,0],c:9085101,metal:.72,rough:.28},{g:"box",s:[.28,.14,.2],p:[.42,.3,0],c:8228248,metal:.68,rough:.3}],neon:[{g:"box",s:[.62,.42,.08],p:[0,.28,0],c:2371652},{g:"box",s:[.46,.08,.05],p:[0,.4,.06],c:3801073,e:1357990},{g:"box",s:[.08,.22,.05],p:[-.18,.26,.06],c:16732120,e:12592851},{g:"box",s:[.08,.22,.05],p:[.18,.26,.06],c:16769354,e:16096779}],drone:[{g:"round",s:[.28,.14,.28],p:[0,.2,0],c:3093826},{g:"box",s:[.62,.05,.08],p:[0,.24,0],c:5726319},{g:"box",s:[.08,.05,.62],p:[0,.24,0],c:5726319},{g:"torus",s:[.1,.02,0],p:[.28,.28,.28],c:14673646,rot:[Math.PI/2,0,0]},{g:"torus",s:[.1,.02,0],p:[-.28,.28,-.28],c:14673646,rot:[Math.PI/2,0,0]}],sarcophagus:[{g:"round",s:[.46,.32,.9],p:[0,.18,0],c:15778125,metal:.55,rough:.35},{g:"box",s:[.28,.06,.5],p:[0,.36,0],c:16769162,metal:.45}],coil:[{g:"torus",s:[.28,.07,0],p:[0,.32,0],c:8146431,e:5975551,metal:.4},{g:"sphere",s:[.12,0,0],p:[0,.32,0],c:14140671,e:10185727}],crown:[{g:"cyl",s:[.24,.14,.24],p:[0,.1,0],c:16765514,metal:.82,rough:.2},{g:"box",s:[.06,.24,.06],p:[0,.28,0],c:16769658,metal:.8,rough:.18},{g:"box",s:[.055,.18,.055],p:[.16,.22,0],c:16769658,metal:.8,rough:.18},{g:"box",s:[.055,.18,.055],p:[-.16,.22,0],c:16769658,metal:.8,rough:.18},{g:"sphere",s:[.05,0,0],p:[0,.42,0],c:16726876,e:11149888},{g:"sphere",s:[.038,0,0],p:[.16,.33,0],c:4114175,e:1342106},{g:"sphere",s:[.038,0,0],p:[-.16,.33,0],c:8257440,e:1935946}],tablet:[{g:"round",s:[.46,.62,.08],p:[0,.34,0],c:13351306,rough:.85},{g:"sphere",s:[.05,0,0],p:[0,.5,.05],c:4122623,e:1348536},{g:"box",s:[.2,.04,.03],p:[0,.28,.05],c:9072704}],jar:[{g:"cyl",s:[.2,.4,.22],p:[0,.24,0],c:14022399,glass:!0,rough:.05},{g:"sphere",s:[.1,0,0],p:[0,.24,0],c:1118481,e:7153881},{g:"cyl",s:[.12,.06,.14],p:[0,.46,0],c:3028028,metal:.5}],core:[{g:"sphere",s:[.28,0,0],p:[0,.32,0],c:16774338,e:16758531},{g:"torus",s:[.4,.03,0],p:[0,.32,0],c:8246268,e:165063,rot:[Math.PI/2.2,.4,0]}]},Sv=wv(),bv=Ev();function wv(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d");if(t){const n=t.createLinearGradient(0,0,0,128);n.addColorStop(0,"#176b2c"),n.addColorStop(.45,"#2f9e44"),n.addColorStop(1,"#145c28"),t.fillStyle=n,t.fillRect(0,0,256,128),t.lineCap="round",t.strokeStyle="#0b3d1c",t.lineWidth=11;for(let s=-1;s<8;s+=1){const r=s*36;t.beginPath(),t.moveTo(r,0),t.bezierCurveTo(r+18,30,r-16,68,r+20,100),t.bezierCurveTo(r+30,116,r+4,128,r+12,128),t.stroke()}t.strokeStyle="#124e24",t.lineWidth=4;for(let s=0;s<8;s+=1){const r=18+s*36;t.beginPath(),t.moveTo(r,0),t.bezierCurveTo(r-10,42,r+14,84,r-6,128),t.stroke()}}const e=new os(i);return e.colorSpace=ve,e.wrapS=In,e.wrapT=Qe,e}function Ev(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d");t&&(t.fillStyle="#f4f7fb",t.fillRect(0,0,256,128),t.fillStyle="#e10600",t.fillRect(0,0,256,128),t.fillStyle="#ffd000",t.fillRect(0,46,256,36),t.fillStyle="#fff8e1",t.beginPath(),t.arc(128,64,22,0,Math.PI*2),t.fill(),t.fillStyle="#ff7a00",t.beginPath(),t.arc(128,64,12,0,Math.PI*2),t.fill(),t.strokeStyle="#fff4c2",t.lineWidth=4,t.strokeRect(8,8,240,112));const e=new os(i);return e.colorSpace=ve,e.wrapS=In,e.wrapT=Qe,e}function Tv(){const i=new ks;i.moveTo(0,-.34),i.bezierCurveTo(.32,-.36,.42,-.06,.26,.08),i.bezierCurveTo(.4,.2,.16,.34,.05,.28),i.lineTo(.045,.9),i.lineTo(.11,1.06),i.lineTo(-.04,1.12),i.lineTo(-.045,.3),i.bezierCurveTo(-.3,.24,-.4,.04,-.28,-.12),i.bezierCurveTo(-.24,-.3,-.1,-.36,0,-.34);const t=new Ws;t.moveTo(0,-.06),t.lineTo(.14,-.08),t.lineTo(.12,.08),t.lineTo(-.02,.1),t.closePath(),i.holes.push(t);const e=new Ws;e.absellipse(-.12,0,.055,.08,0,Math.PI*2,!0),i.holes.push(e);const n=new Qi(i,{depth:.09,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:1,curveSegments:8});return n.translate(0,.36,-.045),n}function $e(i,t,e,n){const s=fe(t),r=(s==null?void 0:s.color)??16777215,o=new Ut(i);t==="gold"?o.lerp(new Ut(16765514),.72):t==="diamond"?o.lerp(new Ut(15203327),.5):t!=="normal"&&o.lerp(new Ut(r),n!=null&&n.map?.22:.45);const a=new te({color:o,map:n==null?void 0:n.map,emissive:t==="normal"?0:r,emissiveIntensity:t==="normal"?0:s!=null&&s.animated?.45:.2,metalness:t==="gold"?.9:(n==null?void 0:n.metal)??.08,roughness:t==="gold"?.18:(n==null?void 0:n.rough)??.55,flatShading:(n==null?void 0:n.flat)??!(n!=null&&n.map),envMapIntensity:((n==null?void 0:n.metal)??0)>.4||t==="gold"?1.3:.9});return e.push(a),a}function Av(i,t,e,n){var r,o;if(t!=="normal"){const a={g:"torus",s:[.46,.018,0],e:(r=fe(t))==null?void 0:r.color},l=new H(zs(a),Vs(16777215,t,a,e));l.name="aura",l.rotation.x=Math.PI/2,l.position.y=.05,l.castShadow=!1,i.add(l)}const s=[];if(t==="galaxy"||t==="cyber")for(let a=0;a<2;a+=1){const l={g:"sphere",s:[.045,0,0],e:(o=fe(t))==null?void 0:o.color},c=new H(zs(l),Vs(16777215,t,l,e));c.castShadow=!1,s.push(c),i.add(c)}if(i.scale.setScalar(n),i.userData.baseScale=n,i.userData.fx=t,i.userData.mats=e,i.userData.orbs=s,i.userData.spin=Math.random()*Math.PI*2,t==="diamond"){const a=new te({color:14219263,emissive:8316927,emissiveIntensity:.28,metalness:.12,roughness:.04,transparent:!0,opacity:.3,flatShading:!0,envMapIntensity:1.5});e.push(a);const l=new H(ue("diamondShell",()=>new ro(.46,0)),a);l.position.y=.34,l.castShadow=!1,i.add(l)}return i}function Cv(i,t,e){const n=new ie,s=[];if(i==="watermelon"){const r=new H(ue("melonRind",()=>new Ze(.36,20,14)),$e(16777215,t,s,{map:Sv,rough:.68,flat:!1}));r.position.y=.36,r.castShadow=!0;const o=new H(ue("melonStem",()=>new Ln(.03,.05,.14,6)),$e(7029795,t,s,{rough:.86,flat:!0}));o.position.set(0,.82,0),o.scale.set(1.35,1.45,1.35);const a=new H(ue("melonLeaf",()=>new Ze(.09,8,6)),$e(3120708,t,s,{rough:.6,flat:!0}));a.scale.set(1.7,.28,.85),a.position.set(.12,.8,.02),a.rotation.z=-.8,n.add(r,o,a)}else if(i==="kettlebell"){const r=$e(2764339,t,s,{metal:.62,rough:.38,flat:!1}),o=new H(ue("kbBall",()=>new Ze(.32,18,14)),r);o.position.y=.32,o.castShadow=!0;const a=new H(ue("kbHandle",()=>new je(.17,.042,8,18,Math.PI)),r);a.position.y=.6,n.add(o,a)}else if(i==="duck"){const r=$e(16762967,t,s,{rough:.48,metal:.04,flat:!1}),o=$e(16742912,t,s,{rough:.4,metal:.08,flat:!1}),a=$e(1315860,t,s,{rough:.35,metal:.15,flat:!1}),l=new H(ue("duckBody",()=>new Ze(.22,22,16)),r);l.scale.set(1.22,.92,1.42),l.position.set(0,.24,0),l.castShadow=!0;const c=new H(ue("duckTail",()=>new Ze(.1,14,10)),r);c.scale.set(.72,.95,1.15),c.position.set(0,.38,-.3),c.rotation.x=-.7;const h=ue("duckWing",()=>new Ze(.11,12,8)),u=new H(h,r);u.scale.set(1.25,.28,.82),u.position.set(-.27,.27,.02);const d=new H(h,r);d.scale.set(1.25,.28,.82),d.position.set(.27,.27,.02);const f=new H(ue("duckHead",()=>new Ze(.13,18,14)),r);f.position.set(0,.46,.2);const g=new H(ue("duckBeak",()=>new ke(.1,.04,.14)),o);g.position.set(0,.44,.38);const v=ue("duckEye",()=>new Ze(.028,10,8)),m=new H(v,a);m.position.set(-.112,.46,.2);const p=new H(v,a);p.position.set(.112,.46,.2),n.add(l,c,u,d,f,g,m,p)}else if(i==="can"){const o=.42000000000000004,a=$e(14147302,t,s,{metal:.88,rough:.2,flat:!1}),l=$e(16777215,t,s,{map:bv,metal:.22,rough:.4,flat:!1}),c=new H(ue("tinBody",()=>new Ln(.168,.168,o,28)),a);c.position.y=o*.5,c.castShadow=!0;const h=ue("tinSeam",()=>new je(.168,.007,8,28)),u=new H(h,a);u.rotation.x=Math.PI/2,u.position.y=o-.004;const d=new H(h,a);d.rotation.x=Math.PI/2,d.position.y=.004;const f=new H(ue("tinLabel",()=>new Ln(.168+.003,.168+.003,o*.5,28)),l);f.position.y=o*.5,n.add(c,u,d,f)}else{const r=new H(ue("guitarBody",()=>Tv()),$e(13778282,t,s,{rough:.42,metal:.18,flat:!1}));r.castShadow=!0;const o=new H(ue("guitarBoard",()=>new ke(.055,.62,.02)),$e(2760984,t,s,{rough:.55,flat:!0}));o.position.set(0,.78,.05);const a=new H(ue("guitarPickup",()=>new ke(.1,.045,.035)),$e(1447446,t,s,{metal:.4,rough:.4,flat:!0}));a.position.set(.04,.34,.06),n.add(r,o,a)}return Av(n,t,s,e)}function Yr(i,t){var c,h;const e=dn(i),n=(e==null?void 0:e.id)??"watermelon";if(n==="watermelon"||n==="kettlebell"||n==="guitar"||n==="duck"||n==="can")return Cv(n,t,(e==null?void 0:e.scale)??1);const s=new ie,r=mu[(e==null?void 0:e.id)??"watermelon"],o=[];if(r.forEach((u,d)=>{const f=new H(zs(u),Vs(u.c,t,u,o));f.position.set(u.p[0],u.p[1],u.p[2]),u.rot&&f.rotation.set(u.rot[0],u.rot[1],u.rot[2]),f.castShadow=d===0,f.receiveShadow=!0,s.add(f)}),t!=="normal"){const u={g:"torus",s:[.46,.018,0],e:(c=fe(t))==null?void 0:c.color},d=new H(zs(u),Vs(16777215,t,u,o));d.name="aura",d.rotation.x=Math.PI/2,d.position.y=.05,d.castShadow=!1,s.add(d)}const a=[];if(t==="galaxy"||t==="cyber")for(let u=0;u<2;u+=1){const d={g:"sphere",s:[.045,0,0],e:(h=fe(t))==null?void 0:h.color},f=new H(zs(d),Vs(16777215,t,d,o));f.castShadow=!1,a.push(f),s.add(f)}const l=(e==null?void 0:e.scale)??1;if(s.scale.setScalar(l),s.userData.baseScale=l,s.userData.fx=t,s.userData.mats=o,s.userData.orbs=a,s.userData.spin=Math.random()*Math.PI*2,t==="diamond"){const u=new te({color:14219263,emissive:8316927,emissiveIntensity:.28,metalness:.12,roughness:.04,transparent:!0,opacity:.3,flatShading:!0,envMapIntensity:1.5});o.push(u);const d=new H(ue("diamondShell",()=>new ro(.46,0)),u);d.position.y=.34,d.castShadow=!1,s.add(d)}return s}function Ts(i,t){const e=i.userData.baseScale,n=Math.min(1,Math.max(0,t)),s=1+(.08-1)*n,r=1+(1.65-1)*n;i.scale.set(e*r,e*s,e*r)}function jc(i,t){const e=i.userData.fx,n=i.userData.mats;if(e==="rainbow"){const o=t*.35%1;for(const a of n)a.emissive.setHSL(o,.9,.42),a.color.setHSL(o,.75,.55)}else if(e==="fire"){const o=.35+Math.sin(t*12)*.25;for(const a of n)a.emissiveIntensity=o}else if(e==="cyber"){const o=.5+Math.sin(t*9)*.35;for(const a of n)a.emissiveIntensity=o}else if(e==="galaxy"){const o=.72+Math.sin(t*.8)*.08;for(const a of n)a.emissive.setHSL(o,.85,.46),a.emissiveIntensity=.4+Math.sin(t*2.2)*.16}const s=i.getObjectByName("aura");s&&(s.rotation.z=t*.9);const r=i.userData.orbs;r&&r.forEach((o,a)=>{const l=t*2.2+a*Math.PI;o.position.set(Math.cos(l)*.48,.42+Math.sin(t*3+a)*.06,Math.sin(l)*.48)})}function Dr(i,t,e){const n=i.userData.spin;i.rotation.y=e>.2?n:n+t*.55}function Rv(i,t){var r;const e=mu[i],n=[],s=(r=fe(t))==null?void 0:r.color;if(t!=="normal"&&s!==void 0&&n.push(s),e){for(const o of e)if(n.includes(o.c)||n.push(o.c),n.length>=4)break}return n.length===0&&n.push(12042444),n}function qi(i){i.removeFromParent();const t=i.userData.mats;t==null||t.forEach(e=>e.dispose())}class Pv extends ll{constructor(){super();const t=new ke;t.deleteAttribute("uv");const e=new te({side:Ue}),n=new te,s=new qr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new H(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new H(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new H(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new H(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new H(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new H(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new H(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new H(t,zi(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new H(t,zi(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new H(t,zi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new H(t,zi(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new H(t,zi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new H(t,zi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function zi(i){const t=new Wn;return t.color.setScalar(i),t}class Lv{constructor(t){E(this,"host");E(this,"renderer");E(this,"scene",new ll);E(this,"camera",new Fe(42,1,.1,140));E(this,"observer");E(this,"geos",new Map);E(this,"mats",new Map);E(this,"beltMap");E(this,"beltMaterial");E(this,"forgeMat");E(this,"floorMat");E(this,"backWallMat");E(this,"wallMat");E(this,"conveyorMat");E(this,"pedestalMat");E(this,"shelfMat");E(this,"studMaps",[]);E(this,"brickMap");E(this,"steelMap");E(this,"hazardMap");E(this,"brickMat");E(this,"steelMat");E(this,"frameMat");E(this,"postMat");E(this,"chromeMat");E(this,"bluedMat");E(this,"knifeMat");E(this,"soleMat");E(this,"axeMat");E(this,"axeEdge");E(this,"fireMat");E(this,"furnaceChimney");E(this,"furnaceDoor");E(this,"plateMats",[]);E(this,"mouths",[]);E(this,"embers",[]);E(this,"pressLook",null);E(this,"furnaceLook",null);E(this,"plateGlow",.08);E(this,"bays",[]);E(this,"scrapGeo");E(this,"scrapMats",new Map);E(this,"holders",{press:{mesh:null,key:""},incoming:{mesh:null,key:""},mover:{mesh:null,key:""},toss:{mesh:null,key:""}});E(this,"beltMeshes",new Map);E(this,"puffs",[]);E(this,"selector");E(this,"flash");E(this,"furnaceLight");E(this,"greenLight");E(this,"sun");E(this,"moverPoint",new L);E(this,"from",new L);E(this,"cartPoint",new L);E(this,"camLocal",new L);E(this,"look",new L(-.2,1.2,.05));E(this,"aspect",1);E(this,"fov",42);E(this,"lastAspect",-1);E(this,"time",0);E(this,"shakeTick",0);E(this,"steamAcc",0);E(this,"cartSig","");E(this,"cartLine",0);E(this,"focusX",An[0]);E(this,"framed",!1);E(this,"nozzle","flat");E(this,"breakGroup",null);E(this,"breakKey","");E(this,"breakSparked",!1);E(this,"chunkGeo",null);E(this,"clipPoint",new L);E(this,"clipNormal",new L);E(this,"clipQuat",new cs);E(this,"dolly",0);E(this,"camBase",new L);E(this,"camClose",new L);E(this,"envMap");E(this,"floats",[]);E(this,"sparks",[]);E(this,"coinBits",[]);this.host=t;const e=Math.min(window.devicePixelRatio||1,2);this.renderer=new nu({antialias:e<1.75,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(e),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=wh,this.renderer.outputColorSpace=ve,this.renderer.toneMapping=Th,this.renderer.toneMappingExposure=1.18,this.renderer.localClippingEnabled=!0,this.renderer.domElement.style.touchAction="none",t.appendChild(this.renderer.domElement);const n=new Ha(this.renderer);this.envMap=n.fromScene(new Pv,.04).texture,this.scene.environment=this.envMap,this.scene.environmentIntensity=1.16,n.dispose(),this.scene.background=new Ut(10474751),this.scene.fog=new al(12969215,48,110),this.beltMap=kv(),this.beltMaterial=new te({map:this.beltMap,roughness:.75,metalness:.05}),this.brickMap=Nv(),this.steelMap=Ov(),this.hazardMap=Fv();const s=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());for(const r of[this.beltMap,this.brickMap,this.steelMap,this.hazardMap])r.anisotropy=s;this.floorMat=this.studMaterial(2078849,Re.floorRepeatX,Re.floorRepeatZ,.72,0),this.pinStudExposure(this.floorMat,"floor-stud-1fb881"),this.backWallMat=this.studMaterial(Re.wallColor,Rl(Re.width),Rl(Re.height),.72,0),this.pinWallSky(this.backWallMat),this.wallMat=new te({color:10136506,roughness:.94,metalness:.02}),this.conveyorMat=this.studMaterial(1402367,10,2.4),this.pedestalMat=this.studMaterial(16054008,.7,.65),this.shelfMat=this.studMaterial(16251130,6,1.2),this.brickMat=new te({map:this.brickMap,roughness:.88,metalness:.02,color:16773866}),this.steelMat=new te({map:this.steelMap,roughness:.32,metalness:.82,color:15199732,envMapIntensity:1.4}),this.frameMat=new te({color:1981023,metalness:.62,roughness:.32,emissive:1255487,emissiveIntensity:.16,envMapIntensity:1.2}),this.postMat=new te({color:2503224,metalness:.55,roughness:.4}),this.chromeMat=new te({color:16054267,metalness:.94,roughness:.12,envMapIntensity:1.85}),this.bluedMat=new te({color:1713712,metalness:.78,roughness:.3,emissive:858922,emissiveIntensity:.1}),this.knifeMat=new te({color:16769154,metalness:.9,roughness:.16,emissive:16739584,emissiveIntensity:1.15,envMapIntensity:1.5}),this.soleMat=new te({color:1316636,metalness:.74,roughness:.32}),this.axeMat=new te({color:3094336,metalness:.85,roughness:.25,envMapIntensity:1.45}),this.axeEdge=new te({color:14147302,metalness:.92,roughness:.16,envMapIntensity:1.6}),this.fireMat=new Wn({color:16738842}),this.furnaceChimney=new te({color:7165516,roughness:.55,metalness:.35}),this.furnaceDoor=new te({color:6047292,roughness:.55,metalness:.45}),this.forgeMat=new te({color:16738858,emissive:16729344,emissiveIntensity:.2,roughness:.45,metalness:.2,flatShading:!0}),this.scrapGeo=new ke(.72,.08,.52),this.flash=new qr(16733491,0,7),this.furnaceLight=new qr(16742972,.2,7),this.greenLight=new qr(3794316,.15,6),this.selector=new H(new je(.48,.035,6,16),this.mat(16764928,.4,.2,16761856,.5)),this.cartPoint.set(nt.cartX,.48,nt.cartZ),this.sun=this.buildLights(),this.buildRoom();for(let r=0;r<pi.length;r+=1)this.bays.push(this.buildBay(r));this.bays[0].root.add(this.selector,this.flash,this.furnaceLight,this.greenLight),this.flash.position.set(0,1.6,.2),this.furnaceLight.position.set(nt.furnaceX,1.4,nt.furnaceZ+.8),this.greenLight.position.set(nt.greenX,.8,nt.greenZ),this.buildSteam(),this.buildSparks(),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(t),this.resize()}update(t,e){var h,u;this.time+=t,this.beltMap.offset.y=(this.beltMap.offset.y-t*.35*e.beltSpeed)%1;const n=Bv(e.activeLine),s=this.bays[n];this.mount(s),this.syncBelt(e,s.root);const r=e.breakKind!=="flat"&&(e.phase==="crushed"||e.phase==="pushing")&&(e.press!==null||e.mover!==null);this.syncHolder(this.holders.press,r?null:e.press,s.root,d=>{const f=Math.min(1,e.pushT);if(e.phase==="eject"){const g=Math.sin(f*Math.PI)*1.7,v=f>.8?(f-.8)/.2:0;d.position.set(sn.lerp(nt.pressX,nt.binX,f),sn.lerp(nt.tableY,nt.binMouthY,f)+g-v*.42,sn.lerp(nt.pressZ,nt.binZ,f)),d.rotation.x=f*3.6,d.rotation.z=-f*2.1}else d.position.set(nt.pressX,nt.tableY,nt.pressZ),d.rotation.x=0,d.rotation.z=0;if(e.press&&(Ts(d,e.breakKind==="axe"?0:e.press.squash),Dr(d,this.time,e.press.squash),e.phase==="eject")){const g=f>.8?(f-.8)/.2:0;d.scale.multiplyScalar(1-g*.55)}}),this.syncHolder(this.holders.incoming,((h=e.incoming)==null?void 0:h.item)??null,s.root,d=>{if(!e.incoming)return;const f=e.incoming.t*e.incoming.t*(3-2*e.incoming.t);d.position.set(sn.lerp(nt.beltX,nt.pressX,f),sn.lerp(nt.beltSurfaceY,nt.tableY,f)+Math.sin(f*Math.PI)*.1,sn.lerp(e.incoming.fromZ,nt.pressZ,f)),Ts(d,0),Dr(d,this.time,0)}),this.syncHolder(this.holders.toss,((u=e.toss)==null?void 0:u.item)??null,s.root,d=>{const f=e.toss;if(!f)return;const g=Math.min(1,Math.max(0,f.t)),v=Math.hypot(nt.binX-f.fromX,nt.binZ-f.fromZ),m=Math.max(.9,Math.min(2.2,v*.72)),p=g>.78?(g-.78)/.22:0;d.position.set(sn.lerp(f.fromX,nt.binX,g),sn.lerp(f.fromY,nt.binMouthY,g)+Math.sin(g*Math.PI)*m-p*.4,sn.lerp(f.fromZ,nt.binZ,g)),Ts(d,0),d.scale.multiplyScalar(1-p*.6),d.rotation.x=g*4.4,d.rotation.z=g*2.6}),this.syncHolder(this.holders.mover,r?null:e.mover,s.root,d=>{this.moverPosition(e.pushT),d.position.copy(this.moverPoint),Ts(d,1),Dr(d,this.time,1)}),this.syncBreak(e,s),e.nozzle!==this.nozzle&&(this.nozzle=e.nozzle),this.bays.forEach((d,f)=>{const g=e.bays[f];if(!g)return;this.poseBay(d,g,f===n,e.ingots,f===n?e.focus:"none");const v=t*(f===n?2.8*e.beltSpeed:.3);for(const m of d.rollers)m.rotateY(v);if(f!==n)for(const m of d.smokes){const p=m.material;p.opacity=0}}),this.syncCart(s,e.cart,n);const o=e.toss&&e.toss.t>.72?Math.sin((e.toss.t-.72)/.28*Math.PI):0;s.bin.rotation.z=o*.12,s.bin.position.y=o*.04,this.syncCoins(s,e.pendingCoins),this.furnaceLight.intensity=e.furnaceActive?2.4+e.furnaceProgress*3:.15,this.greenLight.intensity=e.pendingCoins>0?1.6+Math.sin(this.time*4)*.4:.12,this.applyLooks(e.pressSkin,e.furnaceSkin);const a=Math.sin(this.time*6),l=this.pressLook==="inferno"||this.pressLook==="cyber"?.7+Math.sin(this.time*(this.pressLook==="inferno"?8:3.2))*.28:0;if(this.bays.forEach((d,f)=>{const g=f===n?e.flash:0;d.plateMat.emissiveIntensity=this.plateGlow+l*.35+g*6.5}),l>0){const d=l,f=this.pressLook==="inferno";this.axeMat.emissiveIntensity=(f?.18:.4)+d*.16,this.axeEdge.emissiveIntensity=(f?1.05:.7)+d*.4,this.knifeMat.emissiveIntensity=(f?1.05:.8)+d*.35,this.soleMat.emissiveIntensity=(f?.4:.28)+d*.24,this.bluedMat.emissiveIntensity=(f?.42:.32)+d*.22}this.furnaceLook==="quantum"?this.forgeMat.emissiveIntensity=1.15+a*.4:this.furnaceLook==="emerald"?this.forgeMat.emissiveIntensity=.55+a*.22:this.forgeMat.emissiveIntensity=e.forgeOn?.85+a*.35:.16;const c=this.furnaceLook==="emerald"?3797130:this.furnaceLook==="quantum"?4839167:16742972;this.furnaceLight.color.set(c),this.flash.intensity=Math.max(e.shake*7,e.flash*16),this.updateSmoke(s,e.furnaceActive),this.updateSteam(t,e.steam),this.updateFx(t),this.frameCamera(t,e.shake,n,e.phase),this.renderer.render(this.scene,this.camera)}resize(){const t=Math.max(1,this.host.clientWidth),e=Math.max(1,this.host.clientHeight);this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,e,!1),this.aspect=t/e}destroy(){var t,e;this.clearBreak(),(t=this.chunkGeo)==null||t.dispose();for(const n of this.bays){const s=n.melt.sprite.material;(e=s.map)==null||e.dispose(),s.dispose()}this.observer.disconnect(),this.renderer.dispose(),this.renderer.domElement.remove(),this.beltMap.dispose(),this.brickMap.dispose(),this.steelMap.dispose(),this.hazardMap.dispose();for(const n of this.studMaps)n.dispose();this.envMap.dispose()}mount(t){const e=t.root;for(const n of[this.selector,this.flash,this.furnaceLight,this.greenLight])n.parent!==e&&e.add(n);for(const n of this.puffs)n.mesh.parent!==e&&e.add(n.mesh)}poseBay(t,e,n,s,r){var h;t.piston.position.y=2.58-e.piston*.82,t.ram.position.x=-1.25+e.pusher*1.2,t.mouth.emissiveIntensity=e.furnaceOn?.85+e.furnace*1.15:.55,t.flat.visible=this.nozzle==="flat",t.axe.visible=this.nozzle==="axe",t.waffle.visible=this.nozzle==="waffle",t.coins.visible=n,t.scrap.visible=n,t.ingots.forEach((u,d)=>{u.visible=s[d]===!0,u.visible&&(u.rotation.y=this.time*.7+d)}),this.placeCart(t,e);const o=e.cartPose==="dump"?Math.sin(Math.min(1,e.cartT)*Math.PI):e.cartPose==="go"&&e.cartT>.82?(e.cartT-.82)/.18:0;t.door.rotation.x=-o*1.15,t.fires.forEach((u,d)=>{const f=e.furnaceOn?.8+Math.sin(this.time*8+d)*.22:.15;u.scale.setScalar(f)}),t.needle.rotation.z=-.85+e.needle*1.7;const a=1+Math.sin(this.time*5)*(r==="furnace"?.18:.08);this.paintMelt(t,e);const l=n&&(r==="furnace"||e.cartPose!=="idle");t.pressRing.visible=n&&r==="crush",t.pressRing.scale.setScalar(t.pressRing.visible?a:1),t.furnaceRing.visible=l,t.furnaceRing.scale.setScalar(l?a:1);const c=t.scrap.children.length>0||e.cartPose!=="idle";if(t.cartRing.visible=n&&r==="furnace"&&c,t.cartRing.scale.setScalar(t.cartRing.visible?a:1),((h=t.shadowers[0])==null?void 0:h.castShadow)!==n)for(const u of t.shadowers)u.castShadow=n}syncBelt(t,e){const n=new Set;let s=null;for(const r of t.belt){n.add(r.uid);const o=`${r.itemId}:${r.mutation}`;let a=this.beltMeshes.get(r.uid);(!a||a.userData.key!==o)&&(a&&qi(a),a=Yr(r.itemId,r.mutation),a.userData.key=o,this.beltMeshes.set(r.uid,a)),a.parent!==e&&e.add(a),a.position.set(nt.beltX,nt.beltSurfaceY,r.z),Ts(a,0),Dr(a,this.time,0),jc(a,this.time),r.selected&&(s=a)}for(const[r,o]of this.beltMeshes)n.has(r)||(qi(o),this.beltMeshes.delete(r));this.selector.visible=s!==null,s&&(this.selector.position.set(s.position.x,nt.beltSurfaceY+.03,s.position.z),this.selector.rotation.x=Math.PI/2,this.selector.scale.setScalar(t.focus==="buy"?1+Math.sin(this.time*5)*.1:1))}syncHolder(t,e,n,s){if(!e){t.mesh&&qi(t.mesh),t.mesh=null,t.key="";return}const r=`${e.itemId}:${e.mutation}`;(!t.mesh||t.key!==r)&&(t.mesh&&qi(t.mesh),t.mesh=Yr(e.itemId,e.mutation),t.key=r),t.mesh.parent!==n&&n.add(t.mesh),s(t.mesh),jc(t.mesh,this.time)}syncBreak(t,e){const n=t.press??t.mover;if(!(t.breakKind!=="flat"&&(t.phase==="crushed"||t.phase==="pushing")&&n!==null)||!n){this.clearBreak();return}const r=`${t.breakKind}:${n.itemId}:${n.mutation}`;if(!this.breakGroup||this.breakKey!==r){this.clearBreak(),this.breakKey=r,this.breakSparked=!1;const l=Yr(n.itemId,n.mutation),c=new ie;if(t.breakKind==="axe"){const h=this.makeHalf(l,-1),u=this.makeHalf(l,1);h.name="half-l",u.name="half-r",c.add(h,u)}else{const h=Rv(n.itemId,n.mutation);this.chunkGeo||(this.chunkGeo=new ke(.16,.16,.16));for(let u=0;u<8;u+=1){const d=h[u%h.length]??12042444,f=new te({color:d,roughness:.42,metalness:.22,emissive:d,emissiveIntensity:.16}),g=new H(this.chunkGeo,f);g.name=`bit-${u}`,g.castShadow=!0,g.scale.setScalar(.72+u%3*.22),c.add(g)}}qi(l),this.breakGroup=c}this.breakGroup.parent!==e.root&&e.root.add(this.breakGroup),this.moverPosition(t.phase==="pushing"?t.pushT:0);const o=this.moverPoint,a=t.breakT;if(t.breakKind==="axe"){const l=this.breakGroup.getObjectByName("half-l"),c=this.breakGroup.getObjectByName("half-r");if(!l||!c)return;const h=.12+a*.78,u=Math.sin(Math.min(1,a)*Math.PI)*.24,d=a+(t.phase==="pushing"?t.pushT*1.5:0);l.position.set(o.x-h,o.y+u,o.z),c.position.set(o.x+h,o.y+u,o.z),l.rotation.set(d*.45,0,d*1.2),c.rotation.set(-d*.4,0,-d*1.25),this.placeClip(l,-1),this.placeClip(c,1),!this.breakSparked&&a>.02&&(this.breakSparked=!0,this.spawnCutSparks(e));return}this.breakGroup.children.forEach((l,c)=>{const h=c/8*Math.PI*2+.35,u=.22+a*(.72+c%3*.16),d=Math.sin(Math.min(1,a)*Math.PI)*(.28+c%4*.06)+a*.08;l.position.set(o.x+Math.cos(h)*u,o.y+.12+d,o.z+Math.sin(h)*u*.85),l.rotation.set(a*(2.4+c*.3),a*(1.6+c*.2),a*.9)})}makeHalf(t,e){const n=t.userData;t.userData={};const s=t.clone(!0);t.userData=n;const r=new Hn(new L(e,0,0),0);s.traverse(a=>{if(!(a instanceof H))return;const c=(Array.isArray(a.material)?a.material:[a.material]).map(h=>{const u=h.clone();return u.clippingPlanes=[r],u.clipShadows=!0,u});a.material=c.length===1?c[0]:c});const o=new ie;return o.add(s),o.userData.plane=r,o}placeClip(t,e){const n=t.userData.plane;n&&(t.updateWorldMatrix(!0,!1),t.getWorldPosition(this.clipPoint),t.getWorldQuaternion(this.clipQuat),this.clipNormal.set(e,0,0).applyQuaternion(this.clipQuat),n.normal.copy(this.clipNormal),n.constant=-this.clipNormal.dot(this.clipPoint))}spawnCutSparks(t){const e=[16774864,16769354,16777215,16756768,14148334];let n=16;for(const s of this.sparks){if(s.life>0)continue;s.mesh.parent!==t.root&&t.root.add(s.mesh);const r=s.mesh.material;r.color.setHex(e[n%e.length]??16769354),r.opacity=1,s.life=.38+Math.random()*.28,s.max=s.life,s.rise=!1,s.spin=(Math.random()-.5)*10,s.mesh.scale.setScalar(.08+Math.random()*.08);const o=(Math.random()-.5)*.72;if(s.mesh.position.set(nt.pressX,nt.tableY+.38,nt.pressZ+o),s.v.set((Math.random()-.5)*.7,1.8+Math.random()*1.6,(Math.random()-.5)*.35),s.mesh.visible=!0,n-=1,n<=0)break}}clearBreak(){if(!this.breakGroup){this.breakKey="";return}this.breakGroup.traverse(t=>{if(!(t instanceof H))return;const e=Array.isArray(t.material)?t.material:[t.material];for(const n of e)n.dispose()}),this.breakGroup.removeFromParent(),this.breakGroup=null,this.breakKey=""}moverPosition(t){this.from.set(nt.pressX,nt.tableY,nt.pressZ);const e=t*t*(3-2*t);this.moverPoint.lerpVectors(this.from,this.cartPoint,e),this.moverPoint.y+=Math.sin(e*Math.PI)*.18}syncCart(t,e,n){var r;n!==this.cartLine&&((r=this.bays[this.cartLine])==null||r.scrap.clear(),this.cartSig="",this.cartLine=n);const s=e.join(",");s!==this.cartSig&&(this.cartSig=s,t.scrap.clear(),e.forEach((o,a)=>{var u;const l=((u=fe(o))==null?void 0:u.color)??10066329;let c=this.scrapMats.get(l);c||(c=this.mat(l,.35,.45,l,.55),this.scrapMats.set(l,c));const h=new H(this.scrapGeo,c);h.position.y=.05+a*.07,h.rotation.y=a*.55,h.castShadow=!0,t.scrap.add(h)}))}syncCoins(t,e){const n=e<=0?0:Math.min(5,1+Math.floor(Math.log10(e+1)));t.coins.children.forEach((s,r)=>{s.visible=r<n,s.position.y=.08+r*.07,s.rotation.y=this.time*.8+r})}updateSmoke(t,e){t.smokes.forEach((n,s)=>{const r=(this.time*.28+s*.34)%1;n.position.y=2.78+r*1.35,n.scale.setScalar(.18+r*.5);const o=n.material;o.opacity=(e?.4:.08)*(1-r)})}updateSteam(t,e){if(this.steamAcc+=t,e>.25&&this.steamAcc>.05){this.steamAcc=0;const n=this.puffs.find(s=>s.life<=0);n&&(n.life=.7,n.velocity=.8+Math.random()*.6,n.mesh.position.set((Math.random()-.5)*.4,1.3,(Math.random()-.5)*.4),n.mesh.visible=!0)}for(const n of this.puffs){if(n.life<=0)continue;n.life-=t,n.mesh.position.y+=n.velocity*t;const s=n.mesh.material;s.opacity=Math.max(0,n.life),n.life<=0&&(n.mesh.visible=!1)}}frameCamera(t,e,n,s){const r=An[n]??An[0];this.framed?this.focusX=sn.damp(this.focusX,r,4,Math.max(.001,t)):(this.focusX=r,this.framed=!0);const o=this.aspect<1,a=s==="gauge"||s==="overload"||s==="slam"||s==="crushed";this.dolly=sn.damp(this.dolly,a?1:0,2.6,Math.max(.001,t));let l=42;if(o){const h=fd;this.camBase.set(h.base.x,h.base.y,h.base.z),this.camClose.set(h.close.x,h.close.y,h.close.z),this.look.set(h.look.x,h.look.y,h.look.z),l=h.fov}else this.aspect<1.35?(this.camBase.set(.5,4.7,7.15),this.camClose.set(.12,3.05,4.15),this.look.set(.12,1.38,-.12),l=38):(this.camBase.set(.55,4.85,7.35),this.camClose.set(.1,3.05,4.25),this.look.set(.1,1.4,-.15),l=34);this.camLocal.copy(this.camBase).lerp(this.camClose,this.dolly),(l!==this.fov||Math.abs(this.aspect-this.lastAspect)>.001)&&(this.fov=l,this.lastAspect=this.aspect,this.camera.fov=l,this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix());const c=e*(.5+this.dolly*.28);this.shakeTick+=1,this.camera.position.set(this.focusX+this.camLocal.x+Math.sin(this.shakeTick*1.7)*c,this.camLocal.y+Math.sin(this.shakeTick*2.2)*c*.5,this.camLocal.z+Math.cos(this.shakeTick*1.5)*c),this.camera.lookAt(this.focusX+this.look.x,this.look.y,this.look.z),this.sun.position.set(this.focusX+6,14,5),this.sun.target.position.set(this.focusX,.4,0),this.sun.target.updateMatrixWorld()}buildLights(){this.scene.add(new uu(16774364,7250762,1.22)),this.scene.add(new yv(16777215,.28));const t=new fu(16774884,2.6);return t.position.set(An[0]+6,14,5),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=1,t.shadow.camera.far=42,t.shadow.camera.left=-9,t.shadow.camera.right=9,t.shadow.camera.top=10,t.shadow.camera.bottom=-10,t.shadow.bias=-4e-4,t.shadow.radius=2,t.target.position.set(An[0],.4,0),this.scene.add(t,t.target),t}buildRoom(){const t=new H(this.box(Re.width,Re.slab,Re.depth),this.floorMat);t.position.set(0,-.46/2,4.2),t.receiveShadow=!0,this.scene.add(t);const e=new H(this.box(Re.width,Re.height,Re.slab),this.backWallMat);e.position.set(0,Re.height/2,-8.15),e.receiveShadow=!0,this.scene.add(e);for(const s of[-42.1,42.1]){const r=new H(this.box(Re.slab,Re.height,26),this.wallMat);r.position.set(s,5.25,3.6),r.receiveShadow=!0,this.scene.add(r)}const n=new H(this.box(84,.4,28),this.studMaterial(16769354,40,16));n.position.set(0,10.4,4.2),this.scene.add(n);for(const s of An){const r=new H(this.box(2.4,1.5,.08),this.mat(12576767,.12,.2,9426175,.45));r.position.set(s,6.4,-7.88),this.scene.add(r)}}buildBay(t){var xt;const e=new ie;e.position.x=An[t]??0,this.scene.add(e);const n=((xt=pi[t])==null?void 0:xt.plate)??15909197,s=this.studMaterial(n,3.4,2.8),r=new H(this.box(2.15,.05,1.9),this.mat(n,.34,.18));r.position.set(0,.36,0),r.receiveShadow=!0,e.add(r);const o=new H(this.box(1.8,.04,1.35),this.mat(4050566,.8,.04));o.position.set(nt.greenX,.02,nt.greenZ),o.receiveShadow=!0,e.add(o);const a=new ie,l=new te({color:16777215,map:this.hazardMap,roughness:.38,metalness:.22,emissive:16774354,emissiveIntensity:.12}),c=new ie,h=new H(this.cyl(.66,.66,.08,36),this.soleMat);h.position.y=-.66;const u=new H(this.cyl(.56,.56,.34,36),l);u.position.y=-.45;const d=new H(this.cyl(.15,.17,.2,16),this.mat(14015974,.24,.82));d.position.y=-.16,h.castShadow=!0,u.castShadow=!0,c.add(h,u,d),this.plateMats.push(l);const f=this.makeAxe(),g=this.makeWaffle();f.visible=!1,g.visible=!1;const v=new H(this.cyl(.1,.1,2.08,16),this.steelMat);v.position.y=.9,v.castShadow=!0,a.add(v,c,f,g),a.position.y=2.58;const m=[],p=new H(this.round(2.7,.32,2.25),s);p.position.y=.18,p.receiveShadow=!0;const b=new H(this.round(2.05,.22,1.75),this.mat(10134445,.28,.72));b.position.y=.86,b.receiveShadow=!0,m.push(p,b,h,u),e.add(p,b,a);for(const tt of[-.86,.86]){const yt=new H(this.cyl(.12,.14,3.85,16),this.frameMat);yt.position.set(tt,2.62,0),yt.castShadow=!0,e.add(yt)}const M=new H(this.box(2.15,.3,1.05),this.frameMat);M.position.y=4.62,e.add(M);const _=new H(this.cyl(.32,.32,2.35,20),this.frameMat);_.position.y=3.68,_.castShadow=!0,e.add(_);for(const tt of[-1.12,1.12]){const yt=new H(this.box(.16,3.7,.2),this.postMat);yt.position.set(tt,2.35,-.2),e.add(yt)}const D=this.buildConveyor(e),C=new ie,P=new H(this.box(.18,.42,.62),this.mat(15883306,.5,.2));P.position.set(.28,.05,0),C.add(P),C.position.set(-1.15,1.12,0),e.add(C),this.buildRails(e);const I=this.buildCart(m),w=this.buildGauge(e),y=this.buildBin(e,m);e.add(I.cart);const R=new ie;R.position.set(nt.furnaceX,0,nt.furnaceZ);const B=new H(this.round(1.55,1.7,1.25),this.brickMat);B.position.y=.9,B.receiveShadow=!0,m.push(B),R.add(B);const k=new H(this.box(1.38,.16,1.08),this.brickMat);k.position.set(0,.55,.05),R.add(k);const X=new te({color:1708558,roughness:.9,metalness:.1,emissive:16738858,emissiveIntensity:.12,flatShading:!0}),$=new H(this.box(.7,.55,.08),X);$.position.set(0,.78,.64),R.add($);const W=new H(this.sphere(.12),this.forgeMat);W.position.set(0,.62,.15),R.add(W),this.embers.push(W),this.mouths.push(X);const j=new ie;j.position.set(0,1.08,.72);const G=new H(this.box(.74,.52,.06),this.furnaceDoor);G.position.y=-.26,j.add(G);const ht=this.mat(3945776,.42,.82),mt=new H(this.box(.08,.07,.06),ht);mt.position.set(.24,-.24,.05);const Mt=new H(this.cyl(.045,.045,.22,10),this.steelMat);Mt.rotation.z=Math.PI/2,Mt.position.set(.24,-.24,.1),j.add(mt,Mt),R.add(j);const Ft=new ie,Zt=[[0,1.14,.78,.98,.09,.1],[0,.5,.78,.98,.09,.1],[-.46,.82,.78,.09,.74,.1],[.46,.82,.78,.09,.74,.1]];for(const[tt,yt,ft,T,x,F]of Zt){const Y=new H(this.box(T,x,F),ht);Y.position.set(tt,yt,ft),Ft.add(Y)}R.add(Ft);const K=new te({color:16757082,emissive:16738834,emissiveIntensity:1.6,roughness:.35,metalness:.05});this.mouths.push(K);const ot=new H(this.box(.66,.09,.06),K);ot.position.set(0,.6,.9),R.add(ot);const bt=[];for(let tt=0;tt<3;tt+=1){const yt=new H(this.cyl(.06+tt*.03,.16,.34,6),this.fireMat);yt.position.set((tt-1)*.16,.58,.18),R.add(yt),bt.push(yt)}const at=new ie;at.position.set(.35,2.05,-.05);const It=new H(this.tube(.3,.2,1.05,20),this.furnaceChimney),Ot=new H(this.cyl(.19,.17,.72,20),this.mat(460293,1,0));Ot.position.y=-.22;const Dt=new H(this.tube(.36,.19,.1,20),this.steelMat);Dt.position.y=.52;const Xt=new H(this.cyl(.19,.19,.04,20),this.mat(328707,1,0));Xt.position.y=.4,at.add(It,Ot,Dt,Xt),R.add(at);const J=[];for(let tt=0;tt<3;tt+=1){const yt=new Wn({color:14147046,transparent:!0,opacity:.08}),ft=new H(this.sphere(.18),yt);ft.position.set(.35,2.72,-.15),R.add(ft),J.push(ft)}e.add(R);const st=this.buildHighlights(e,I.cart),A=new ie;A.position.set(nt.greenX,.05,nt.greenZ);const Tt=this.mat(16766042,.35,.65,16761095,.25);for(let tt=0;tt<5;tt+=1){const yt=new H(this.cyl(.16,.16,.05,8),Tt);yt.position.set(tt%2*.12-.06,.08,tt%3*.08),yt.visible=!1,A.add(yt)}e.add(A);const it=this.buildHall(e);if(t!==0)for(const tt of m)tt.castShadow=!1;else for(const tt of m)tt.castShadow=!0;return{root:e,piston:a,flat:c,axe:f,waffle:g,ram:C,scrap:I.scrap,coins:A,smokes:J,ingots:it,shadowers:m,mouth:X,cart:I.cart,bed:I.bed,wheels:I.wheels,door:j,fires:bt,rollers:D,pressRing:st.pressRing,furnaceRing:st.furnaceRing,cartRing:st.cartRing,plateMat:l,needle:w,bin:y,melt:this.buildMelt(e)}}buildMelt(t){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");if(!n)throw new Error("melt");const s=new os(e);s.colorSpace=ve;const r=new Wa({map:s,transparent:!0,depthTest:!1,depthWrite:!1}),o=new Oc(r);return o.position.set(nt.furnaceX,2.2,nt.furnaceZ+.85),o.scale.set(1.25,1.25,1),o.renderOrder=12,o.visible=!1,t.add(o),{sprite:o,canvas:e,ctx:n,texture:s,key:""}}paintMelt(t,e){const n=e.furnaceOn&&e.furnaceLeft>.05,s=this.aspect<1;if(t.melt.sprite.position.set(nt.furnaceX+(s?-.7:0),s?1.72:2.2,nt.furnaceZ+(s?1.25:.85)),t.melt.sprite.scale.set(s?.92:1.25,s?.92:1.25,1),t.melt.sprite.visible=n,!n)return;const r=Math.max(0,Math.ceil(e.furnaceLeft)),o=Math.round(e.furnace*40),a=document.documentElement.lang==="en"?"en":"ru",l=`${r}|${o}|${a}`;if(l===t.melt.key)return;t.melt.key=l;const c=t.melt.ctx;c.clearRect(0,0,256,256),c.beginPath(),c.arc(128,108,86,0,Math.PI*2),c.fillStyle="rgba(18, 12, 8, 0.9)",c.fill(),c.lineWidth=16,c.strokeStyle="#3a2c24",c.stroke();const h=1-Math.min(1,Math.max(0,e.furnace));c.beginPath(),c.strokeStyle="#ff9a1f",c.lineCap="round",c.arc(128,108,86,-Math.PI/2,-Math.PI/2+Math.PI*2*h),c.stroke();const u=`${r}${a==="en"?"s":"с"}`;c.font="900 68px Trebuchet MS, sans-serif",c.textAlign="center",c.textBaseline="middle",c.lineWidth=8,c.strokeStyle="#1a1008",c.strokeText(u,128,108),c.fillStyle="#fff6d2",c.fillText(u,128,108),t.melt.texture.needsUpdate=!0}buildConveyor(t){const e=nt.beltToZ-nt.beltFromZ,n=(nt.beltToZ+nt.beltFromZ)/2,s=new H(this.box(1.28,.24,e),this.conveyorMat);s.position.set(nt.beltX,.42,n),s.receiveShadow=!0,t.add(s);const r=new H(this.box(.92,.05,e-.15),this.beltMaterial);r.position.set(nt.beltX,nt.beltSurfaceY-.02,n),r.receiveShadow=!0,t.add(r);for(const l of[-.58,.58]){const c=new H(this.box(.08,.22,e),this.mat(15909197,.45,.28));c.position.set(nt.beltX+l,.84,n),t.add(c)}const o=[],a=this.mat(10134445,.32,.62);for(let l=nt.beltFromZ+.25;l<=nt.beltToZ-.15;l+=.62){const c=new ie;c.rotation.z=Math.PI/2,c.position.set(nt.beltX,.58,l),c.add(new H(this.cyl(.07,.07,.98,8),a)),t.add(c),o.push(c)}for(const l of[nt.beltFromZ+.4,n,nt.beltToZ-.4])for(const c of[-.48,.48]){const h=new H(this.box(.12,.5,.12),this.conveyorMat);h.position.set(nt.beltX+c,.24,l),t.add(h)}return o}buildHall(t){const e=new H(this.box(2.6,.14,.48),this.shelfMat);e.position.set(0,1.02,-5.9),t.add(e);const n=[];for(let s=0;s<we.length;s+=1){const r=we[s],o=new ie;o.position.set(-.9+s*.3,1.08,-5.9);const a=new H(this.box(.24,.18,.22),this.pedestalMat);a.position.y=.08;const l=new H(this.box(.14,.08,.1),this.mat(r.color,.32,.62,r.color,.75));l.position.y=.2,l.visible=!1,o.add(a,l),t.add(o),n.push(l)}return n}makeAxe(){const t=new ie,e=-.06,n=-.72,s=.36,r=new ks;r.moveTo(-s,e),r.lineTo(s,e),r.lineTo(.018,n),r.lineTo(-.018,n),r.closePath();const o=new Qi(r,{depth:.18,bevelEnabled:!0,bevelThickness:.01,bevelSize:.008,bevelSegments:1,curveSegments:1});o.translate(0,0,-.09);const a=new H(o,this.axeMat);a.castShadow=!0;const l=new ks;l.moveTo(-.14,n+.11),l.lineTo(.14,n+.11),l.lineTo(0,n-.045),l.closePath();const c=new Qi(l,{depth:.2,bevelEnabled:!1,curveSegments:1});c.translate(0,0,-.1);const h=new H(c,this.axeEdge),u=new H(this.cyl(.11,.13,.26,16),this.axeMat);return u.position.y=.04,t.add(u,a,h),t}makeWaffle(){const t=new ie,e=-.7,n=.92,s=.16,r=new H(this.round(1.02,.1,1.02),this.bluedMat);r.position.y=e+s+.05,r.castShadow=!0,t.add(r);const o=new H(this.cyl(.16,.2,.36,16),this.bluedMat);o.position.y=e+s+.1+.18,t.add(o);for(let c=0;c<4;c+=1){const h=-.36+c*.24,u=new H(this.box(.07,.07,n),this.bluedMat);u.position.set(h,e+.115,0);const d=new H(this.box(.045,.07,n),this.knifeMat);d.position.set(h,e+.035,0);const f=new H(this.box(n,.07,.07),this.bluedMat);f.position.set(0,e+.125,h);const g=new H(this.box(n,.07,.045),this.knifeMat);g.position.set(0,e+.035,h),t.add(u,d,f,g)}const a=this.box(n+.08,.07,.05);for(const c of[-.48,.48]){const h=new H(a,this.knifeMat);h.position.set(0,e+.035,c),t.add(h)}const l=this.box(.05,.07,n+.08);for(const c of[-.48,.48]){const h=new H(l,this.knifeMat);h.position.set(c,e+.035,0),t.add(h)}return t}buildSteam(){const t=this.bays[0].root;for(let e=0;e<8;e+=1){const n=new Wn({color:16054267,transparent:!0,opacity:0}),s=new H(this.sphere(.12),n);s.visible=!1,t.add(s),this.puffs.push({mesh:s,life:0,velocity:1})}}buildCart(t){const e=new ie,n=new ie;n.position.y=.28;const s=this.mat(12868650,.55,.28),r=this.mat(9255702,.48,.35),o=new H(this.box(.98,.08,.84),s);o.position.y=.05,o.castShadow=!0,o.receiveShadow=!0,t.push(o),n.add(o);const a=.46,l=.1,c=.78,h=.64,u=h+l*2,d=this.box(l,a,u),f=this.box(c,a,l),g=(M,_,D)=>{const C=new H(D,s);C.position.set(M,.08+a*.5,_),C.castShadow=!0,n.add(C)};g(-.44,0,d),g(c*.5+l*.5,0,d),g(0,-.37,f),g(0,h*.5+l*.5,f);for(const M of[-.44,c*.5+l*.5]){const _=new H(this.box(l+.03,.07,h*.72),r);_.position.set(M,.08+a*.62,0),n.add(_)}const v=new ie;v.position.y=.1,n.add(v),e.add(n);const m=[],p=this.mat(2237998,.55,.4),b=this.mat(14015459,.28,.75);for(const M of[-.38,.38])for(const _ of[-.24,.24]){const D=new ie;D.position.set(M,.14,_);const C=new H(this.cyl(.13,.13,.08,8),p);C.rotation.z=Math.PI/2;const P=new H(this.cyl(.05,.05,.09,6),b);P.rotation.z=Math.PI/2,D.add(C,P),e.add(D),m.push(D)}return{cart:e,bed:n,wheels:m,scrap:v}}buildRails(t){const e=this.mat(12042444,.28,.78),n=this.mat(7031346,.88,.04),s=this.box(.78,.06,.14);let r=0;for(let c=1;c<de.length;c+=1)r+=Math.ceil(Math.hypot(de[c][0]-de[c-1][0],de[c][1]-de[c-1][1])/.55)+2;const o=new B_(s,n,r),a=new xe;let l=0;for(let c=1;c<de.length;c+=1){const h=de[c-1][0],u=de[c-1][1],d=de[c][0],f=de[c][1],g=Math.hypot(d-h,f-u),v=Math.atan2(d-h,f-u),m=Math.max(1,Math.floor(g/.55));for(let b=0;b<=m&&l<r;b+=1){const M=b/m;a.position.set(h+(d-h)*M,.04,u+(f-u)*M),a.rotation.set(0,v,0),a.scale.set(1,1,1),a.updateMatrix(),o.setMatrixAt(l,a.matrix),l+=1}for(const b of[-.18,.18]){const M=new H(this.box(.07,.05,Math.max(.4,g+.36)),e),_=Math.cos(v)*b,D=-Math.sin(v)*b;M.position.set((h+d)/2+_,.09,(u+f)/2+D),M.rotation.y=v,t.add(M)}const p=new H(this.box(.46,.05,.46),e);p.position.set(d,.09,f),t.add(p)}o.count=l,o.instanceMatrix.needsUpdate=!0,t.add(o)}buildGauge(t){const e=new ie;e.position.set(.86,2.35,.22);const n=new te({color:16183782,roughness:.38,metalness:.18,envMapIntensity:1.1}),s=new H(this.cyl(.15,.15,.03,28),n);s.rotation.x=Math.PI/2;const r=new H(new je(.15,.026,8,28),this.chromeMat),o=new ie,a=new H(this.box(.11,.016,.012),this.mat(14826290,.32,.35));a.position.set(.04,0,.02),o.add(a),o.position.z=.02;const l=new H(this.cyl(.028,.028,.02,12),this.chromeMat);l.rotation.x=Math.PI/2,l.position.z=.03;for(const c of[-1.05,-.45,.15,.75]){const h=new H(this.box(.03,.01,.008),this.postMat);h.position.set(Math.cos(c)*.1,Math.sin(c)*.1,.02),h.rotation.z=c,e.add(h)}return e.add(s,r,l,o),t.add(e),o}buildBin(t,e){const n=new ie;n.position.set(nt.binX,0,nt.binZ);const s=new te({color:2067020,roughness:.32,metalness:.12,envMapIntensity:1.15}),r=new te({color:1056792,roughness:.7,metalness:.08}),o=new H(new Ln(.46,.34,.78,20),s);o.position.y=.42,o.castShadow=!0,o.receiveShadow=!0,e.push(o);const a=new H(new je(.46,.045,8,24),this.chromeMat);a.rotation.x=Math.PI/2,a.position.y=.8;const l=new H(new Ln(.38,.32,.16,20),r);l.position.y=.74;const c=new H(this.cyl(.16,.16,.02,20),this.mat(16764928,.35,.2));c.rotation.x=Math.PI/2,c.position.set(0,.42,.35);const h=new H(new Zs(.22,.22),Uv());h.position.set(0,.42,.37);for(const u of[-.4,.4]){const d=new H(new je(.1,.02,6,12,Math.PI),this.chromeMat);d.rotation.y=Math.PI/2,d.position.set(u,.62,0),n.add(d)}return n.add(o,a,l,c,h),t.add(n),n}buildHighlights(t,e){const n=new H(new je(1.2,.04,6,24),this.mat(16769354,.3,.25,16761856,.9));n.rotation.x=Math.PI/2,n.position.y=.1,n.visible=!1;const s=new H(new je(.95,.04,6,20),this.mat(16751164,.35,.2,16738842,.75));s.rotation.x=Math.PI/2,s.position.set(nt.furnaceX,.1,nt.furnaceZ),s.visible=!1;const r=new H(new je(.62,.035,6,16),this.mat(16769354,.3,.2,16761856,.85));return r.rotation.x=Math.PI/2,r.position.y=.7,r.visible=!1,e.add(r),t.add(n,s),{pressRing:n,furnaceRing:s,cartRing:r}}placeCart(t,e){const n=e.cartPose==="idle"?0:e.cartPose==="back"?1-e.cartT:e.cartPose==="dump"?1:e.cartT,s=Pl(n),r=Pl(Math.min(1,n+.015));t.cart.position.set(s.x,0,s.z);const o=r.x-s.x,a=r.z-s.z;o*o+a*a>1e-5&&(t.cart.rotation.y=Math.atan2(o,a)),t.bed.rotation.x=e.cartPose==="dump"?Math.sin(Math.min(1,e.cartT)*Math.PI)*1.05:0;const l=n*24;for(const c of t.wheels)c.rotation.x=l}pop(t,e){const n=this.bays[this.cartLine]??this.bays[0];!n||t<=0||(this.spawnFloat(n,`+${be(t)}`,"#3dde84",2.15,.15,.35),e&&this.spawnFloat(n,"SWEET SPOT!","#fff6d0",2.7,.15,.35))}crushFx(t,e,n,s){var o;const r=this.bays[this.cartLine]??this.bays[0];r&&(t==="squish"?this.spawnBits(r,Iv(n),s?14:10,!1,.16):t==="metal"?this.spawnBits(r,[16773544,16756768,16738834,16769354],s?16:12,!1,.07):this.spawnBits(r,[16054267,14015976,12043476],s?12:8,!1,.09),e!=="normal"&&this.spawnBits(r,[((o=fe(e))==null?void 0:o.color)??16777215,16777215],8,!0,.14),s&&this.spawnBits(r,[16774864,16769354,16777215],8,!1,.08))}fountain(t){const e=this.bays[this.cartLine]??this.bays[0];if(!e||t<=0)return;this.spawnFloat(e,`+${be(t)}`,"#ffe082",2.35,nt.furnaceX,nt.furnaceZ+.15);let n=10;for(const s of this.coinBits)if(!(s.life>0)&&(s.mesh.parent!==e.root&&e.root.add(s.mesh),s.life=.95,s.mesh.visible=!0,s.mesh.position.set(nt.furnaceX+(Math.random()-.5)*.35,1.2,nt.furnaceZ+.4),s.v.set((Math.random()-.5)*2.6,3.2+Math.random()*1.6,(Math.random()-.5)*2.6),n-=1,n<=0))break}spawnFloat(t,e,n,s,r,o){const a=document.createElement("canvas");a.width=256,a.height=64;const l=a.getContext("2d");if(!l)return;l.font="700 34px Trebuchet MS, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillStyle=n,l.fillText(e,128,32);const c=new os(a);c.colorSpace=ve;const h=new Wa({map:c,transparent:!0,depthTest:!1}),u=new Oc(h);u.position.set(r,s,o),u.scale.set(1.8,.45,1),t.root.add(u),this.floats.push({sprite:u,life:1.15})}buildSparks(){const t=this.box(.08,.08,.08),e=this.sphere(.08);for(let s=0;s<40;s+=1){const r=new Wn({color:16777215,transparent:!0,opacity:1}),o=new H(s%2===0?e:t,r);o.visible=!1,this.bays[0].root.add(o),this.sparks.push({mesh:o,life:0,max:1,v:new L,spin:0,rise:!1})}const n=this.cyl(.09,.09,.028,8);for(let s=0;s<12;s+=1){const r=new H(n,this.mat(16766042,.28,.72,16761095,.45));r.visible=!1,this.bays[0].root.add(r),this.coinBits.push({mesh:r,life:0,v:new L})}}spawnBits(t,e,n,s,r){let o=n;for(const a of this.sparks){if(a.life>0)continue;a.mesh.parent!==t.root&&t.root.add(a.mesh);const l=e[Math.floor(Math.random()*e.length)]??16777215,c=a.mesh.material;c.color.setHex(l),c.opacity=1,a.life=.42+Math.random()*.32,a.max=a.life,a.rise=s,a.spin=(Math.random()-.5)*9,a.mesh.scale.setScalar(r*(.75+Math.random())),a.mesh.position.set((Math.random()-.5)*.7,1.12+Math.random()*.15,(Math.random()-.5)*.7);const h=s?1.5:3.6;if(a.v.set((Math.random()-.5)*h,(s?1.3:2.3)+Math.random()*2.1,(Math.random()-.5)*h),a.mesh.visible=!0,o-=1,o<=0)break}}updateFx(t){var e;for(let n=this.floats.length-1;n>=0;n-=1){const s=this.floats[n];s.life-=t,s.sprite.position.y+=t*.75;const r=s.sprite.material;r.opacity=Math.max(0,s.life),s.life<=0&&((e=r.map)==null||e.dispose(),r.dispose(),s.sprite.removeFromParent(),this.floats.splice(n,1))}for(const n of this.sparks){if(n.life<=0)continue;n.life-=t,n.mesh.position.addScaledVector(n.v,t),n.v.y-=t*(n.rise?.35:6.5),n.mesh.rotation.x+=n.spin*t;const s=n.mesh.material;s.opacity=Math.max(0,n.life/n.max),n.mesh.visible=n.life>0}for(const n of this.coinBits)n.life<=0||(n.life-=t,n.mesh.position.addScaledVector(n.v,t),n.v.y-=t*7.5,n.mesh.rotation.x+=t*9,n.mesh.visible=n.life>0)}box(t,e,n){return this.geo(`b${t}_${e}_${n}`,()=>new ke(t,e,n))}cyl(t,e,n,s){return this.geo(`c${t}_${e}_${n}_${s}`,()=>new Ln(t,e,n,s))}tube(t,e,n,s){return this.geo(`tube${t}_${e}_${n}_${s}`,()=>{const r=new ks;r.absarc(0,0,t,0,Math.PI*2,!1);const o=new Ws;o.absarc(0,0,e,0,Math.PI*2,!0),r.holes.push(o);const a=new Qi(r,{depth:n,bevelEnabled:!1,curveSegments:s,steps:1});return a.rotateX(-Math.PI/2),a.translate(0,-n/2,0),a})}sphere(t){return this.geo(`s${t}`,()=>new Ze(t,10,8))}round(t,e,n){const s=Math.min(t,e,n)*.16;return this.geo(`r${t}_${e}_${n}`,()=>new pu(t,e,n,2,s))}geo(t,e){let n=this.geos.get(t);return n||(n=e(),this.geos.set(t,n)),n}pinStudExposure(t,e){t.envMapIntensity=.08,t.customProgramCacheKey=()=>e,t.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= 0.2;
        reflectedLight.indirectDiffuse *= 0.2;`)}}pinWallSky(t){t.envMapIntensity=.08,t.customProgramCacheKey=()=>"wall-stud-9ad1ea",t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= 0.24;
        reflectedLight.indirectDiffuse *= 0.24;
        {
          vec3 studLit = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
          float studLuma = max(dot(studLit, vec3(0.299, 0.587, 0.114)), 1e-4);
          float albedoLuma = max(dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)), 1e-4);
          vec3 studSky = diffuseColor.rgb * (studLuma / albedoLuma);
          studLit = mix(studLit, studSky, 0.86);
          reflectedLight.directDiffuse = studLit;
          reflectedLight.indirectDiffuse = vec3(0.0);
        }`)}}studMaterial(t,e,n,s=.3,r=.08){const o=Dv(t);return o.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),o.repeat.set(e,n),this.studMaps.push(o),new te({map:o,roughness:s,metalness:r,envMapIntensity:r>.05?1.2:.55})}applyLooks(t,e){t!==this.pressLook&&(this.pressLook=t,this.paintPress(t)),e!==this.furnaceLook&&(this.furnaceLook=e,this.paintFurnace(e))}paintPress(t){const e=t==="stock",n=t==="gold",s=t==="cyber";this.plateGlow=e?.08:n?.22:s?.55:.7;for(const r of this.plateMats)r.map=e?this.hazardMap:null,r.color.set(e?16777215:n?16176490:s?1712688:6953484),r.emissive.set(e?16774354:n?16761095:s?4114175:16738842),r.metalness=n?.88:s?.55:e?.22:.4,r.roughness=n?.16:s?.34:e?.38:.42,r.needsUpdate=!0;this.soleMat.color.set(e?1316636:n?14726218:s?1054752:2755592),this.soleMat.emissive.set(e?0:n?9069584:s?8015359:16731392),this.soleMat.emissiveIntensity=e?0:n?.15:s?.35:.45,this.soleMat.metalness=n?.9:t==="inferno"?.55:.74,this.soleMat.roughness=n?.16:.3,this.axeMat.color.set(e?3094336:n?15778122:s?1449e3:3806224),this.axeMat.emissive.set(e?0:n?9069586:s?2772223:16726536),this.axeMat.emissiveIntensity=e?0:n?.16:s?.4:.18,this.axeMat.metalness=e?.85:n?.92:.7,this.axeMat.roughness=e?.25:n?.16:.3,this.axeEdge.color.set(e?16054267:n?16773570:s?12055807:16774098),this.axeEdge.emissive.set(e?12043216:n?16766314:s?4843519:16773552),this.axeEdge.emissiveIntensity=e?.15:n?.25:s?.85:1.35,this.axeEdge.envMapIntensity=e?.45:1.2,this.axeEdge.metalness=.92,this.axeEdge.roughness=e?.16:.14,this.bluedMat.color.set(e?1713712:n?15251530:s?1316896:4854284),this.bluedMat.emissive.set(e?858922:n?9069586:s?5913855:16726784),this.bluedMat.emissiveIntensity=e?.1:n?.16:s?.4:.48,this.bluedMat.metalness=n?.9:e?.78:.62,this.bluedMat.roughness=n?.16:.3,this.knifeMat.color.set(e?16769154:n?16774084:s?14141695:16765600),this.knifeMat.emissive.set(e?16739584:n?16761095:s?11766015:16731392),this.knifeMat.emissiveIntensity=e?1.15:n?.35:s?.95:1.2,this.knifeMat.metalness=.9,this.knifeMat.roughness=n?.14:.16}paintFurnace(t){const e=t==="brick",n=t==="emerald";this.brickMat.map=e?this.brickMap:null,this.brickMat.color.set(e?16773866:n?2002778:2758760),this.brickMat.emissive.set(e?0:n?875058:6966783),this.brickMat.emissiveIntensity=e?0:n?.28:.62,this.brickMat.metalness=e?.02:n?.38:.64,this.brickMat.roughness=e?.88:n?.38:.28,this.brickMat.needsUpdate=!0,this.fireMat.color.set(e?16738842:n?3797130:4839167),this.forgeMat.color.set(e?16738858:n?1900410:8019199),this.forgeMat.emissive.set(e?16729344:n?1362026:4114175),this.furnaceChimney.color.set(e?7165516:n?1338178:3811960),this.furnaceChimney.emissive.set(e?0:n?805420:6966783),this.furnaceChimney.emissiveIntensity=e?0:n?.2:.45,this.furnaceDoor.color.set(e?6047292:n?936496:2364758),this.furnaceDoor.emissive.set(e?0:n?3797130:4839167),this.furnaceDoor.emissiveIntensity=e?0:.22;const s=e?16738858:n?3797130:4839167;for(const o of this.mouths)o.emissive.set(s);const r=t==="quantum"?1.75:n?1.15:1;for(const o of this.embers)o.scale.setScalar(r)}mat(t,e=.7,n=.05,s=0,r=0){const o=`${t}_${e}_${n}_${s}_${r}`;let a=this.mats.get(o);return a||(a=new te({color:t,roughness:e,metalness:n,emissive:s,emissiveIntensity:r,flatShading:!0,envMapIntensity:n>=.45?1.3:.85}),this.mats.set(o,a)),a}}function Iv(i){return i==="watermelon"?[16724821,16734842,16765144,3120708,1334312]:i==="duck"?[16769354,16774850,16747008]:[16731501,8257434,16769162]}function js(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t;const s=n.getContext("2d");s&&e(s);const r=new os(n);return r.colorSpace=ve,r.wrapS=In,r.wrapT=In,r}function Dv(i){const t=new Ut(i),e=t.clone().lerp(new Ut(16777215),.1),n=t.clone().lerp(new Ut(266506),.34),s=t.clone().lerp(new Ut(0),.24);return js(256,256,o=>{o.fillStyle=`#${t.getHexString()}`,o.fillRect(0,0,256,256);for(let l=0;l<2;l+=1)for(let c=0;c<2;c+=1){const h=c*128,u=l*128;o.fillStyle=`#${s.getHexString()}`,o.fillRect(h,u+128-3,128,3),o.fillRect(h+128-3,u,3,128);const d=h+128*.5,f=u+128*.5,g=128*.3;o.beginPath(),o.arc(d+2.4,f+3.2,g*.98,0,Math.PI*2),o.fillStyle=`#${n.getHexString()}`,o.fill();const v=o.createLinearGradient(d-g,f-g,d+g*.2,f+g*.35);v.addColorStop(0,`#${e.getHexString()}`),v.addColorStop(.55,`#${t.getHexString()}`),v.addColorStop(1,`#${n.getHexString()}`),o.beginPath(),o.arc(d,f,g,0,Math.PI*2),o.fillStyle=v,o.fill(),o.beginPath(),o.arc(d-g*.08,f-g*.1,g*.78,0,Math.PI*2),o.fillStyle=`#${t.getHexString()}`,o.fill()}})}function Uv(){const i=js(128,128,t=>{t.clearRect(0,0,128,128),t.strokeStyle="#163024",t.fillStyle="#163024",t.lineWidth=8,t.lineJoin="round",t.beginPath(),t.moveTo(34,48),t.lineTo(40,96),t.lineTo(88,96),t.lineTo(94,48),t.closePath(),t.stroke(),t.beginPath(),t.moveTo(28,48),t.lineTo(100,48),t.stroke(),t.strokeRect(52,34,24,10),t.beginPath(),t.moveTo(52,64),t.lineTo(52,86),t.moveTo(64,64),t.lineTo(64,86),t.moveTo(76,64),t.lineTo(76,86),t.stroke()});return i.wrapS=Qe,i.wrapT=Qe,new Wn({map:i,transparent:!0,depthWrite:!1})}function Nv(){const i=js(128,64,t=>{t.fillStyle="#8d5a48",t.fillRect(0,0,128,64),t.fillStyle="#c45a3c";for(let e=0;e<4;e+=1){const n=e*16+1,s=e%2===0?0:16;for(let r=-16;r<128;r+=32)t.fillRect(r+s,n,28,13)}});return i.repeat.set(3,3),i}function Ov(){const i=js(128,128,t=>{t.fillStyle="#8e99a6",t.fillRect(0,0,128,128);for(let e=0;e<128;e+=2)t.fillStyle=e%4===0?"#b7c2ce":"#7d8794",t.fillRect(0,e,128,1);t.fillStyle="#d5dde6";for(const e of[12,64,116])t.beginPath(),t.arc(e,18,4,0,Math.PI*2),t.arc(e,110,4,0,Math.PI*2),t.fill()});return i.repeat.set(2,2),i}function Fv(){const i=js(256,64,t=>{t.fillStyle="#111111",t.fillRect(0,0,256,64),t.fillStyle="#ffe14a";const e=22,n=28;for(let s=-64;s<320;s+=e*2)t.beginPath(),t.moveTo(s,0),t.lineTo(s+n,64),t.lineTo(s+n+e,64),t.lineTo(s+e,0),t.closePath(),t.fill()});return i.wrapT=Qe,i}function kv(){const i=document.createElement("canvas");i.width=64,i.height=256;const t=i.getContext("2d");if(t){t.fillStyle="#2b313b",t.fillRect(0,0,64,256),t.fillStyle="#f5c518";for(let n=0;n<256;n+=32)t.beginPath(),t.moveTo(8,n+24),t.lineTo(32,n+8),t.lineTo(56,n+24),t.lineTo(48,n+24),t.lineTo(32,n+14),t.lineTo(16,n+24),t.closePath(),t.fill()}const e=new os(i);return e.colorSpace=ve,e.wrapS=In,e.wrapT=In,e.repeat.set(1,5),e}function Bv(i){return i<0?0:i>=An.length?An.length-1:i}var Qr=function(){return Qr=Object.assign||function(t){for(var e,n=1,s=arguments.length;n<s;n++){e=arguments[n];for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r])}return t},Qr.apply(this,arguments)};function zv(i,t){var e={};for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&t.indexOf(n)<0&&(e[n]=i[n]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,n=Object.getOwnPropertySymbols(i);s<n.length;s++)t.indexOf(n[s])<0&&Object.prototype.propertyIsEnumerable.call(i,n[s])&&(e[n[s]]=i[n[s]]);return e}function Vv(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(h){try{c(n.next(h))}catch(u){o(u)}}function l(h){try{c(n.throw(h))}catch(u){o(u)}}function c(h){h.done?r(h.value):s(h.value).then(a,l)}c((n=n.apply(i,[])).next())})}function Hv(i,t){var e={label:0,sent:function(){if(r[0]&1)throw r[1];return r[1]},trys:[],ops:[]},n,s,r,o;return o={next:a(0),throw:a(1),return:a(2)},typeof Symbol=="function"&&(o[Symbol.iterator]=function(){return this}),o;function a(c){return function(h){return l([c,h])}}function l(c){if(n)throw new TypeError("Generator is already executing.");for(;o&&(o=0,c[0]&&(e=0)),e;)try{if(n=1,s&&(r=c[0]&2?s.return:c[0]?s.throw||((r=s.return)&&r.call(s),0):s.next)&&!(r=r.call(s,c[1])).done)return r;switch(s=0,r&&(c=[c[0]&2,r.value]),c[0]){case 0:case 1:r=c;break;case 4:return e.label++,{value:c[1],done:!1};case 5:e.label++,s=c[1],c=[0];continue;case 7:c=e.ops.pop(),e.trys.pop();continue;default:if(r=e.trys,!(r=r.length>0&&r[r.length-1])&&(c[0]===6||c[0]===2)){e=0;continue}if(c[0]===3&&(!r||c[1]>r[0]&&c[1]<r[3])){e.label=c[1];break}if(c[0]===6&&e.label<r[1]){e.label=r[1],r=c;break}if(r&&e.label<r[2]){e.label=r[2],e.ops.push(c);break}r[2]&&e.ops.pop(),e.trys.pop();continue}c=t.call(i,e)}catch(h){c=[6,h],s=0}finally{n=r=0}if(c[0]&5)throw c[1];return{value:c[0]?c[1]:void 0,done:!0}}}function Ka(i,t,e){for(var n=0,s=t.length,r;n<s;n++)(r||!(n in t))&&(r||(r=Array.prototype.slice.call(t,0,n)),r[n]=t[n]);return i.concat(r||Array.prototype.slice.call(t))}function Gv(){return{current:0,next:function(){return++this.current}}}function Wv(i){var t=Gv(),e={};return{add:function(n,s){var r=s??"".concat(t.next(),"_").concat(i);return e[r]=n,r},resolve:function(n,s,r){var o=e[n];o&&(r(s)?o.resolve(s):o.reject(s),e[n]=null)}}}function Xv(i,t,e){var n=Wv(e);return t(function(s){if(!(!s.detail||!s.detail.data||typeof s.detail.data!="object")&&"request_id"in s.detail.data){var r=s.detail.data,o=r.request_id,a=zv(r,["request_id"]);o&&n.resolve(o,a,function(l){return!("error_type"in l)})}}),function(r,o){return o===void 0&&(o={}),new Promise(function(a,l){var c=n.add({resolve:a,reject:l},o.request_id);i(r,Qr(Qr({},o),{request_id:c}))})}}function qv(){var i=36,t=2,e=3;return Math.random().toString(i).substring(t,t+e)}var Js=typeof window<"u",Ps=!!(Js&&window.AndroidBridge),$i=!!(Js&&window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.VKWebAppClose),$o=!!(Js&&window.ReactNativeWebView&&typeof window.ReactNativeWebView.postMessage=="function"),fi=Js&&!Ps&&!$i,Yv=fi&&/(^\?|&)vk_platform=mobile_web(&|$)/.test(location.search),Kv=fi&&!Yv,Jc=fi?"message":"VKWebAppEvent",$v=Ka(["VKWebAppInit","VKWebAppGetCommunityAuthToken","VKWebAppAddToCommunity","VKWebAppAddToHomeScreenInfo","VKWebAppClose","VKWebAppCopyText","VKWebAppCreateHash","VKWebAppGetUserInfo","VKWebAppSetLocation","VKWebAppSendToClient","VKWebAppGetClientVersion","VKWebAppGetPhoneNumber","VKWebAppGetEmail","VKWebAppGetGroupInfo","VKWebAppGetGeodata","VKWebAppGetCommunityToken","VKWebAppGetConfig","VKWebAppGetLaunchParams","VKWebAppSetTitle","VKWebAppGetAuthToken","VKWebAppCallAPIMethod","VKWebAppJoinGroup","VKWebAppLeaveGroup","VKWebAppAllowMessagesFromGroup","VKWebAppDenyNotifications","VKWebAppAllowNotifications","VKWebAppOpenPayForm","VKWebAppOpenApp","VKWebAppShare","VKWebAppShowWallPostBox","VKWebAppScroll","VKWebAppShowOrderBox","VKWebAppShowLeaderBoardBox","VKWebAppShowInviteBox","VKWebAppShowRequestBox","VKWebAppAddToFavorites","VKWebAppShowStoryBox","VKWebAppStorageGet","VKWebAppStorageGetKeys","VKWebAppStorageSet","VKWebAppFlashGetInfo","VKWebAppSubscribeStoryApp","VKWebAppOpenWallPost","VKWebAppCheckAllowedScopes","VKWebAppCheckBannerAd","VKWebAppHideBannerAd","VKWebAppShowBannerAd","VKWebAppCheckNativeAds","VKWebAppShowNativeAds","VKWebAppRetargetingPixel","VKWebAppConversionHit","VKWebAppShowSubscriptionBox","VKWebAppCheckSurvey","VKWebAppShowSurvey","VKWebAppScrollTop","VKWebAppScrollTopStart","VKWebAppScrollTopStop","VKWebAppShowSlidesSheet","VKWebAppTranslate","VKWebAppRecommend","VKWebAppAddToProfile","VKWebAppGetFriends"],Kv?["VKWebAppResizeWindow","VKWebAppAddToMenu","VKWebAppShowInstallPushBox","VKWebAppShowCommunityWidgetPreviewBox","VKWebAppCallStart","VKWebAppCallJoin","VKWebAppCallGetStatus"]:["VKWebAppShowImages"]),Vi,As=Js?window.AndroidBridge:void 0,ii=$i?window.webkit.messageHandlers:void 0,Zo=fi?parent:void 0;function Zv(i){var t=void 0,e=[],n=qv();function s(m,p){As&&As[m]?As[m](JSON.stringify(p)):ii&&ii[m]&&typeof ii[m].postMessage=="function"?ii[m].postMessage(p):$o?window.ReactNativeWebView.postMessage(JSON.stringify({handler:m,params:p})):Zo&&typeof Zo.postMessage=="function"&&Zo.postMessage({handler:m,params:p,type:"vk-connect",webFrameId:t,connectVersion:i},"*")}function r(m){e.push(m)}function o(m){var p=e.indexOf(m);p>-1&&e.splice(p,1)}function a(m){return Ps?!!(As&&typeof As[m]=="function"):$i?!!(ii&&ii[m]&&typeof ii[m].postMessage=="function"):fi?$v.includes(m):!1}function l(m){return console.warn("bridge.supports method is deprecated. Use bridge.supportsAsync instead."),a(m)}function c(){return $i||Ps}function h(){return fi&&window.parent!==window}function u(){return c()||h()}function d(){return!u()}function f(m){if($i||Ps)return Ka([],e).map(function(D){return D.call(null,m)});var p=m==null?void 0:m.data;if(!(!fi||!p)){if($o&&typeof p=="string")try{p=JSON.parse(p)}catch{}var b=p.type,M=p.data,_=p.frameId;if(b){if(b==="VKWebAppSettings"){t=_;return}Ka([],e).map(function(D){return D({detail:{type:b,data:M}})})}}}$o&&/(android)/i.test(navigator.userAgent)?document.addEventListener(Jc,f):typeof window<"u"&&"addEventListener"in window&&window.addEventListener(Jc,f);var g=Xv(s,r,n);function v(m){return Vv(this,void 0,void 0,function(){var p;return Hv(this,function(b){switch(b.label){case 0:if(Ps||$i)return[2,a(m)];if(Vi)return[2,Vi.has(m)];b.label=1;case 1:return b.trys.push([1,3,,4]),[4,g("SetSupportedHandlers")];case 2:return p=b.sent(),Vi=new Set(p.supportedHandlers),[3,4];case 3:return b.sent(),Vi=new Set(["VKWebAppInit"]),[3,4];case 4:return[2,Vi.has(m)]}})})}return r(function(m){if(m.detail)switch(m.detail.type){case"SetSupportedHandlers":Vi=new Set(m.detail.data.supportedHandlers)}}),{send:g,sendPromise:g,subscribe:r,unsubscribe:o,supports:l,supportsAsync:v,isWebView:c,isIframe:h,isEmbedded:u,isStandalone:d}}var jv="2.15.12",to;(function(i){i.REWARD="reward",i.INTERSTITIAL="interstitial"})(to||(to={}));var Qc;(function(i){i.RESIZE="resize",i.OVERLAY="overlay"})(Qc||(Qc={}));var th;(function(i){i.TOP="top",i.BOTTOM="bottom"})(th||(th={}));var eh;(function(i){i.LEFT="left",i.RIGHT="right",i.CENTER="center"})(eh||(eh={}));var nh;(function(i){i.COMPACT="compact",i.REGULAR="regular"})(nh||(nh={}));var ih;(function(i){i.HORIZONTAL="horizontal",i.VERTICAL="vertical"})(ih||(ih={}));var sh;(function(i){i.CAMERA="camera",i.LOCATION="location",i.PHOTO="photo"})(sh||(sh={}));var rh;(function(i){i.RU="ru",i.UK="uk",i.UA="ua",i.EN="en",i.BE="be",i.KZ="kz",i.PT="pt",i.ES="es"})(rh||(rh={}));var oh;(function(i){i.ADMIN="admin",i.EDITOR="editor",i.MEMBER="member",i.MODER="moder",i.NONE="none"})(oh||(oh={}));var ah;(function(i){i.DESKTOP_WEB="desktop_web",i.DESKTOP_WEB_MESSENGER="desktop_web_messenger",i.DESKTOP_APP_MESSENGER="desktop_app_messenger",i.MOBILE_WEB="mobile_web",i.MOBILE_ANDROID="mobile_android",i.MOBILE_ANDROID_MESSENGER="mobile_android_messenger",i.MOBILE_IPHONE="mobile_iphone",i.MOBILE_IPHONE_MESSENGER="mobile_iphone_messenger",i.MOBILE_IPAD="mobile_ipad"})(ah||(ah={}));var si=Zv(jv);const lh="hpt-save-v1",Hi="hpt",ch="hpt-fs-at";function Ur(i){return new Promise(t=>{window.setTimeout(t,i)})}function hh(i){if(!i)return null;const t=i.toLowerCase();return t==="0"||t.startsWith("ru")?"ru":t.startsWith("en")||t==="1"?"en":t.startsWith("ru")?"ru":"en"}function Jv(){return navigator.language.toLowerCase().startsWith("ru")?"ru":"en"}class Qv{constructor(){E(this,"platform","local");E(this,"ysdk",null);E(this,"hooks",null);E(this,"appIdValue",0);E(this,"lang","en")}get id(){return this.appIdValue}get kind(){return this.platform}get language(){return this.lang}setLifecycle(t){this.hooks=t}async init(){if([...new URLSearchParams(window.location.search).keys()].some(n=>n.startsWith("vk_"))){this.platform="vk";try{await Promise.race([si.send("VKWebAppInit"),Ur(4e3)])}catch{}}else if(window.YaGames){this.platform="yandex";try{const n=await Promise.race([window.YaGames.init(),Ur(5e3).then(()=>null)]);n?this.ysdk=n:this.platform="local"}catch{this.platform="local",this.ysdk=null}}else this.platform="local";this.appIdValue=this.platform==="vk"?Lu:this.platform==="yandex"?Pu:0,this.lang=this.resolveLang()}ready(){var t,e,n;try{(n=(e=(t=this.ysdk)==null?void 0:t.features)==null?void 0:e.LoadingAPI)==null||n.ready()}catch{}this.platform==="vk"&&si.send("VKWebAppInit").then(()=>{},()=>{})}fullscreenReady(){const t=Number(sessionStorage.getItem(ch)??"0");return Date.now()-t>=ju}async showFullscreenAd(){if(!this.fullscreenReady())return!1;this.pause();try{const t=await this.playFullscreen();return t&&sessionStorage.setItem(ch,String(Date.now())),t}finally{this.resume()}}async showRewardedAd(t){this.pause();try{const e=await this.playRewarded();if(e)try{t()}catch{}return e}finally{this.resume()}}async saveData(t){const e=JSON.stringify(t);try{localStorage.setItem(lh,e)}catch{}try{this.platform==="yandex"&&this.ysdk?await(await this.ysdk.getPlayer({signed:!1})).setData({[Hi]:t},!0):this.platform==="vk"&&await this.writeVk(e)}catch{}}async loadData(){const t=this.readLocal();let e=null;try{e=await this.readCloud()}catch{e=null}return e?t?e.savedAt>=t.savedAt?e:t:e:t}resolveLang(){var s,r,o;const t=hh((o=(r=(s=this.ysdk)==null?void 0:s.environment)==null?void 0:r.i18n)==null?void 0:o.lang);if(t&&this.platform==="yandex")return t;const e=new URLSearchParams(window.location.search),n=hh(e.get("vk_language"));return n&&this.platform==="vk"?n:t||n||Jv()}pause(){var t;(t=this.hooks)==null||t.onPause()}resume(){var t;(t=this.hooks)==null||t.onResume()}async playFullscreen(){if(this.platform==="yandex"&&this.ysdk)return new Promise(t=>{var s;let e=!1;const n=r=>{e||(e=!0,t(r))};try{(s=this.ysdk)==null||s.adv.showFullscreenAdv({callbacks:{onClose:r=>n(r!==!1),onError:()=>n(!1)}})}catch{n(!1)}window.setTimeout(()=>n(!1),6e4)});if(this.platform==="vk")try{return!!(await si.send("VKWebAppShowNativeAds",{ad_format:to.INTERSTITIAL})).result}catch{return!1}return await Ur(700),!0}async playRewarded(){if(this.platform==="yandex"&&this.ysdk)return new Promise(t=>{var r;let e=!1,n=!1;const s=o=>{n||(n=!0,t(o))};try{(r=this.ysdk)==null||r.adv.showRewardedVideo({callbacks:{onRewarded:()=>{e=!0},onClose:()=>s(e),onError:()=>s(!1)}})}catch{s(!1)}window.setTimeout(()=>s(e),12e4)});if(this.platform==="vk")try{return!!(await si.send("VKWebAppShowNativeAds",{ad_format:to.REWARD})).result}catch{return!1}return await Ur(900),!0}async writeVk(t){const n=Math.max(1,Math.ceil(t.length/3500));await si.send("VKWebAppStorageSet",{key:"hpt-parts",value:String(Math.min(n,9))});for(let s=0;s<Math.min(n,9);s+=1){const r=s===0?Hi:`hpt${s}`;await si.send("VKWebAppStorageSet",{key:r,value:t.slice(s*3500,(s+1)*3500)})}}async readVk(){const t=await si.send("VKWebAppStorageGet",{keys:["hpt-parts",Hi,"hpt1","hpt2","hpt3","hpt4","hpt5","hpt6","hpt7","hpt8"]}),e=new Map((t.keys??[]).map(r=>[r.key,r.value])),n=Math.max(1,Number(e.get("hpt-parts")||"1"));let s=e.get(Hi)??"";if(!s)return null;if(Number.isFinite(n)&&n>1)for(let r=1;r<n;r+=1)s+=e.get(`hpt${r}`)??"";return JSON.parse(s)}readLocal(){try{const t=localStorage.getItem(lh);return t?JSON.parse(t):null}catch{return null}}async readCloud(){if(this.platform==="yandex"&&this.ysdk){const n=(await(await this.ysdk.getPlayer({signed:!1})).getData([Hi]))[Hi];return!n||typeof n!="object"?null:n}return this.platform==="vk"?this.readVk():null}}const tx={ui:{title:"Гидравлический пресс Tycoon",coins:"Coins",gears:"Gears",psi:"{n} PSI",level:"ур. {n}",soundOn:"Звук",soundOff:"Тишина",sfxOn:"Звуки: вкл",sfxOff:"Звуки: выкл",musicOn:"Музыка: вкл",musicOff:"Музыка: выкл",rewardTag:"(+{n} 💰)",overloadHint:"ДЕРЖИ ДО ОТМЕТКИ!",buy:"КУПИТЬ",store:"НА СКЛАД",warehouse:"СКЛАД",crush:"ДАВИТЬ!",needPsi:"НУЖНО {n} PSI",needCoins:"НУЖНО {n} COINS",overload:"ПЕРЕГРУЗКА!",sweetTag:"SWEET SPOT +25%",toFurnace:"В ПЕЧЬ",collect:"ЗАБРАТЬ ПРИБЫЛЬ",collectGo:"ЗАБРАТЬ {amount}",upgrade:"АПГРЕЙД ПРЕССА",shop:"МАГАЗИН GEARS",index:"ИНДЕКС КОЛЛЕКЦИЙ",reward:"🎥 2x Скорость на 3 мин",rewardOn:"⚡ x2 {time}",close:"Закрыть",noOffer:"Лента пуста",furnaceCart:"В ПЕЧЬ · {count}",furnaceWhole:"В ПЕЧЬ · 100%",furnaceWork:"Плавка {time}",upgradeTitle:"Гидравлический пресс",upgradeNow:"Сейчас {psi} PSI · ур. {level}",upgradeNext:"Дальше {psi} PSI",upgradeBuy:"Улучшить за {cost} Coins",upgradeMax:"Потолок {psi} PSI",upgradeLine:"Линия {n} · потолок {cap} PSI",rebirth:"Перерождение",rebirthTitle:"Перерождение",rebirthInfo:"Сброс монет и уровней прессов. Линии, роботы, шестерни и коллекции остаются. Доход +10% за каждое перерождение. Сейчас {mult}. Плоская плита сразу, топор с 1-го перерождения, вафельная сетка с 5-го.",rebirthNeed:"Откроется на 4 уровне пресса",rebirthConfirm:"Подтвердить перерождение",line:"Пресс {n}",forge:"ГОРН",forgeTitle:"Мастерский горн",forgeInfo:"Полная вкладка мутации даёт руду. Руда плавится в слиток престижа и встаёт на Аллею славы. Бонус аллеи {pct}%.",forgeSmelt:"Переплавить · {mutation}",forgeWork:"Плавка {time}",forgeReady:"Руда готова",forgeIngot:"Слиток · +{pct}%",forgeLocked:"Вкладка не закрыта",forgeDone:"Уже на аллее",hall:"Аллея славы +{pct}%",nozzleTitle:"Насадки пресса",nozzleFlat:"Плоская плита",nozzleAxe:"Топор",nozzleWaffle:"Вафельная сетка",nozzleFlatInfo:"+10% чистой прибыли печи",nozzleAxeInfo:"+25% чистой прибыли. Плита становится клином.",nozzleWaffleInfo:"+50% чистой прибыли. Плита становится рифлёной сеткой.",nozzleNeed:"Перерождение {n}",nozzleEquip:"Установить",nozzleOn:"На прессе",robotTitle:"Роботы линии",robotPorter:"Носильщик",robotPresser:"Прессовщик",robotHauler:"Транспортировщик",robotBuy:"Нанять · {cost}",robotOwned:"На линии · {sec} с",robotPorterInfo:"Берёт с ленты предмет по силе пресса и кладёт его под пресс.",robotPresserInfo:"Сам давит. Шанс Sweet Spot {pct}%.",robotHaulerInfo:"Вагонетка ездит сама. Робот сразу отправляет лом, если он уже в кузове.",shopMechanic:"Механик",shopPorter:"Цикл носильщика",shopPresser:"Цикл прессовщика",shopHauler:"Цикл транспортировщика",shopRobotDesc:"Цикл {sec} с",indexTab:"{name}: {have}/{total}",indexOre:"Вкладка закрыта. {status}",shopTitle:"Магазин Gears",shopSmelt:"Ускорение плавки",shopIncome:"Множитель дохода",shopLevel:"Ур. {level}/{max} · {cost} Gears",shopMaxed:"Максимум",shopSmeltDesc:"Скорость плавки {rate}",shopIncomeDesc:"Доход печи {rate}",shopSweet:"Шанс Sweet Spot",shopSweetDesc:"Шанс {pct}% · зона {band}%",shopAuto:"Авто-фарм прессов",shopAutoDesc:"Старые прессы {rate}",indexTitle:"Индекс коллекций",indexInfo:"Открыто {have}/{total} · {pct}%. Каждые 10% дают 5 Gears.",indexLocked:"???",cart:"Вагонетка {count}",weakLine:"Нужно {need} PSI · предел {cap}",skip:"Пропустить",reset:"СБРОС ⏭",settings:"Настройки",settingsTitle:"Настройки",upgradeShort:"Апгрейд",shopShort:"Механик",indexShort:"Индекс",rebirthShort:"Перерождение",lineShort:"Пресс {n}",autoBadge:"АВТО",reserve:"Нужен резерв 50",gaugeHint:"ЖМИ В ЗЕЛЁНУЮ ЗОНУ!",sweetZone:"SWEET SPOT",collectShort:"ЗАБРАТЬ",cartTravel:"В пути",tabForge:"Горн",coachBuy:"Предмет сам заедет под пресс",coachCrush:"ДАВИТЬ бесплатно — награда сразу на счету",coachFurnace:"Лом сам уезжает в печь. Прибыль зачисляется сама",coachCollect:"Прибыль печи зачисляется сама",wheelShort:"Колесо",wheelTitle:"Колесо Фортуны",wheelFree:"КРУТИТЬ БЕСПЛАТНО",wheelAd:"🎬 КРУТИТЬ ЗА РЕКЛАМУ",wheelReady:"Бесплатный прокрут готов",wheelWait:"Бесплатно через {time}",wheelSpin:"Крутится...",adSoon:"Реклама через",upgradeTab:"Улучшения",skinTab:"Скины",skinPress:"Пресс",skinFurnace:"Печь",skinStock:"Заводской стандарт",skinGold:"Золотой магнат",skinCyber:"Неон Кибер",skinInferno:"Огненный инферно",skinBrick:"Кирпичная классика",skinEmerald:"Изумрудная плавильня",skinQuantum:"Квантовый реактор",skinStockInfo:"Синий заводской корпус и стальные насадки",skinGoldInfo:"Глянцевое золото только на плите, топоре и сетке",skinCyberInfo:"Голубая и фиолетовая неоновая кромка только на насадке",skinInfernoInfo:"Раскалённые кромки только на плите, топоре и сетке",skinBrickInfo:"Классическая кирпичная печь",skinEmeraldInfo:"Изумрудный корпус и зелёное пламя",skinQuantumInfo:"Сине-фиолетовый корпус с неоновым ядром",skinBuy:"Купить · {cost}",skinVideo:"🎬 Открыть за видео",skinWear:"Надеть",skinWorn:"Надето",tutorialCrush:"Нажми ДАВИТЬ!, чтобы раздавить первый предмет!",tutorialSweet:"Попади стрелкой в зелёную зону, чтобы получить +25% бонус к стоимости!",tutorialOverload:"Предмет плотный! Удерживай кнопку и доведи стрелку до красной зоны, чтобы пробить его и забрать бонус!",tutorialFurnace:"Осколки плавятся в печи — после переплавки ты получишь +30% бонуса от стоимости!",tutorialIndex:"Загляни в Индекс — твоя цель раздавить все предметы разной редкости и мутаций!",tutorialFinale:"Дави больше, чтобы открыть новые прессы, насадки и зарабатывать больше денег! Не забудь забрать бонус в Колесе Фортуны — удачи!",tutorialSkip:"Пропустить",tutorialGo:"Поехали!",rushGold:"Золотая лихорадка",rushDiamond:"Алмазная лихорадка",rushRainbow:"Радужный бум",rushLegend:"Легендарная волна",rushActive:"{name} • {time}",rushWait:"Событие через {time}"},toast:{noCoins:"Не хватает Coins",noOffer:"На ленте ничего нет",stored:"{item} отправлен на склад",bought:"{item} едет под пресс",warehouseFull:"Склад полон",pressBusy:"Пресс занят",loaded:"{item} снят со склада",warehouseEmpty:"Склад пуст",tooWeak:"Даже +30% силы не хватит. Пропустите предмет",sweet:"SWEET SPOT! +25% сразу",crushed:"Награда за удар. Лом в вагонетке",overloadStart:"Тяжёлый предмет. Удерживайте ДАВИТЬ",overloadFail:"Перегрузка сорвалась. Попробуйте ещё раз",furnaceCart:"В печь: {count}",furnaceWhole:"Предмет в печи. Чистая прибыль придёт после плавки",furnaceNone:"Нечего отправлять в печь",furnaceFull:"Печь забита",collected:"Забрано {amount} Coins",upgraded:"Пресс стал сильнее",maxPress:"Пресс уже на потолке {n} PSI",shopOk:"Улучшение куплено",noGears:"Не хватает Gears",maxShop:"Этот трек уже максимальный",rebirthOk:"Перерождение! Доход навсегда выше",rebirthLocked:"Перерождение откроется на 4 уровне пресса",lineOpen:"Линия {n} открыта",lineLocked:"Сначала откройте предыдущую линию",robotOk:"Робот вышел на линию",nozzleOk:"Насадка установлена",nozzleLocked:"Эта насадка ещё закрыта",ore:"Руда «{mutation}» в мастерском горне",ingot:"Слиток престижа сияет на Аллее славы",forgeBusy:"Горн уже плавит руду",forgeNone:"Этой руды пока нет",forgeDone:"Этот слиток уже на аллее",autoOn:"Авто-цикл запущен",indexGears:"+{amount} Gears за прогресс индекса",secret:"Секрет на ленте: {item} ({mutation})",adFail:"Реклама сейчас недоступна",boostOn:"2x скорость на 3 минуты",cartFull:"Вагонетка полна — сначала в печь",nothingToCollect:"В зелёной зоне пока пусто",reserve:"Оставь резерв 50 Coins",skipped:"Предмет пропущен",cartBusy:"Вагонетка уже едет",crushFirst:"Сначала раздави предмет",wheelCoins:"Мешок монет +{amount}",wheelGears:"+{amount} Gears",wheelCoins2:"Монеты x2 на 3 минуты",wheelHeat:"Печь x2 на 3 минуты",wheelJackpot:"Джекпот +{amount} Coins",skinOk:"Скин надет"},hint:{buy:"Предмет сам заезжает на плиту. ДАВИТЬ бесплатно и сразу даёт награду.",crush:"ДАВИТЬ всегда бесплатно. Награда падает сразу, лом потом плавится в печи.",sweet:"Попадите в зелёную зону: SWEET SPOT сразу даёт +25%.",overload:"Удерживайте ДАВИТЬ: стрелка ползёт к красной отметке и пробивает предмет.",furnace:"После удара лом сам едет в печь. Прибыль зачисляется автоматически.",collect:"Прибыль печи зачисляется сама, фонтаном монет.",push:"Лом сам падает в вагонетку.",weak:"Этот предмет плотнее предела пресса. Нажмите кнопку — он улетит в бак.",auto:"Авто-цикл подаёт аналог последней раздавленной вещи, пока вы не действуете."},rarity:{common:"Обычный",uncommon:"Необычный",rare:"Редкий",epic:"Эпический",legendary:"Легендарный",secret:"Секретный"},mutation:{normal:"Обычная",gold:"Золотая",diamond:"Алмазная",rainbow:"Радужная",fire:"Огненная",galaxy:"Галактическая",cyber:"Кибер"},item:{watermelon:"Арбуз",duck:"Резиновая уточка",can:"Консервная банка",brick:"Кирпич",toaster:"Старый тостер",skateboard:"Скейтборд",safe:"Мини-сейф",microwave:"Микроволновка",guitar:"Электрогитара",kettlebell:"Чугунная гиря",pc:"Системный блок",arcade:"Игровой автомат",v8:"Мотор V8",bust:"Мраморный бюст",vase:"Хрустальная ваза",vault:"Дверь хранилища",anvil:"Титановая наковальня",neon:"Неоновая вывеска",drone:"Грузовой дрон",sarcophagus:"Золотой саркофаг",coil:"Плазменная катушка",crown:"Корона империй",tablet:"Скрижаль древних",jar:"Банка сингулярности",core:"Ядро мира"}},ex={ui:{title:"Hydraulic Press Tycoon",coins:"Coins",gears:"Gears",psi:"{n} PSI",level:"Lv {n}",soundOn:"Sound",soundOff:"Muted",sfxOn:"SFX: on",sfxOff:"SFX: off",musicOn:"Music: on",musicOff:"Music: off",rewardTag:"(+{n} 💰)",overloadHint:"HOLD TO THE MARK!",buy:"BUY",store:"TO STORAGE",warehouse:"STORAGE",crush:"CRUSH!",needPsi:"NEED {n} PSI",needCoins:"NEED {n} COINS",overload:"OVERLOAD!",sweetTag:"SWEET SPOT +25%",toFurnace:"TO FURNACE",collect:"COLLECT PROFIT",collectGo:"COLLECT {amount}",upgrade:"UPGRADE PRESS",shop:"GEARS SHOP",index:"COLLECTION INDEX",reward:"🎥 2x Speed for 3 min",rewardOn:"⚡ x2 {time}",close:"Close",noOffer:"Belt is empty",furnaceCart:"TO FURNACE · {count}",furnaceWhole:"TO FURNACE · 100%",furnaceWork:"Smelting {time}",upgradeTitle:"Hydraulic press",upgradeNow:"Now {psi} PSI · Lv {level}",upgradeNext:"Next {psi} PSI",upgradeBuy:"Upgrade for {cost} Coins",upgradeMax:"Ceiling {psi} PSI",upgradeLine:"Line {n} · ceiling {cap} PSI",rebirth:"Rebirth",rebirthTitle:"Rebirth",rebirthInfo:"Resets coins and press levels. Lines, robots, gears and the collection stay. Income +10% per rebirth. Now {mult}. Flat plate from the start, axe at rebirth 1, waffle grid at rebirth 5.",rebirthNeed:"Unlocks at press level 4",rebirthConfirm:"Confirm rebirth",line:"Press {n}",forge:"FORGE",forgeTitle:"Master forge",forgeInfo:"A finished mutation tab grants ore. Ore smelts into a prestige ingot on the Hall of Fame. Hall bonus {pct}%.",forgeSmelt:"Smelt · {mutation}",forgeWork:"Smelting {time}",forgeReady:"Ore ready",forgeIngot:"Ingot · +{pct}%",forgeLocked:"Tab is not complete",forgeDone:"Already on the hall",hall:"Hall of Fame +{pct}%",nozzleTitle:"Press plates",nozzleFlat:"Flat plate",nozzleAxe:"Axe",nozzleWaffle:"Waffle grid",nozzleFlatInfo:"+10% net furnace profit",nozzleAxeInfo:"+25% net profit. The plate becomes a wedge.",nozzleWaffleInfo:"+50% net profit. The plate becomes a ridged grid.",nozzleNeed:"Rebirth {n}",nozzleEquip:"Equip",nozzleOn:"Equipped",robotTitle:"Line robots",robotPorter:"Porter",robotPresser:"Presser",robotHauler:"Hauler",robotBuy:"Hire · {cost}",robotOwned:"On the line · {sec}s",robotPorterInfo:"Picks a belt item the press can handle and sets it on the plate.",robotPresserInfo:"Crushes on its own. Sweet Spot chance {pct}%.",robotHaulerInfo:"The cart already runs itself. This robot sends scrap that is already aboard.",shopMechanic:"Mechanic",shopPorter:"Porter cycle",shopPresser:"Presser cycle",shopHauler:"Hauler cycle",shopRobotDesc:"Cycle {sec}s",indexTab:"{name}: {have}/{total}",indexOre:"Tab complete. {status}",shopTitle:"Gears shop",shopSmelt:"Smelt speed",shopIncome:"Income multiplier",shopLevel:"Lv {level}/{max} · {cost} Gears",shopMaxed:"Maxed",shopSmeltDesc:"Smelt speed {rate}",shopIncomeDesc:"Furnace income {rate}",shopSweet:"Sweet Spot chance",shopSweetDesc:"Chance {pct}% · zone {band}%",shopAuto:"Old-press auto farm",shopAutoDesc:"Idle presses {rate}",indexTitle:"Collection index",indexInfo:"Found {have}/{total} · {pct}%. Every 10% grants 5 Gears.",indexLocked:"???",cart:"Cart {count}",weakLine:"Needs {need} PSI · cap {cap}",skip:"Skip",reset:"DROP ⏭",settings:"Settings",settingsTitle:"Settings",upgradeShort:"Upgrade",shopShort:"Mechanic",indexShort:"Index",rebirthShort:"Rebirth",lineShort:"Press {n}",autoBadge:"AUTO",reserve:"Need 50 reserve",gaugeHint:"HIT THE GREEN ZONE!",sweetZone:"SWEET SPOT",collectShort:"COLLECT",cartTravel:"En route",tabForge:"Forge",coachBuy:"The item rolls under the press",coachCrush:"CRUSH is free — the reward lands instantly",coachFurnace:"Scrap rolls to the furnace on its own. Profit is credited automatically",coachCollect:"Furnace profit is credited automatically",wheelShort:"Wheel",wheelTitle:"Wheel of Fortune",wheelFree:"SPIN FREE",wheelAd:"🎬 SPIN FOR AN AD",wheelReady:"Free spin is ready",wheelWait:"Free spin in {time}",wheelSpin:"Spinning...",adSoon:"Ad in",upgradeTab:"Upgrades",skinTab:"Skins",skinPress:"Press",skinFurnace:"Furnace",skinStock:"Factory standard",skinGold:"Golden magnate",skinCyber:"Neon cyber",skinInferno:"Fiery inferno",skinBrick:"Classic brick",skinEmerald:"Emerald smelter",skinQuantum:"Quantum reactor",skinStockInfo:"Blue factory body and steel nozzles",skinGoldInfo:"Glossy gold on the plate, axe and grid only",skinCyberInfo:"Blue and purple neon edges on the nozzle only",skinInfernoInfo:"Glowing edges on the plate, axe and grid only",skinBrickInfo:"A classic brick furnace",skinEmeraldInfo:"Emerald body and a green flame",skinQuantumInfo:"Blue-violet body with a neon core",skinBuy:"Buy · {cost}",skinVideo:"🎬 Unlock with a video",skinWear:"Equip",skinWorn:"Equipped",tutorialCrush:"Press CRUSH! to flatten your first item!",tutorialSweet:"Land the needle in the green zone for a +25% value bonus!",tutorialOverload:"Dense item! Hold the button and push the needle into the red zone to break it and claim the bonus!",tutorialFurnace:"Scrap melts in the furnace — after the smelt you get a +30% bonus on its value!",tutorialIndex:"Open the Index — your goal is to crush every item, rarity and mutation!",tutorialFinale:"Crush more to unlock new presses, nozzles and bigger payouts! Grab the Wheel of Fortune bonus — good luck!",tutorialSkip:"Skip",tutorialGo:"Let's go!",rushGold:"Gold Rush",rushDiamond:"Diamond Rush",rushRainbow:"Rainbow Boom",rushLegend:"Legendary Wave",rushActive:"{name} • {time}",rushWait:"Event in {time}"},toast:{noCoins:"Not enough Coins",noOffer:"Nothing on the belt",stored:"{item} sent to storage",bought:"{item} is moving under the press",warehouseFull:"Storage is full",pressBusy:"The press is busy",loaded:"{item} loaded from storage",warehouseEmpty:"Storage is empty",tooWeak:"Even +30% force is not enough. Skip this item",sweet:"SWEET SPOT! +25% instantly",crushed:"Hit reward paid. Scrap is in the cart",overloadStart:"Heavy item. Hold CRUSH",overloadFail:"Overload failed. Try again",furnaceCart:"Sent to the furnace: {count}",furnaceWhole:"The item is in the furnace. Pure profit arrives after the melt",furnaceNone:"Nothing to smelt",furnaceFull:"The furnace queue is full",collected:"Collected {amount} Coins",upgraded:"The press got stronger",maxPress:"The press is already at {n} PSI",shopOk:"Upgrade purchased",noGears:"Not enough Gears",maxShop:"That track is already maxed",rebirthOk:"Rebirth! Income is permanently higher",rebirthLocked:"Rebirth unlocks at press level 4",lineOpen:"Line {n} is open",lineLocked:"Open the previous line first",robotOk:"A robot joined the line",nozzleOk:"Plate equipped",nozzleLocked:"That plate is still locked",ore:"{mutation} ore is in the master forge",ingot:"A prestige ingot shines on the Hall of Fame",forgeBusy:"The forge is already smelting",forgeNone:"That ore is not ready",forgeDone:"That ingot is already on the hall",autoOn:"Auto-cycle started",indexGears:"+{amount} Gears for index progress",secret:"Secret on the belt: {item} ({mutation})",adFail:"The ad is unavailable right now",boostOn:"2x speed for 3 minutes",cartFull:"The cart is full — smelt it first",nothingToCollect:"The green zone is empty",reserve:"Keep a 50 Coin reserve",skipped:"Item skipped",cartBusy:"The cart is already moving",crushFirst:"Crush the item first",wheelCoins:"Coin bag +{amount}",wheelGears:"+{amount} Gears",wheelCoins2:"Coins x2 for 3 minutes",wheelHeat:"Furnace x2 for 3 minutes",wheelJackpot:"Jackpot +{amount} Coins",skinOk:"Skin equipped"},hint:{buy:"The belt item rolls onto the plate by itself. CRUSH is free and pays instantly.",crush:"CRUSH is always free. The reward lands at once, then the scrap melts for extra profit.",sweet:"Land in the green zone: SWEET SPOT grants +25% instantly.",overload:"Hold CRUSH: the needle climbs to the red mark and breaks the item.",furnace:"After a crush the scrap rolls to the furnace. Profit is credited automatically.",collect:"Furnace profit is credited automatically with a coin fountain.",push:"Scrap slides into the cart on its own.",weak:"This item is denser than the press cap. Tap the button to toss it into the bin.",auto:"Auto-cycle feeds an analog of the last crushed item while you are idle."},rarity:{common:"Common",uncommon:"Uncommon",rare:"Rare",epic:"Epic",legendary:"Legendary",secret:"Secret"},mutation:{normal:"Normal",gold:"Gold",diamond:"Diamond",rainbow:"Rainbow",fire:"Fire",galaxy:"Galaxy",cyber:"Cyber"},item:{watermelon:"Watermelon",duck:"Rubber Duck",can:"Tin Can",brick:"Brick",toaster:"Old Toaster",skateboard:"Skateboard",safe:"Mini Safe",microwave:"Microwave",guitar:"Electric Guitar",kettlebell:"Cast Iron Kettlebell",pc:"PC Tower",arcade:"Arcade Machine",v8:"V8 Engine",bust:"Marble Bust",vase:"Crystal Vase",vault:"Vault Door",anvil:"Titanium Anvil",neon:"Neon Sign",drone:"Cargo Drone",sarcophagus:"Gold Sarcophagus",coil:"Plasma Coil",crown:"Imperial Crown",tablet:"Ancient Tablet",jar:"Singularity Jar",core:"World Core"}},nx={ru:tx,en:ex};function Gi(i,t,e){const n=t.split(".");let s=nx[i];for(const r of n){if(typeof s!="object"||s===null||!(r in s))return t;s=s[r]}return typeof s!="string"?t:e?s.replace(/\{(\w+)\}/g,(r,o)=>{const a=e[o];return a===void 0?"":String(a)}):s}const jo=new Map;let ri=null,Wi=null,Xi=null;function ix(){if(ri&&Wi&&Xi)return{renderer:ri,scene:Wi,camera:Xi};try{ri=new nu({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),ri.setPixelRatio(1),ri.setSize(96,96,!1),ri.setClearColor(0,0),Wi=new ll,Xi=new Fe(30,1,.08,12),Xi.position.set(1.2,.86,1.38),Xi.lookAt(0,.32,0),Wi.add(new uu(16774888,4478310,1.2));const i=new fu(16777215,1.45);return i.position.set(2.2,3.1,1.6),Wi.add(i),{renderer:ri,scene:Wi,camera:Xi}}catch{return null}}function gu(i,t){const e=`${i}:${t}`,n=jo.get(e);if(n!==void 0)return n;const s=ix();if(!s)return jo.set(e,""),"";const r=Yr(i,t);s.scene.add(r),s.renderer.render(s.scene,s.camera);const o=s.renderer.domElement.toDataURL("image/png");return r.removeFromParent(),qi(r),jo.set(e,o),o}function sx(){const i=()=>{for(const t of Ge)gu(t.id,"normal")};typeof window.requestIdleCallback=="function"?window.requestIdleCallback(()=>i(),{timeout:1600}):window.setTimeout(i,480)}class rx{constructor(t,e){E(this,"actions");E(this,"coins");E(this,"gears");E(this,"psi");E(this,"settings");E(this,"crush");E(this,"upgrade");E(this,"shop");E(this,"index");E(this,"reward");E(this,"rebirth");E(this,"offerCard");E(this,"coach");E(this,"lineButtons");E(this,"toast");E(this,"gauge");E(this,"gaugeTitle");E(this,"gaugeSweet");E(this,"gaugeHot");E(this,"gaugeNeedle");E(this,"gaugeLabel");E(this,"modal");E(this,"sheetBody");E(this,"panel",null);E(this,"panelLang",null);E(this,"rebirthArmed",!1);E(this,"indexTab","normal");E(this,"indexSig","");E(this,"hud",null);E(this,"upgradeNow",null);E(this,"upgradeNext",null);E(this,"upgradeBuy",null);E(this,"rebirthInfo",null);E(this,"rebirthButton",null);E(this,"sweetText",null);E(this,"autoText",null);E(this,"sweetButton",null);E(this,"autoButton",null);E(this,"smeltText",null);E(this,"incomeText",null);E(this,"smeltButton",null);E(this,"incomeButton",null);E(this,"indexInfo",null);E(this,"indexGrid",null);E(this,"nozzleBox",null);E(this,"forgeInfo",null);E(this,"forgeBox",null);E(this,"settingsSound",null);E(this,"settingsMusic",null);E(this,"wheelButton");E(this,"wheelModal");E(this,"wheelRotor");E(this,"wheelStatus");E(this,"wheelResult");E(this,"wheelGo");E(this,"wheelTitle");E(this,"wheelClose");E(this,"adGate");E(this,"adTitle");E(this,"adCount");E(this,"wheelLabels",[]);E(this,"upgradeTab","main");E(this,"upgradeTabMain",null);E(this,"upgradeTabSkins",null);E(this,"upgradeMain",null);E(this,"upgradeSkins",null);E(this,"wheelOpen",!1);E(this,"spinning",!1);E(this,"wheelAngle",0);E(this,"adGateOpen",!1);E(this,"tutorial");E(this,"tutorialText");E(this,"tutorialSkip");E(this,"tutorialGo");E(this,"rush");E(this,"rushTitle");this.actions=e,t.innerHTML=`
      <header class="top">
        <div class="pills" id="line-row">
          <button type="button" data-line="0"><b></b><small></small><em class="auto-badge" hidden></em></button>
          <button type="button" data-line="1"><b></b><small></small><em class="auto-badge" hidden></em></button>
          <button type="button" data-line="2"><b></b><small></small><em class="auto-badge" hidden></em></button>
          <button type="button" data-line="3"><b></b><small></small><em class="auto-badge" hidden></em></button>
        </div>
        <div class="wallet">
          <div class="utility">
            <button type="button" id="btn-reward" class="boost">⚡ <b>x2</b></button>
            <button type="button" id="btn-settings" aria-label="settings">⚙</button>
          </div>
          <div class="chip coins">💰 <b id="coins"></b></div>
          <div class="chip gears">⚙ <b id="gears"></b></div>
          <div class="chip psi">🔧 <b id="psi"></b></div>
        </div>
      </header>
      <aside class="rail">
        <button type="button" id="btn-wheel" class="dock"><i class="dot"></i><span class="glyph">🎡</span><small></small></button>
        <button type="button" id="btn-upgrade" class="dock"><i class="dot"></i><span class="glyph">⬆</span><small></small></button>
        <button type="button" id="btn-shop" class="dock"><i class="dot"></i><span class="glyph">🔧</span><small></small></button>
        <button type="button" id="btn-index" class="dock"><i class="dot"></i><span class="glyph">📒</span><small></small></button>
        <button type="button" id="btn-rebirth" class="dock"><i class="dot"></i><span class="glyph">♻</span><small></small></button>
      </aside>
      <div class="coach" id="coach" hidden></div>
      <div class="tutorial" id="tutorial" hidden>
        <p id="tutorial-text"></p>
        <div class="tutorial-actions">
          <button type="button" id="tutorial-skip"></button>
          <button type="button" id="tutorial-go" hidden></button>
        </div>
      </div>
      <div class="rush rush-wait" id="rush">
        <b id="rush-title"></b>
      </div>
      <div class="toast" id="toast" hidden></div>
      <div class="gauge" id="gauge" hidden>
        <div class="gauge-title" id="gauge-title"></div>
        <div class="gauge-dial">
          <svg viewBox="0 0 220 128" aria-hidden="true">
            <path id="gauge-arc-outer" class="gauge-arc-outer"></path>
            <path id="gauge-arc" class="gauge-arc"></path>
            <path id="gauge-hot-arc" class="gauge-hot-arc"></path>
            <path id="gauge-sweet-arc" class="gauge-sweet-arc"></path>
            <line id="gauge-needle" class="gauge-needle" x1="110" y1="112" x2="32" y2="112"></line>
            <circle class="gauge-hub" cx="110" cy="112" r="9"></circle>
          </svg>
        </div>
        <div class="gauge-label" id="gauge-label"></div>
      </div>
      <footer class="bottom">
        <div class="offer">
          <div class="offer-card" id="offer-card"></div>
        </div>
        <div class="actions">
          <button type="button" id="btn-crush"><strong></strong><small></small></button>
        </div>
      </footer>
      <div class="modal" id="modal" hidden>
        <div class="sheet" role="dialog">
          <div class="sheet-head"><button type="button" id="modal-close"></button></div>
          <div id="sheet-body"></div>
        </div>
      </div>
      <div class="wheel-modal" id="wheel-modal" hidden>
        <div class="wheel-sheet" role="dialog">
          <div class="sheet-head"><button type="button" id="wheel-close"></button></div>
          <h2 id="wheel-title"></h2>
          <div class="wheel-stage">
            <div class="wheel-pointer"></div>
            <div class="wheel-rotor" id="wheel-rotor"></div>
            <div class="wheel-hub"></div>
          </div>
          <p id="wheel-status"></p>
          <p id="wheel-result" hidden></p>
          <button type="button" id="wheel-go"></button>
        </div>
      </div>
      <div class="ad-gate" id="ad-gate" hidden>
        <div class="ad-card"><b id="ad-title"></b><span id="ad-count">3</span></div>
      </div>
    `,this.coins=this.need(t,"#coins"),this.gears=this.need(t,"#gears"),this.psi=this.need(t,"#psi"),this.settings=this.needButton(t,"#btn-settings"),this.crush=this.needButton(t,"#btn-crush"),this.upgrade=this.needButton(t,"#btn-upgrade"),this.shop=this.needButton(t,"#btn-shop"),this.index=this.needButton(t,"#btn-index"),this.reward=this.needButton(t,"#btn-reward"),this.rebirth=this.needButton(t,"#btn-rebirth"),this.offerCard=this.need(t,"#offer-card"),this.coach=this.need(t,"#coach"),this.tutorial=this.need(t,"#tutorial"),this.tutorialText=this.need(t,"#tutorial-text"),this.tutorialSkip=this.needButton(t,"#tutorial-skip"),this.tutorialGo=this.needButton(t,"#tutorial-go"),this.rush=this.need(t,"#rush"),this.rushTitle=this.need(t,"#rush-title"),this.lineButtons=[...t.querySelectorAll("#line-row button")],this.toast=this.need(t,"#toast"),this.gauge=this.need(t,"#gauge"),this.gaugeTitle=this.need(t,"#gauge-title"),this.gaugeSweet=this.needPath(t,"#gauge-sweet-arc"),this.gaugeHot=this.needPath(t,"#gauge-hot-arc"),this.gaugeNeedle=this.needLine(t,"#gauge-needle"),this.gaugeLabel=this.need(t,"#gauge-label");const n=this.needPath(t,"#gauge-arc"),s=this.needPath(t,"#gauge-arc-outer");n.setAttribute("d",Nr(0,1,78)),s.setAttribute("d",Nr(0,1,90)),this.modal=this.need(t,"#modal"),this.sheetBody=this.need(t,"#sheet-body"),this.wheelButton=this.needButton(t,"#btn-wheel"),this.wheelModal=this.need(t,"#wheel-modal"),this.wheelRotor=this.need(t,"#wheel-rotor"),this.wheelStatus=this.need(t,"#wheel-status"),this.wheelResult=this.need(t,"#wheel-result"),this.wheelGo=this.needButton(t,"#wheel-go"),this.wheelTitle=this.need(t,"#wheel-title"),this.wheelClose=this.needButton(t,"#wheel-close"),this.adGate=this.need(t,"#ad-gate"),this.adTitle=this.need(t,"#ad-title"),this.adCount=this.need(t,"#ad-count"),this.buildWheelFace(),this.settings.addEventListener("click",()=>this.openPanel("settings"));const r=a=>{a.preventDefault(),this.actions.hold(!0),this.actions.crush()},o=()=>this.actions.hold(!1);this.crush.addEventListener("pointerdown",r),this.gauge.addEventListener("pointerdown",a=>{this.actions.tap(),r(a)}),window.addEventListener("pointerup",o),window.addEventListener("pointercancel",o),t.addEventListener("pointerdown",a=>{const l=a.target;l instanceof Element&&l.closest("button")&&this.actions.tap()}),this.tutorialSkip.addEventListener("click",()=>this.actions.tutorialSkip()),this.tutorialGo.addEventListener("click",()=>this.actions.tutorialGo()),this.upgrade.addEventListener("click",()=>this.openPanel("upgrade")),this.shop.addEventListener("click",()=>this.openPanel("shop")),this.index.addEventListener("click",()=>this.openPanel("index")),this.rebirth.addEventListener("click",()=>this.openPanel("rebirth")),this.wheelButton.addEventListener("click",()=>this.openWheel()),this.wheelClose.addEventListener("click",()=>this.hideWheel()),this.wheelModal.addEventListener("click",a=>{a.target===this.wheelModal&&!this.spinning&&this.hideWheel()}),this.wheelGo.addEventListener("click",()=>{this.spinning||!this.hud||(this.hud.wheelReady?this.actions.wheelFree():this.actions.wheelAd())}),this.reward.addEventListener("click",()=>this.actions.reward()),this.lineButtons.forEach(a=>{a.addEventListener("click",()=>{const l=Number(a.dataset.line??"0");this.actions.line(l)})}),this.needButton(t,"#modal-close").addEventListener("click",()=>this.close()),this.modal.addEventListener("click",a=>{a.target===this.modal&&this.close()})}isModalOpen(){return this.panel!==null||this.wheelOpen||this.adGateOpen}close(){if(this.adGateOpen)return;const t=this.panel==="index";this.hideWheel(),this.panel=null,this.panelLang=null,this.rebirthArmed=!1,this.modal.hidden=!0,this.sheetBody.replaceChildren(),this.clearPanelRefs(),t&&this.actions.indexToggle(!1)}playWheel(t,e){if(this.openWheel(),this.spinning)return;this.spinning=!0,this.wheelResult.hidden=!0;const n=t*60+30,s=this.wheelAngle,r=(s%360+360)%360;let a=(360-n)%360-r;a>=0&&(a-=360),a-=360*5;const l=s+a;this.wheelAngle=l;const h=window.matchMedia("(prefers-reduced-motion: reduce)").matches?420:4600;this.wheelRotor.style.transition="none",this.wheelRotor.style.transform=`rotate(${s}deg)`,window.requestAnimationFrame(()=>{this.wheelRotor.style.transition=`transform ${h}ms cubic-bezier(0.13, 0.72, 0.08, 1)`,this.wheelRotor.style.transform=`rotate(${l}deg)`}),window.setTimeout(()=>{this.spinning=!1;const u=this.wheelLabels[t];u&&(this.wheelResult.hidden=!1,this.wheelResult.textContent=u.textContent),e()},h+50)}showAdCountdown(t){var s;if(this.adGateOpen)return;this.adGateOpen=!0,this.adGate.hidden=!1,this.adTitle.textContent=Gi(((s=this.hud)==null?void 0:s.lang)??"ru","ui.adSoon");let e=3;this.adCount.textContent="3";const n=()=>{if(e-=1,e<=0){this.adGateOpen=!1,this.adGate.hidden=!0,t();return}this.adCount.textContent=String(e),window.setTimeout(n,1e3)};window.setTimeout(n,1e3)}update(t){this.hud=t;const e=(s,r)=>Gi(t.lang,s,r);document.documentElement.lang=t.lang,this.setText(this.coins,be(t.coins)),this.setText(this.gears,be(t.gears)),this.setText(this.psi,e("ui.psi",{n:be(t.psi)})),this.settings.setAttribute("aria-label",e("ui.settings")),this.paintOffer(t,e),this.paintCrush(t,e),this.paintLines(t,e),this.paintDock(this.upgrade,e("ui.upgradeShort"),t.dots.upgrade),this.upgrade.classList.toggle("is-pulse",t.upgradeReady),this.paintDock(this.shop,e("ui.shopShort"),t.dots.shop),this.paintDock(this.index,e("ui.indexShort"),t.dots.index),this.paintDock(this.rebirth,e("ui.rebirthShort"),t.dots.rebirth),this.rebirth.classList.toggle("is-off",t.rebirthLocked),this.paintDock(this.wheelButton,e("ui.wheelShort"),t.wheelReady),this.paintWheel(t,e);const n=this.reward.querySelector("b");n&&this.setText(n,t.boostLeft>0?Es(t.boostLeft):"x2"),this.reward.classList.toggle("is-on",t.boostLeft>0),this.reward.setAttribute("aria-label",t.boostLeft>0?e("ui.rewardOn",{time:Es(t.boostLeft)}):e("ui.reward")),this.paintCoach(t,e),this.paintTutorial(t,e),this.paintRush(t,e),this.paintToast(t,e),this.paintGauge(t,e),this.paintModal(t,e)}paintDock(t,e,n){const s=t.querySelector("small");s&&this.setText(s,e),t.classList.toggle("has-dot",n)}paintOffer(t,e){const n=t.offer,s=n?`${e(`item.${n.itemId}`)} · ${e(`mutation.${n.mutation}`)}
${e("ui.rewardTag",{n:be(t.crushReward)})} · ${n.psi} PSI`:e("ui.noOffer");this.setText(this.offerCard,s),this.offerCard.classList.toggle("is-next",t.focus==="crush"&&t.phase==="ready"&&n!==null)}paintCoach(t,e){const n=t.focus==="buy"?"ui.coachBuy":t.focus==="crush"?"ui.coachCrush":t.focus==="furnace"?"ui.coachFurnace":t.focus==="collect"?"ui.coachCollect":"",s=t.coach&&n!==""&&t.gauge===null;this.coach.hidden=!s,s&&this.setText(this.coach,e(n))}paintCrush(t,e){const n=this.crush.querySelector("strong"),s=this.crush.querySelector("small");if(!n||!s)return;const r=t.crushMode==="overload";n.textContent=e(r?"ui.overload":"ui.crush");const o=t.phase==="ready"&&!!t.pressItem&&t.pressItem.psi>He(t.psi),a=t.phase==="gauge"||t.phase==="overload"||t.phase==="ready"&&t.crushActive&&!o,l=o&&t.pressItem?e("ui.needPsi",{n:be(t.pressItem.psi)}):"";this.crush.classList.toggle("is-overload",r&&l===""),this.crush.classList.toggle("is-off",(!t.crushActive||o)&&l===""),this.crush.classList.toggle("is-hot",a&&!r&&l===""),this.crush.classList.toggle("is-next",t.focus==="crush"&&!a&&!o),this.crush.classList.toggle("is-need",l!==""),l?(n.textContent=l,s.textContent=e("ui.skip")):t.crushReward>0?s.textContent=e("ui.rewardTag",{n:be(t.crushReward)}):t.phase==="gauge"?s.textContent=e("ui.sweetTag"):s.textContent=""}paintTutorial(t,e){const n=t.tutorial,s=(n==null?void 0:n.target)==="crush"||(n==null?void 0:n.target)==="gauge";if(this.crush.classList.toggle("is-tutorial",s),this.gauge.classList.toggle("is-tutorial",(n==null?void 0:n.target)==="gauge"),this.index.classList.toggle("is-tutorial",(n==null?void 0:n.target)==="index"),this.wheelButton.classList.toggle("is-tutorial",(n==null?void 0:n.target)==="wheel"),!n){this.tutorial.hidden=!0;return}const r=n.step==="crush"?"ui.tutorialCrush":n.step==="sweet"?"ui.tutorialSweet":n.step==="overload"?"ui.tutorialOverload":n.step==="furnace"?"ui.tutorialFurnace":n.step==="index"?"ui.tutorialIndex":"ui.tutorialFinale";this.tutorial.hidden=!1,this.tutorial.classList.toggle("is-finale",n.finale),this.setText(this.tutorialText,e(r)),this.setText(this.tutorialSkip,e("ui.tutorialSkip")),this.tutorialSkip.hidden=n.finale,this.tutorialGo.hidden=!n.finale,n.finale&&this.setText(this.tutorialGo,e("ui.tutorialGo"))}paintRush(t,e){const n=t.rush;if(this.rush.hidden=!1,this.rush.classList.remove("rush-wait","rush-gold","rush-diamond","rush-rainbow","rush-legend"),!n.id){this.rush.classList.add("rush-wait"),this.setText(this.rushTitle,e("ui.rushWait",{time:Kc(n.left,!0)}));return}const s=n.id==="gold"?"ui.rushGold":n.id==="diamond"?"ui.rushDiamond":n.id==="rainbow"?"ui.rushRainbow":"ui.rushLegend";this.rush.classList.add(`rush-${n.id}`),this.setText(this.rushTitle,e("ui.rushActive",{name:e(s),time:Kc(n.left,!1)}))}paintToast(t,e){if(!t.toast){this.toast.hidden=!0;return}const n=t.toast.itemId?e(`item.${t.toast.itemId}`):"",s=t.toast.mutation?e(`mutation.${t.toast.mutation}`):"",r=t.toast.amount!==void 0?be(t.toast.amount):"",o=t.toast.amount!==void 0?String(t.toast.amount):"",a=t.toast.n!==void 0?String(t.toast.n):"";this.setText(this.toast,e(`toast.${t.toast.code}`,{item:n,mutation:s,amount:r,count:o,n:a})),this.toast.hidden=!1}paintGauge(t,e){const n=t.gauge;if(this.gauge.hidden=n===null,!n)return;if(this.gauge.classList.toggle("is-strain",n.strain),this.gaugeTitle.textContent=n.mode==="sweet"?e("ui.gaugeHint"):e("ui.overloadHint"),this.gaugeSweet.setAttribute("d",Nr(n.sweetMin,n.sweetMax,78)),n.mode==="overload"&&n.cap>0){const l=Math.min(1,Math.max(0,n.need/n.cap));this.gaugeHot.setAttribute("d",Nr(Math.max(0,l-.035),Math.min(1,l+.04),78))}else this.gaugeHot.setAttribute("d","");const s=n.strain?Math.sin(performance.now()/36)*.014:0,r=Math.min(1,Math.max(0,n.needle+s)),[o,a]=$a(r,68);this.gaugeNeedle.setAttribute("x2",o.toFixed(2)),this.gaugeNeedle.setAttribute("y2",a.toFixed(2)),this.gaugeLabel.textContent=`${Math.floor(n.force)} / ${Math.ceil(n.need)} PSI`}paintModal(t,e){this.panel&&(this.modal.hidden=!1,this.panelLang!==t.lang&&this.rebuildPanel(t,e),this.panel==="upgrade"&&this.patchUpgrade(t,e),this.panel==="shop"&&this.patchShop(t,e),this.panel==="index"&&this.patchIndex(t,e),this.panel==="rebirth"&&this.patchRebirth(t,e),this.panel==="settings"&&this.patchSettings(t,e))}openPanel(t){if(this.spinning||this.adGateOpen)return;const e=this.panel==="index";this.hideWheel(),this.panel=t,this.panelLang=null,this.rebirthArmed=!1,this.indexSig="",e&&t!=="index"&&this.actions.indexToggle(!1),t==="index"&&!e&&this.actions.indexToggle(!0)}rebuildPanel(t,e){this.panelLang=t.lang,this.sheetBody.replaceChildren(),this.clearPanelRefs(),this.needButton(this.modal,"#modal-close").textContent=e("ui.close"),this.panel==="upgrade"&&this.buildUpgrade(e),this.panel==="shop"&&this.buildShop(e),this.panel==="index"&&this.buildIndex(t,e),this.panel==="rebirth"&&this.buildRebirth(e),this.panel==="settings"&&this.buildSettings(e)}paintLines(t,e){this.lineButtons.forEach((n,s)=>{var h;const r=t.lines[s],o=n.querySelector("b"),a=n.querySelector("small");if(!r||!o||!a)return;o.textContent=e("ui.lineShort",{n:s+1}),!r.unlocked&&t.lineReserve[s]?a.textContent="50":r.unlocked?a.textContent="":a.textContent=be(r.unlockCost);const l=n.querySelector(".auto-badge"),c=r.unlocked&&r.auto;l&&(l.textContent=e("ui.autoBadge"),l instanceof HTMLElement&&(l.hidden=!c)),n.classList.toggle("is-auto",c),n.classList.toggle("is-on",r.unlocked&&t.activeLine===s),n.classList.toggle("is-off",!r.unlocked),n.classList.toggle("is-reserve",t.lineReserve[s]===!0),n.title=t.lineReserve[s]?e("ui.reserve"):e("ui.line",{n:s+1}),n.style.borderColor=((h=pi[s])==null?void 0:h.color)??""})}buildUpgrade(t){const e=document.createElement("h2");e.textContent=t("ui.upgradeTitle");const n=document.createElement("div");n.className="tabs",this.upgradeTabMain=document.createElement("button"),this.upgradeTabMain.type="button",this.upgradeTabMain.textContent=t("ui.upgradeTab"),this.upgradeTabSkins=document.createElement("button"),this.upgradeTabSkins.type="button",this.upgradeTabSkins.textContent=t("ui.skinTab"),this.upgradeTabMain.addEventListener("click",()=>{this.upgradeTab="main",this.hud&&this.patchSkins(this.hud,(r,o)=>{var a;return Gi(((a=this.hud)==null?void 0:a.lang)??"ru",r,o)})}),this.upgradeTabSkins.addEventListener("click",()=>{this.upgradeTab="skins",this.hud&&this.patchSkins(this.hud,(r,o)=>{var a;return Gi(((a=this.hud)==null?void 0:a.lang)??"ru",r,o)})}),n.append(this.upgradeTabMain,this.upgradeTabSkins),this.upgradeMain=document.createElement("div"),this.upgradeNow=document.createElement("p"),this.upgradeNext=document.createElement("p"),this.upgradeBuy=document.createElement("button"),this.upgradeBuy.type="button",this.upgradeBuy.addEventListener("click",()=>this.actions.upgrade());const s=document.createElement("h2");s.textContent=t("ui.nozzleTitle"),this.nozzleBox=document.createElement("div"),this.nozzleBox.className="grid2",this.upgradeMain.append(this.upgradeNow,this.upgradeNext,this.upgradeBuy,s,this.nozzleBox),this.upgradeSkins=document.createElement("div"),this.upgradeSkins.className="skin-grid",this.sheetBody.append(e,n,this.upgradeMain,this.upgradeSkins)}patchUpgrade(t,e){this.patchSkins(t,e),!(!this.upgradeNow||!this.upgradeNext||!this.upgradeBuy)&&(this.upgradeNow.textContent=`${e("ui.upgradeLine",{n:t.activeLine+1,cap:be(t.capPsi)})} · ${e("ui.upgradeNow",{psi:t.psi,level:t.pressLevel})}`,t.nextPsi!==null&&t.upgradeCost!==null?(this.upgradeNext.textContent=e("ui.upgradeNext",{psi:be(t.nextPsi)}),this.upgradeBuy.hidden=!1,t.upgradeReserve?(this.upgradeBuy.textContent=e("ui.reserve"),this.upgradeBuy.classList.add("is-off")):(this.upgradeBuy.textContent=e("ui.upgradeBuy",{cost:be(t.upgradeCost)}),this.upgradeBuy.classList.toggle("is-off",t.coins<t.upgradeCost))):(this.upgradeNext.textContent=e("ui.upgradeMax",{psi:be(t.capPsi)}),this.upgradeBuy.hidden=!0),this.fillNozzles(t,e))}fillNozzles(t,e){if(!this.nozzleBox)return;const n=`${t.nozzle}|${t.rebirths}|${t.lang}`;if(!(this.nozzleBox.dataset.sig===n&&this.nozzleBox.childElementCount>0)){this.nozzleBox.dataset.sig=n,this.nozzleBox.replaceChildren();for(const s of Ds){const r=document.createElement("div"),o=document.createElement("p"),a=s.id==="axe"?"ui.nozzleAxe":s.id==="waffle"?"ui.nozzleWaffle":"ui.nozzleFlat",l=s.id==="axe"?"ui.nozzleAxeInfo":s.id==="waffle"?"ui.nozzleWaffleInfo":"ui.nozzleFlatInfo";o.textContent=e(a);const c=document.createElement("p");c.textContent=e(l);const h=document.createElement("button");h.type="button",t.rebirths>=s.rebirth?t.nozzle===s.id?(h.textContent=e("ui.nozzleOn"),h.classList.add("is-on")):(h.textContent=e("ui.nozzleEquip"),h.addEventListener("click",()=>this.actions.nozzle(s.id))):(h.textContent=e("ui.nozzleNeed",{n:s.rebirth}),h.classList.add("is-off")),r.append(o,c,h),this.nozzleBox.append(r)}}}buildShop(t){const e=document.createElement("h2");e.textContent=t("ui.shopTitle");const n=document.createElement("div");n.className="shop-grid";const s=this.shopCard(t("ui.shopSmelt"),"smelt"),r=this.shopCard(t("ui.shopIncome"),"income"),o=this.shopCard(t("ui.shopSweet"),"presser"),a=this.shopCard(t("ui.shopAuto"),"auto");this.smeltText=s.text,this.smeltButton=s.button,this.incomeText=r.text,this.incomeButton=r.button,this.sweetText=o.text,this.sweetButton=o.button,this.autoText=a.text,this.autoButton=a.button,n.append(s.card,r.card,o.card,a.card),this.sheetBody.append(e,n)}shopCard(t,e){const n=document.createElement("div");n.className="shop-card";const s=document.createElement("b");s.textContent=t;const r=document.createElement("p"),o=document.createElement("button");return o.type="button",o.addEventListener("click",()=>this.actions.shop(e)),n.append(s,r,o),{card:n,text:r,button:o}}patchShop(t,e){!this.smeltText||!this.incomeText||!this.smeltButton||!this.incomeButton||!this.sweetText||!this.autoText||!this.sweetButton||!this.autoButton||(this.smeltText.textContent=e("ui.shopSmeltDesc",{rate:Ir(ea(t.smeltLevel))}),this.incomeText.textContent=e("ui.shopIncomeDesc",{rate:Ir(t.profit)}),this.sweetText.textContent=e("ui.shopSweetDesc",{pct:t.sweetPct,band:Math.round(vh(t.speedLevel.presser)*100)}),this.autoText.textContent=e("ui.shopAutoDesc",{rate:Ir(xh(t.speedLevel.porter))}),this.fillShopButton(this.smeltButton,t.smeltLevel,oi,t.smeltCost,t.gears,e),this.fillShopButton(this.incomeButton,t.incomeLevel,ai,t.incomeCost,t.gears,e),this.fillShopButton(this.sweetButton,t.speedLevel.presser,Oe,t.speedCost.presser,t.gears,e),this.fillShopButton(this.autoButton,t.speedLevel.porter,Oe,t.speedCost.porter,t.gears,e))}fillShopButton(t,e,n,s,r,o){if(s===null){t.textContent=o("ui.shopMaxed"),t.classList.add("is-off");return}t.textContent=o("ui.shopLevel",{level:e,max:n.length,cost:s}),t.classList.toggle("is-off",r<s)}buildIndex(t,e){const n=document.createElement("h2");n.textContent=e("ui.indexTitle"),this.indexInfo=document.createElement("p");const s=document.createElement("div");s.className="tabs";for(const o of we){const a=document.createElement("button");a.type="button",a.textContent=e(`mutation.${o.id}`),a.style.borderColor=`#${o.color.toString(16).padStart(6,"0")}`,a.addEventListener("click",()=>{this.indexTab=o.id,this.indexSig="",this.hud&&this.patchIndex(this.hud,(l,c)=>{var h;return Gi(((h=this.hud)==null?void 0:h.lang)??t.lang,l,c)})}),s.append(a)}const r=document.createElement("button");r.type="button",r.dataset.tab="forge",r.textContent=e("ui.tabForge"),r.addEventListener("click",()=>{this.indexTab="forge",this.indexSig="",this.hud&&this.patchIndex(this.hud,(o,a)=>{var l;return Gi(((l=this.hud)==null?void 0:l.lang)??t.lang,o,a)})}),s.append(r),this.indexGrid=document.createElement("div"),this.indexGrid.className="index-grid",this.forgeInfo=document.createElement("p"),this.forgeBox=document.createElement("div"),this.forgeBox.className="grid2",this.sheetBody.append(n,this.indexInfo,s,this.indexGrid,this.forgeInfo,this.forgeBox),this.indexSig=""}patchIndex(t,e){var g;if(!this.indexInfo||!this.indexGrid)return;const n=ta(),s=t.discovered.length,r=this.indexTab,o=r==="forge";if(this.forgeInfo&&(this.forgeInfo.hidden=!o),this.forgeBox&&(this.forgeBox.hidden=!o),this.indexGrid.hidden=o,this.sheetBody.querySelectorAll(".tabs button").forEach((v,m)=>{var b;const p=v.dataset.tab==="forge"?o:((b=we[m])==null?void 0:b.id)===r;v.classList.toggle("is-on",p)}),r==="forge"){this.indexInfo.textContent=e("ui.indexInfo",{have:s,total:n,pct:Math.floor(t.indexProgress*100)}),this.patchForge(t,e);return}const l=yh(t.discovered,r),c=Ge.length,h=l>=c,u=t.ingots.includes(r)?e("ui.forgeIngot",{pct:Math.round((Qo[r]??0)*100)}):t.ores.includes(r)?e("ui.forgeReady"):e("ui.forgeLocked");this.indexInfo.textContent=`${e("ui.indexInfo",{have:s,total:n,pct:Math.floor(t.indexProgress*100)})} ${e("ui.indexTab",{name:e(`mutation.${r}`),have:l,total:c})}${h?`. ${e("ui.indexOre",{status:u})}`:""}`;const d=`${t.lang}|${r}|${t.discovered.join("|")}`;if(d===this.indexSig)return;this.indexSig=d;const f=new Set(t.discovered);this.indexGrid.replaceChildren();for(const v of Ge){const m=`${v.id}:${r}`,p=document.createElement("div"),b=f.has(m);p.className=b?"cell":"cell locked";const M=((g=we.find(P=>P.id===r))==null?void 0:g.color)??16777215;p.style.borderColor=`#${M.toString(16).padStart(6,"0")}`;const _=document.createElement("img");_.className="thumb",_.alt="",_.draggable=!1,_.src=gu(v.id,r);const D=document.createElement("b");D.textContent=e(b?`item.${v.id}`:"ui.indexLocked");const C=document.createElement("span");C.textContent=b?e(`rarity.${v.rarity}`):"",p.append(_,D,C),this.indexGrid.append(p)}}buildRebirth(t){const e=document.createElement("h2");e.textContent=t("ui.rebirthTitle"),this.rebirthInfo=document.createElement("p"),this.rebirthButton=document.createElement("button"),this.rebirthButton.type="button",this.rebirthButton.addEventListener("click",()=>{if(!(!this.hud||this.hud.rebirthLocked)){if(!this.rebirthArmed){this.rebirthArmed=!0;return}this.rebirthArmed=!1,this.actions.rebirth(),this.close()}}),this.sheetBody.append(e,this.rebirthInfo,this.rebirthButton)}patchRebirth(t,e){!this.rebirthInfo||!this.rebirthButton||(this.rebirthInfo.textContent=t.rebirthLocked?e("ui.rebirthNeed"):e("ui.rebirthInfo",{mult:Ir(t.profit)}),this.rebirthButton.textContent=this.rebirthArmed?e("ui.rebirthConfirm"):e("ui.rebirth"),this.rebirthButton.classList.toggle("is-off",t.rebirthLocked))}buildSettings(t){const e=document.createElement("h2");e.textContent=t("ui.settingsTitle");const n=document.createElement("div");n.className="lang-switch";for(const r of["ru","en"]){const o=document.createElement("button");o.type="button",o.dataset.lang=r,o.textContent=r.toUpperCase(),o.addEventListener("click",()=>this.actions.setLang(r)),n.append(o)}const s=document.createElement("div");s.className="stack",this.settingsSound=document.createElement("button"),this.settingsSound.type="button",this.settingsSound.addEventListener("click",()=>this.actions.toggleSound()),this.settingsMusic=document.createElement("button"),this.settingsMusic.type="button",this.settingsMusic.addEventListener("click",()=>this.actions.toggleMusic()),s.append(this.settingsSound,this.settingsMusic),this.sheetBody.append(e,n,s)}patchSettings(t,e){this.sheetBody.querySelectorAll(".lang-switch button").forEach(n=>{n.classList.toggle("is-on",n.dataset.lang===t.lang)}),this.settingsSound&&(this.settingsSound.textContent=t.soundOn?e("ui.sfxOn"):e("ui.sfxOff")),this.settingsMusic&&(this.settingsMusic.textContent=t.musicOn?e("ui.musicOn"):e("ui.musicOff"))}patchForge(t,e){if(!this.forgeInfo||!this.forgeBox)return;this.forgeInfo.textContent=t.forgeMutation?`${e("ui.hall",{pct:t.hallPct})} · ${e("ui.forgeWork",{time:Es(t.forgeLeft)})}`:e("ui.forgeInfo",{pct:t.hallPct});const n=`${t.lang}|${t.ores.join(",")}|${t.ingots.join(",")}|${t.forgeMutation??""}|${Math.ceil(t.forgeLeft)}`;if(!(this.forgeBox.dataset.sig===n&&this.forgeBox.childElementCount>0)){this.forgeBox.dataset.sig=n,this.forgeBox.replaceChildren();for(const s of we){const r=document.createElement("div"),o=document.createElement("p"),a=Math.round((Qo[s.id]??0)*100);o.textContent=e(`mutation.${s.id}`);const l=document.createElement("button");l.type="button",t.ingots.includes(s.id)?(l.textContent=e("ui.forgeIngot",{pct:a}),l.classList.add("is-off")):t.forgeMutation===s.id?(l.textContent=e("ui.forgeWork",{time:Es(t.forgeLeft)}),l.classList.add("is-off")):t.ores.includes(s.id)?(l.textContent=e("ui.forgeSmelt",{mutation:e(`mutation.${s.id}`)}),l.addEventListener("click",()=>this.actions.forge(s.id))):(l.textContent=e("ui.forgeLocked"),l.classList.add("is-off")),r.append(o,l),this.forgeBox.append(r)}}}clearPanelRefs(){this.upgradeNow=null,this.upgradeNext=null,this.upgradeBuy=null,this.rebirthInfo=null,this.rebirthButton=null,this.smeltText=null,this.incomeText=null,this.smeltButton=null,this.incomeButton=null,this.indexInfo=null,this.indexGrid=null,this.nozzleBox=null,this.forgeInfo=null,this.forgeBox=null,this.sweetText=null,this.autoText=null,this.sweetButton=null,this.autoButton=null,this.settingsSound=null,this.settingsMusic=null,this.upgradeTabMain=null,this.upgradeTabSkins=null,this.upgradeMain=null,this.upgradeSkins=null}buildWheelFace(){["💰","⚙","⚡","🔥","⚙","💎"].forEach((e,n)=>{const s=document.createElement("div");s.className="slice",s.style.transform=`rotate(${n*60+30}deg)`;const r=document.createElement("span");r.textContent=e,s.append(r),this.wheelRotor.append(s),this.wheelLabels.push(r)})}openWheel(){this.adGateOpen||(this.panel&&(this.panel=null,this.panelLang=null,this.rebirthArmed=!1,this.modal.hidden=!0,this.sheetBody.replaceChildren(),this.clearPanelRefs()),this.wheelOpen=!0,this.wheelModal.hidden=!1)}hideWheel(){this.spinning||(this.wheelOpen=!1,this.wheelModal.hidden=!0,this.wheelResult.hidden=!0)}paintWheel(t,e){if(!this.wheelOpen)return;const n=be(t.wheelBag),s=be(t.wheelBag*5),r=[`💰 ${n}`,"⚙ +10","⚡ x2","🔥 x2","⚙ +25",`💎 ${s}`];this.wheelLabels.forEach((o,a)=>{const l=r[a]??"";o.textContent!==l&&(o.textContent=l)}),this.wheelTitle.textContent=e("ui.wheelTitle"),this.wheelClose.textContent=e("ui.close"),this.wheelStatus.textContent=t.wheelReady?e("ui.wheelReady"):e("ui.wheelWait",{time:Es(t.wheelLeft)}),this.wheelGo.disabled=this.spinning,this.wheelGo.textContent=this.spinning?e("ui.wheelSpin"):t.wheelReady?e("ui.wheelFree"):e("ui.wheelAd")}patchSkins(t,e){var c,h;if(!this.upgradeSkins||!this.upgradeMain)return;const n=this.upgradeTab==="skins";this.upgradeSkins.hidden=!n,this.upgradeMain.hidden=n,(c=this.upgradeTabMain)==null||c.classList.toggle("is-on",!n),(h=this.upgradeTabSkins)==null||h.classList.toggle("is-on",n);const s=Ls.map(u=>t.coins>=u.cost?"1":"0").join(""),r=Is.map(u=>t.coins>=u.cost?"1":"0").join(""),o=`${t.lang}|${t.pressSkin}|${t.furnaceSkin}|${t.ownedPress.join(",")}|${t.ownedFurnace.join(",")}|${s}|${r}`;if(this.upgradeSkins.dataset.sig===o&&this.upgradeSkins.childElementCount>0)return;this.upgradeSkins.dataset.sig=o,this.upgradeSkins.replaceChildren();const a=document.createElement("h2");a.textContent=e("ui.skinPress"),this.upgradeSkins.append(a);for(const u of Ls)this.upgradeSkins.append(this.skinRow("press",u,t,e));const l=document.createElement("h2");l.textContent=e("ui.skinFurnace"),this.upgradeSkins.append(l);for(const u of Is)this.upgradeSkins.append(this.skinRow("furnace",u,t,e))}skinRow(t,e,n,s){const r=document.createElement("div");r.className="skin-tile";const o=document.createElement("div");o.className="skin-art",o.innerHTML=ox(t,e.id);const a=document.createElement("b"),l=document.createElement("p"),h=`ui.skin${e.id[0].toUpperCase()+e.id.slice(1)}`;a.textContent=s(h),l.textContent=s(`${h}Info`);const u=(t==="press"?n.ownedPress:n.ownedFurnace).some(g=>g===e.id),d=(t==="press"?n.pressSkin:n.furnaceSkin)===e.id,f=document.createElement("button");return f.type="button",u&&d?(f.textContent=s("ui.skinWorn"),f.classList.add("is-on")):u?(f.textContent=s("ui.skinWear"),f.addEventListener("click",()=>this.actions.skin(t,e.id))):e.ad?(f.textContent=s("ui.skinVideo"),f.addEventListener("click",()=>this.actions.skin(t,e.id))):(f.textContent=s("ui.skinBuy",{cost:be(e.cost)}),f.classList.toggle("is-off",n.coins<e.cost),f.addEventListener("click",()=>this.actions.skin(t,e.id))),r.append(o,a,l,f),r}setText(t,e){t.textContent!==e&&(t.textContent=e)}need(t,e){const n=t.querySelector(e);if(!n)throw new Error(e);return n}needButton(t,e){const n=this.need(t,e);if(!(n instanceof HTMLButtonElement))throw new Error(e);return n}needPath(t,e){const n=t.querySelector(e);if(!(n instanceof SVGPathElement))throw new Error(e);return n}needLine(t,e){const n=t.querySelector(e);if(!(n instanceof SVGLineElement))throw new Error(e);return n}}function ox(i,t){if(i==="furnace"){const r=t==="emerald"?"#1e8f5a":t==="quantum"?"#3a2a88":"#d07a52",o=t==="emerald"?"#146b42":t==="quantum"?"#6a4dff":"#6d564c",a=t==="emerald"?"#39f08a":t==="quantum"?"#49d6ff":"#ff6a2a";return`<svg viewBox="0 0 88 64" aria-hidden="true"><rect x="16" y="16" width="56" height="40" rx="10" fill="${r}"/><rect x="38" y="4" width="14" height="16" rx="4" fill="${o}"/><rect x="30" y="30" width="28" height="16" rx="4" fill="#1a120e"/><ellipse cx="44" cy="38" rx="8" ry="5" fill="${a}"/><rect x="24" y="18" width="40" height="4" rx="2" fill="${a}" opacity="0.85"/></svg>`}const e=t==="gold"?"#8a6412":t==="cyber"?"#2430c8":t==="inferno"?"#6a1a0c":"#1e3a5f",n=t==="gold"?"#f6d56a":t==="cyber"?"#7af6ff":t==="inferno"?"#ff5a1f":"#d5dde6",s=t==="gold"?"#ffe08a":t==="cyber"?"#b388ff":t==="inferno"?"#ffb020":"#8ec5ff";return`<svg viewBox="0 0 88 64" aria-hidden="true"><rect x="16" y="6" width="56" height="10" rx="3" fill="${e}"/><rect x="18" y="14" width="8" height="36" rx="3" fill="${e}"/><rect x="62" y="14" width="8" height="36" rx="3" fill="${e}"/><rect x="28" y="18" width="32" height="14" rx="4" fill="${n}" stroke="${s}" stroke-width="2"/><rect x="24" y="34" width="40" height="5" rx="2" fill="${s}"/><rect x="14" y="50" width="60" height="8" rx="3" fill="#9aa3ad"/></svg>`}function $a(i,t){const e=Math.PI*(1-Math.min(1,Math.max(0,i)));return[110+Math.cos(e)*t,112-Math.sin(e)*t]}function Nr(i,t,e){if(t-i<=.001)return"";const[n,s]=$a(i,e),[r,o]=$a(t,e),a=t-i>.5?1:0;return`M ${n.toFixed(2)} ${s.toFixed(2)} A ${e} ${e} 0 ${a} 1 ${r.toFixed(2)} ${o.toFixed(2)}`}class ax{constructor(){E(this,"sdk",new Qv);E(this,"audio",new Ru);E(this,"state",null);E(this,"scene",null);E(this,"ui",null);E(this,"raf",0);E(this,"last",0);E(this,"adActive",!1);E(this,"saveTimer",0);E(this,"started",!1);E(this,"rewardLock",!1)}async start(){if(this.started)return;this.started=!0;try{await this.sdk.init()}catch{}document.documentElement.dataset.platform=this.sdk.kind,document.documentElement.dataset.appId=String(this.sdk.id);const t=document.getElementById("boot");t&&(t.textContent=this.sdk.language==="ru"?"Гидравлический пресс Tycoon":"Hydraulic Press Tycoon");const e=yd(await this.sdk.loadData()),n=new vd(e,this.sdk.language);this.state=n,this.audio.setSfx(n.hud().soundOn),this.audio.setMusic(n.hud().musicOn);const s=document.getElementById("app");if(!s)return;const r=document.createElement("div");r.id="view";const o=document.createElement("div");o.id="hud",s.append(r,o);const a=new Lv(r),l=new rx(o,{setLang:u=>n.setLang(u),toggleSound:()=>{this.audio.setSfx(n.toggleSound())},toggleMusic:()=>{this.audio.setMusic(n.toggleMusic())},tap:()=>{this.audio.unlock(),this.audio.playClick()},hold:u=>n.hold(u),skip:()=>{this.audio.unlock(),n.skip()},warehouse:()=>{this.audio.unlock(),n.loadWarehouse()},crush:()=>{this.audio.unlock(),n.crush()},furnace:()=>{this.audio.unlock(),n.toFurnace()},upgrade:()=>{this.audio.unlock(),n.upgradePress()},shop:u=>{this.audio.unlock(),n.buyShop(u)},rebirth:()=>{this.audio.unlock(),n.rebirth()&&this.interstitial()},line:u=>{this.audio.unlock(),n.selectLine(u)},robot:u=>{this.audio.unlock(),n.buyRobot(u)},nozzle:u=>{this.audio.unlock(),n.equipNozzle(u)},forge:u=>{this.audio.unlock(),n.startForge(u)},reward:()=>{this.audio.unlock(),!(n.hud().boostLeft>0)&&this.withReward(()=>n.activateBoost()).then(u=>{u&&this.audio.playCoins()})},wheelFree:()=>{var d;this.audio.unlock();const u=n.startWheel("free");u&&(this.save(),this.audio.playWheel(),(d=this.ui)==null||d.playWheel(u.index,()=>{const f=n.finishWheel();this.save(),f&&this.interstitial()}))},wheelAd:()=>{this.audio.unlock(),!n.hud().wheelReady&&this.withReward(()=>{var d;const u=n.startWheel("ad");u&&(this.audio.playWheel(),(d=this.ui)==null||d.playWheel(u.index,()=>{n.finishWheel(),this.save()}))})},skin:(u,d)=>{this.audio.unlock(),n.buySkin(u,d)==="ad"&&this.withReward(()=>n.grantSkin(u,d))},tutorialSkip:()=>{n.skipTutorial(),this.save()},tutorialGo:()=>{n.finishTutorial(),this.save()},indexToggle:u=>{n.notifyIndex(u)&&this.save()}});this.scene=a,this.ui=l,sx(),this.sdk.setLifecycle({onPause:()=>{this.adActive||(this.adActive=!0,this.audio.pushSuspend())},onResume:()=>{this.adActive&&(this.adActive=!1,this.last=performance.now(),this.audio.popSuspend())}});const c=()=>{const u=document.hidden||!document.hasFocus();this.audio.setPageHidden(u),document.hidden&&this.save()};document.addEventListener("visibilitychange",c),window.addEventListener("blur",c),window.addEventListener("focus",()=>{this.last=performance.now(),c()}),window.addEventListener("pointerdown",()=>void this.audio.unlock()),window.addEventListener("keydown",u=>this.onKey(u)),window.addEventListener("keyup",u=>{var d;(u.code==="Space"||u.code==="Enter"||u.code==="KeyB")&&((d=this.state)==null||d.hold(!1))});const h=performance.now();this.last=h,a.update(.016,n.visual()),l.update(n.hud()),t==null||t.remove(),this.sdk.ready(),this.raf=requestAnimationFrame(u=>this.frame(u))}destroy(){var t;cancelAnimationFrame(this.raf),(t=this.scene)==null||t.destroy()}frame(t){var a,l,c;this.raf=requestAnimationFrame(h=>this.frame(h));const e=this.state,n=this.scene,s=this.ui;if(!e||!n||!s)return;const r=Math.min(.05,(t-this.last)/1e3);if(this.last=t,!this.adActive&&!document.hidden&&r>0){const h=e.hitFrozen();e.tick(r),n.update(h?0:r,e.visual());for(const u of e.pullEvents())u.type==="sfx"&&u.sound?(this.audio.playCrush(u.itemId??"",u.mutation??"normal",u.sound),u.sweet&&this.audio.playSweet(),u.nozzle==="axe"&&this.audio.playAxe()):u.type==="press"?this.audio.playHydraulic():u.type==="steam"?this.audio.playSteam():u.type==="coins"?this.audio.playCoins():u.type==="pop"?((a=this.scene)==null||a.pop(u.amount??0,u.sweet===!0),(u.amount??0)>0&&this.audio.playCoins()):u.type==="fx"&&u.sound&&u.mutation?(l=this.scene)==null||l.crushFx(u.sound,u.mutation,u.itemId??"",u.sweet===!0):u.type==="fountain"?((c=this.scene)==null||c.fountain(u.amount??0),(u.amount??0)>0&&this.audio.playCoins()):u.type==="alert"&&this.audio.playAlert();e.consumeTutorialSync()&&this.save(),this.saveTimer+=r,this.saveTimer>5&&e.isDirty()&&(this.saveTimer=0,this.save())}s.update(e.hud())}onKey(t){const e=this.state,n=this.ui;if(!(!e||!n)&&(t.code==="Space"&&t.preventDefault(),!t.repeat)){if(t.code==="Escape"){n.close();return}n.isModalOpen()||(t.code==="Space"||t.code==="Enter"||t.code==="KeyB"?(this.audio.unlock(),e.hold(!0),e.crush()):t.code==="KeyX"?e.skip():t.code==="KeyV"&&e.hud().boostLeft<=0&&this.sdk.showRewardedAd(()=>e.activateBoost()).then(s=>{s?this.audio.playCoins():e.notifyAdFail()}))}}interstitial(){var t;this.sdk.fullscreenReady()&&((t=this.ui)==null||t.showAdCountdown(()=>{this.sdk.showFullscreenAd()}))}async withReward(t){var e;if(this.rewardLock)return!1;this.rewardLock=!0;try{const n=await this.sdk.showRewardedAd(t);return n||(e=this.state)==null||e.notifyAdFail(),n}finally{this.rewardLock=!1}}save(){const t=this.state;t&&(t.clearDirty(),this.sdk.saveData(t.toSave()))}}const lx=new ax;lx.start();
