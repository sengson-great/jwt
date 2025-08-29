const { sign, verify } = require('jsonwebtoken');
const JWT_SECRET = 'your_jwt_secret_key';
const JWT_EXPIRATION = '1y'; // 1 year

const generateToken = (user) => {
    const payload = {
        id: user._id,
        username: user.username
    };
    return sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
}

const validateToken = (req, res, next) => {
    console.log("Checking token..."); // Debug log
    const token = req.cookies?.token;
    console.log("Token:", token); // Log the token
    
    if (!token) {
        console.log("❌ No token found");
        return res.status(401).json({ error: "Unauthorized" });
    }

    try {
        const decoded = verify(token, "your_jwt_secret_key");
        console.log("✅ Valid token, user:", decoded); // Log decoded user
        req.user = decoded;
        next();
    } catch (err) {
        console.log("❌ Invalid token:", err.message);
        res.clearCookie('token');
        return res.status(403).json({ error: "Forbidden" });
    }
};

module.exports = {
    generateToken,
    validateToken
};