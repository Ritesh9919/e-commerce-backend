import { app } from "./app.js";
import connectDB from "./config/db.js";
const PORT = process.env.PORT || 8000;

// server and database connection
connectDB()
.then(()=> {
  app.listen(PORT, ()=> {
    console.log(`Server is running on port:${PORT}`)
})
})
.catch((err)=> {
    console.error("MongoDB connection failed", err)
})

