import express from "express";
import TaskRoutes from './routes/task.routes.js'
import { errorHandler, notFound } from "./middleware/error.middleware.js";

const app = express()

app.use(express.json())

app.use('/api/v1', TaskRoutes)


app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        env: process.env.NODE_ENV || 'development'
    })
})

app.use(notFound)
app.use(errorHandler)





export default app 