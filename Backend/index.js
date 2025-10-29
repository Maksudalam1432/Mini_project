import express from "express"
import dotenv from "dotenv"
import connectdb from "./config/db.js"
import authRoute from "./Route/auth_route.js"
import cookieParser from "cookie-parser"
import cors from "cors"

const app = express()

dotenv.config()
app.use(cookieParser())
app.use(express.json())

const PORT = process.env.PORT || 4000

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))

app.use("/", authRoute)

app.listen(PORT, () => {
  connectdb()
  console.log(`Server started on port ${PORT}`)
})
