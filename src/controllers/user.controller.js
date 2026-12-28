import { asyncHandler } from "../utils/asyncHandlers.js";



//user
const userRegester = asyncHandler( async (req,res)=>{
  res
  .status(200)
  .json({
    "message": "ok"
    })
    
} )



export{
  userRegester
}