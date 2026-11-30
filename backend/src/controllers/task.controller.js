import Task from "../models/task.model.js";

export const createTask = async (req, res, next) => {
    try {

        const { title, description } = req.body || {}
        const task = await Task.create({
            title, description
        });

        res.status(201).json({
            success: true,
            message: 'Task created successfully',
            data: task
        })
    }
    catch (err) {
        next(err)
    }
}

export const getAllTask = async (req, res, next) => {
    try {
        const task = await Task.find()
        res.status(200).json({
            success: true,
            message: 'Task fetch successfully',
            data: task

        })
    }

    catch (err) {
        next(err)
    }

}

export const getTaskById = async (req, res, next) => {
    const id = req.params.id
    try {
        const task = await Task.findById(id)
        res.status(200).json({
            status: "success",
            data: task,
            message: "fetched task by id"
        })
    }

    catch (err) {
        next(err)
    }
}



export const deleteTask = async (req, res, next) => {
    try {
        const id = req.params.id;

        const deletedTask = await Task.findOneAndDelete(id)
        res.status(200).json({
            status: "sucess",
            message: "Task delted sucessfully"
        })
    }
    catch (err) {
        next(err)
    }

}

