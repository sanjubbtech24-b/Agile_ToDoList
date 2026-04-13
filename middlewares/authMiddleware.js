const JWT = require('jsonwebtoken');

module.exports = async (req, res, next) => {
    try {
        const authHeader = req.headers['authorization'];

        // ✅ Step 1: Check if header exists
        if (!authHeader) {
            return res.status(401).send({
                success: false,
                message: "No token provided"
            });
        }

        // ✅ Step 2: Check format "Bearer token"
        if (!authHeader.startsWith("Bearer ")) {
            return res.status(401).send({
                success: false,
                message: "Invalid token format"
            });
        }

        const token = authHeader.split(" ")[1];

        // ✅ Step 3: Verify token
       const userModel = require("../model/usermodel");

       const decode = JWT.verify(token, process.env.JWT_SECRET);

// fetch full user
       const user = await userModel.findById(decode.id);

       req.user = user;

        next();

    } catch (error) {
        console.log(error);

        return res.status(401).send({
            success: false,
            message: "Invalid or expired token",
            error
        });
    }
};