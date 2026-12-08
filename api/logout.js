const {send}=require('./lib/common');module.exports=(req,res)=>{res.setHeader('Set-Cookie','pb29_admin=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0');return send(res,200,{ok:true});};
