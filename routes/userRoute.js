
const express = require('express');
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");
const { regicont, logincont, getAllUsersWithTodos, deleteUserWithTodos } = require("../controllers/userController");


//router object
const router = express.Router();

console.log("UserRoute Loaded...");
//routes
router.get('/test', (req,res)=>{
    res.send("User route working");
});
//REGISTER || POST
router.post('/register', regicont);

//LOGIN || POST
router.post('/login', logincont);

// ADMIN: get all users + todos
router.get('/admin/users', authMiddleware, adminMiddleware, getAllUsersWithTodos);

// ADMIN: delete user
router.delete('/admin/user/:id', authMiddleware, adminMiddleware, deleteUserWithTodos);

//export
module.exports = router;