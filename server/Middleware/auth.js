import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        console.log("token from the auth page = ", token);

    
        if (!token) {
            return res.status(401).json({ message: "No token provided. Unauthorized." });
        }

        const decoded = jwt.verify(token, process.env.SECRET_KEY);

        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token." });
    }
};
