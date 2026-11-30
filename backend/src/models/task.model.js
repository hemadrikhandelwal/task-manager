import mongoose from "mongoose"

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required"],
        trim: true

    },
    description: {
        type: String,
        trim: true,
        default: ""
    },
    status: {
        type: String,
        default: "active",
        enum: ["active", "completed"],
    }

}, { timestamps: true }
)

const task = mongoose.model("Task", taskSchema)

export default task

