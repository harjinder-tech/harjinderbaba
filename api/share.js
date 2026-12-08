const {send,readBody,redis,PREFIX}=require('./lib/common');
module.exports=async(req,res)=>{try{const token=String(req.query.token||'');if(!/^[A-Za-z0-9_-]{20,100}$/.test(token))return send(res,400,{error:'Invalid link'});const key=PREFIX+'share:'+token;const raw=await redis(['GET',key]);if(!raw)return send(res,410,{error:'This link has expired or has been revoked'});const rec=JSON.parse(raw);if(rec.expiresAt<=Date.now()){await redis(['DEL',key]);await redis(['SREM',PREFIX+'ids',token]);return send(res,410,{error:'This link has expired'});}
 if(req.method==='GET')return send(res,200,{state:rec.state,expiresAt:rec.expiresAt,operatorName:rec.operatorName});
 if(req.method==='PUT'){const b=await readBody(req);if(!b.state||typeof b.state!=='object')return send(res,400,{error:'Missing state'});const updated={...rec,state:b.state};const ttl=Math.max(1,Math.ceil((rec.expiresAt-Date.now())/1000));await redis(['SET',key,JSON.stringify(updated),'EX',ttl]);return send(res,200,{ok:true});}
 return send(res,405,{error:'Method not allowed'});
 }catch(e){return send(res,500,{error:'Server error'});}};
