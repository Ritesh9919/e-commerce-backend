import { User } from "../models/user.model.js";
import {ApiError, ApiResponse, asyncHandler} from '../utils/index.js'



export const register = asyncHandler(async(req, res)=> {
   const {name, email, password, role} = req.body;
   if(!name || !email || !password) {
      throw new ApiError(400, "All fields are required")
   }

   const isUserExist = await User.findOne({email})
   if(isUserExist) {
      throw new ApiError(400, "User already exist")
   }

   const user = await User.create({name, email, password, role})
   return res.status(201).json(new ApiResponse(true, {user}, "User register successfully"))
})


export const login = asyncHandler(async(req, res)=> {
    const {email, password} = req.body;
    if(!email || !password) {
      throw new ApiError(400, "Both fields are required")
    }

    const user = await User.findOne({email})
    if(!user) {
      throw new ApiError(404, "User not found")
    }

    const isPasswordMatch = await user.comparePassword(password);
    if(!isPasswordMatch) {
      throw new ApiError(400, "Invalid Credentials")
    }
    const token = user.generateAccessToken()
    const loginUser = await User.findById(user._id).select("-password")
    return res.cookie("token" , token, {
      httpOnly:true,
      secure:true
    })
    .status(200)
    .json(new ApiResponse(true, {user:loginUser}, "User login successfully"))
})


export const logout = asyncHandler(async(req, res)=> {
   
})



