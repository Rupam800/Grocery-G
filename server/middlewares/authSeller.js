import jwt from 'jsonwebtoken';

const authSeller= async(req, res, next)=>{
    const {sellerToken} = req.cookies;
    console.log(`the token is working ${sellerToken}`)

    if(!sellerToken){
        return res.json({ success:false, message: 'not Authorized'});

    }

    try {
        const tokenDecode = jwt.verify(sellerToken, process.env.JWT_SECRET)
        
        if(tokenDecode.email === process.env.SELLER_EMAIL){
           
            next();
        }else{
            return res.json({ success:false, message: 'not Authorized'});
        }
        
    } catch (error) {
         res.json({ success:false, message: error.message});
    }
}



export default authSeller;