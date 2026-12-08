const {send,requireAdmin}=require('./lib/common');module.exports=(req,res)=>{const ok=requireAdmin(req,res);if(!ok)return;return send(res,200,{ok:true});};
