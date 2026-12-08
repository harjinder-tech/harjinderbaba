const crypto = require('crypto');
const PREFIX = 'pb29:ticker:';
function env(name){ const v=process.env[name]; if(!v) throw new Error('Missing environment variable: '+name); return v; }
async function redis(command){
  const url=env('UPSTASH_REDIS_REST_URL').replace(/\/$/,'');
  const token=env('UPSTASH_REDIS_REST_TOKEN');
  const r=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(command)});
  const j=await r.json(); if(!r.ok || j.error) throw new Error(j.error||'Redis request failed'); return j.result;
}
function send(res,status,data){res.status(status).setHeader('Content-Type','application/json; charset=utf-8').send(JSON.stringify(data));}
function readBody(req){return new Promise((resolve,reject)=>{let raw='';req.on('data',c=>{raw+=c;if(raw.length>300000)reject(new Error('Request too large'));});req.on('end',()=>{try{resolve(raw?JSON.parse(raw):{});}catch(e){reject(e);}});});}
function sign(value){return crypto.createHmac('sha256',env('SESSION_SECRET')).update(value).digest('base64url');}
function sessionCookie(username){const payload=Buffer.from(JSON.stringify({u:username,e:Date.now()+8*60*60*1000})).toString('base64url');return payload+'.'+sign(payload);}
function validSession(req){
 const raw=req.headers.cookie||''; const m=raw.match(/(?:^|;\s*)pb29_admin=([^;]+)/); if(!m)return false;
 const parts=decodeURIComponent(m[1]).split('.');if(parts.length!==2)return false;
 const expected=sign(parts[0]);const a=Buffer.from(parts[1]);const b=Buffer.from(expected);
 if(a.length!==b.length||!crypto.timingSafeEqual(a,b))return false;
 try{const p=JSON.parse(Buffer.from(parts[0],'base64url').toString());return p.u===process.env.ADMIN_USERNAME&&p.e>Date.now();}catch(e){return false;}
}
function requireAdmin(req,res){if(!validSession(req)){send(res,401,{error:'Admin login required'});return false;}return true;}
function randomToken(){return crypto.randomBytes(24).toString('base64url');}
const DEFAULT_STATE={top:{texts:['SECOND PRIZE','HERAN (LUDHIANA) HOCKEY TOURNAMENT','CONTACT NUMBER:-'],color:'#39316f',textColor:'#ffffff',lineColor:'#ffffff',mode:'scroll',speed:16,show:true,cells:[0,1,2].map(()=>({bg:'#39316f',weight:900,size:22,mode:'scroll',speed:16,altText:'',flashSpeed:2}))},bottom:{texts:['31000/-','UPCOMING EVENTS','96467-68412'],color:'#292929',textColor:'#ffffff',lineColor:'#ffffff',mode:'scroll',speed:16,show:true,cells:[0,1,2].map(()=>({bg:'#292929',weight:900,size:22,mode:'scroll',speed:16,altText:'',flashSpeed:2})) ,rotatePhones:true,phones:['96467-68412','95306-15057','96530-79174'],phoneFlashSpeed:2},height:7.2,bottomOffset:2};
module.exports={env,redis,send,readBody,sessionCookie,validSession,requireAdmin,randomToken,PREFIX,DEFAULT_STATE};
