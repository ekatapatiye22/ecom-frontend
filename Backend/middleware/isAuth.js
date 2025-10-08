import jwt from 'jsonwebtoken';

const isAuth = (req, res, next) => {
    try {
        let token = req.cookies.token;
        
        if (!token) {
            return res.status(401).json({ message: "No token provided" });
        }

        let verifyToken = jwt.verify(token, process.env.JWT_SECRET);
        
        req.userId = verifyToken.id; 
        
        next();

    } catch (error) {
        return res.status(401).json({ message: `Access denied: ${error.message}` });
    }
}

export default isAuth;