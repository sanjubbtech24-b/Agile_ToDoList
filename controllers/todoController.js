const todoModel = require("../model/todomodel");

//create todo
const createTodoController = async (req, res) => {
    try {
        const { title, description, dueDate } = req.body;

        const userId = req.user.id; 
        if (!title || !description) {
            return res.status(400).send({
                success: false,
                message: 'please provide title and description'
            });
        }

        const todo = new todoModel({
            title,
            description,
            dueDate,
            createdBy: userId 
        });

        const result = await todo.save();

        res.status(201).send({
            success: true,
            message: "Your task has been created",
            result,
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'error in creating todo api',
            error
        });
    }
};
//get todo
const getTodoController = async(req,res) =>{
    try {
        //get userid
        const userId = req.user.id;
        //validate
        if(!userId){
            return res.status(404).send({
                success: false,
                message:"No user found with this id"
            });
        }
        // find task
        const todos = await todoModel.find({createdBy:userId});
        if(!todos){
            return res.status(404).send({
                success: true,
                message:"You have no tasks",
                todos
            });
        }
        res.status(200).send({
            success:true,
            message:"Your todos",
            todos
        });
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message:"Error in get todo api",
            error
        });
    }
};

//delete api
const deleteTodoController = async(req,res) =>{
    try {
        //get userid
        const {id} = req.params;
        //validate
        if(!id){
            return res.status(404).send({
                success: false,
                message:"No Task found with this id"
            });
        }
        // find task
        const todo = await todoModel.findByIdAndDelete({_id:id});
        if(!todo){
            return res.status(404).send({
                success: false,
                message:"No task found",
                
            });
        }
        res.status(200).send({
            success:true,
            message:"Your Task has been deleted",
            
        });
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message:"Error in delete todo api",
            error
        });
    }
};

//update
const updateTodoController = async(req,res) =>{
    try {
        //get userid
        const {id} = req.params;
        //validate
        if(!id){
            return res.status(404).send({
                success: false,
                message:"Please provide todo id"
            });
        }
        const data = req.body;
        // update
        const todo = await todoModel.findByIdAndUpdate(id,{$set:data},{returnOriginal:false});
        res.status(200).send({
            success:true,
            message:"Your Task has been updated",
            todo
        });
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message:"Error in update todo api",
            error
        });
    }
};
module.exports = {createTodoController, getTodoController, deleteTodoController, updateTodoController};