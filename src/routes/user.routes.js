import { userRegester } from "../controllers/user.controller.js";
import { Router } from "express";


const router = Router();


router.route("/register").post(userRegester)

export default router;
