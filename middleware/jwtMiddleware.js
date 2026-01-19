const jwt = require('jsonwebtoken')

const jwtMiddleware = (req, res, next) => {
    console.log("Inside Route Middleware");
    //find token
    console.log(req.headers);
    const token =req.headers.authorization.slice(7)
    console.log(token)
    //verify token
    try {
        const jwtVerification = jwt.verify(token, process.env.jwtKey)
        console.log(jwtVerification);
        req.payload=jwtVerification.email
        console.log(req.payload);
        
        next()
    }
    catch (err) {
        res.status(401).json("Autharisation Error:", err)
    }
}
module.exports = jwtMiddleware