import express, { Router } from "express"
import { login, logout, Signup } from "../Controller/User_controllers.js"

const authRoute=express(Router())
 
 authRoute.post("/Signup",Signup)
 authRoute.post("/login",login)
 authRoute.post("/logout",logout)

export default authRoute