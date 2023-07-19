import dotenv from 'dotenv'
dotenv.config()
import express from 'express';
import cors from 'cors'
const app = express();
// database
import connectDB from './db/connect.js';

// // product router
import AuthRouter from './routes/AuthRoute.js';
import coursesRouter from './routes/CoursesRoute.js';
import webstateRouter from './routes/WebStateRoute.js';


import errorHandlerMiddleware from './middleware/error-handler.js'

app.use(express.json());
app.use(cors())


app.use('/api/v1/auth', AuthRouter);
app.use('/api/v1/courses', coursesRouter);
app.use('/api/v1/webstate', webstateRouter);


app.get('/', (req, res) => {
    res.send('sabi_consult app backend')
})






app.use(errorHandlerMiddleware)

const port = process.env.PORT || 5000

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI)
        app.listen(port, () => {
            console.log(`Server is listening on port ${port}...`)
        })
    } catch (error) {
        console.log(error)
    }
}

start()