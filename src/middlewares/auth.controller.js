import jwt from 'jsonwebtoken'
import { User } from '../models/user.model.js';
import {ApiError, asyncHandler} from '../utils/index.js'


export const auth = asyncHandler(async(req, res, next)=> {
    const {token} = req.cookies;
    if(!token) {
        throw new ApiError(401, "Unauthorized")
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.id).select("-password")
    req.user = user
    next()
})