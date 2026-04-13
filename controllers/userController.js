const userModel = require("../model/usermodel");
const bcrypt = require('bcryptjs');
const JWT = require('jsonwebtoken');
//REGISTER
const regicont = async (req,res) =>{
    try{
        const { username,email,password, role} = req.body
        //validation
        if(!username || !email || !password){
            return res.status(500).send({
                success:false,
                message:'Please provide All Fields'
            });
        }
        //check existing user
        const existingUser = await userModel.findOne({email})
        if(existingUser){
            return res.status(500).send({
                success:false,
                message:'User already exists'
            });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedpassword = await bcrypt.hash(password,salt); 
    
        //save user 
        const newUser = new userModel({username, email, password:hashedpassword, role: role || "user"});
        await newUser.save()

        return res.status(201).send({
                success:true,
                message:'User Registration Successful'
            })
    }catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Register API',
            error
        });
    }
};

//LOGIN
const logincont = async (req, res) => {
    console.log("LOGIN API HIT");
    console.log("BODY:", req.body);

    try {
        const { email, password, role } = req.body;

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(404).send({
                success: false,
                message: 'Invalid email or Password'
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).send({
                success: false,
                message: 'Invalid credentials'
            });
        }
        
        if (role && (user.role || "user") !== role) {
            return res.status(403).send({
            success: false,
            message: `You are not authorized as ${role}`
    });
}
        const token = await JWT.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "28d" }
        );

        return res.status(200).send({
            success: true,
            message: "User Login Successful",
            token,
            user: {
                id: user._id,
                email: user.email,
                username: user.username,
                role: user.role 
            },
        });

    } catch (error) {
        console.log("ERROR:", error); // 👈 VERY IMPORTANT
        return res.status(500).send({
            success: false,
            message: 'Login API Error',
            error
        });
    }
};

const todoModel = require("../model/todomodel");

const getAllUsersWithTodos = async (req, res) => {
    try {
        const users = await userModel.find({ role: "user" }).select("-password");

        const data = await Promise.all(
            users.map(async (user) => {
                const todos = await todoModel.find({ createdBy: user._id });

                return {
                    user,
                    todos
                };
            })
        );

        res.status(200).send({
            success: true,
            data
        });

    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error fetching users",
            error
        });
    }
};

const deleteUserWithTodos = async (req, res) => {
    try {
        const { id } = req.params;

        // delete todos first
        await todoModel.deleteMany({ createdBy: id });

        // delete user
        await userModel.findByIdAndDelete(id);

        res.status(200).send({
            success: true,
            message: "User and their todos deleted"
        });

    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error deleting user",
            error
        });
    }
};
module.exports = { regicont, logincont, getAllUsersWithTodos, deleteUserWithTodos};