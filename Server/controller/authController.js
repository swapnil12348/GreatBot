import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import { User } from "../models/User.js";

// Register a new user and return an auth token

export async function signup(req,res){
    const {name, email, password} = req.body;
    if (await User.exists({email})) {
        return res.status(409).json({error: "An account with this email already exists."})
    }

    const passwordHash = await bcrypt.hash(password,10)
    const user = await User.create({name, email, passwordHash})

    const token = jwt.sign({userId: user._id})

}

// Verify user credentials and return an auth token

export async function login(req,res){

}

// Clear the auth cookie and log the user out

export async function logout(req,res){

}

// Return the currentlt logged-in user's function
export async function me(req,res){

}