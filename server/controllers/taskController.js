import Task from "../models/Task.js";

//Get all Task
export const getTasks = async(req, res) =>{
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });
        res.status(200).json(tasks);
    } catch(err){
        res.status(500).json({ msg: err.msg });
    }
}

//Create a Task
export const createTask = async (req, res) => {
    try{
        const tasks = await Task.create(req.body);
        res.status(201).json(task);
    } catch(err) {
        res.json(500).json({ msg: err.msg });
    }
};