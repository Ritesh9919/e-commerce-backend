import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'


//routers
 import authRouter from './routes/auth.routes.js'

// initialize the app and basic middlewares
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin:"*",
    credentials:true,
    methods:["GET", "POST", "PUT", "PATCH", "DELETE"]
}))


app.get('/', (req, res)=> {
    res.send("Hello World")
})

// routers
app.use('/api/auth', authRouter)

export {app}