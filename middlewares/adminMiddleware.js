module.exports = (req, res, next) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).send({
                success: false,
                message: "Access denied. Admin only"
            });
        }
        next();
    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Admin middleware error",
            error
        });
    }
};