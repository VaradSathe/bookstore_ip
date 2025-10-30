import User from "../model/user.model.js";
import bcryptjs from "bcryptjs";


export const signup = async (req,res)=>{
    try {
        const {fullname,email,password}=req.body;
        console.log(req.body);
        const user =await User.findOne({email})
        if(user){
            return res.status(400).json({message:"User already exists"})
        }

        const hashPassword = await bcryptjs.hash(password,10)
        const createdUser = new User({
            fullname,
            email,
            password: hashPassword
        })
        await createdUser.save()
        res.status(201).json({message:{message:"User created sucessfully"}, user:{
            _id: createdUser._id,
            fullname: createdUser.fullname,
            email: createdUser.email,
        }})
    } catch (error) {
        console.log("error: " + error.message)
        res.status(500).json({message:"interval server error"})
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        // 🟢 FIX: First check if user exists
        if (!user) {
            return res.status(400).json({ message: "Invalid username or password" });
        }

        // 🟢 Then compare the password
        const isMatch = await bcryptjs.compare(password, user.password);

        // 🟢 Now only check password validity
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid username or password" });
        }

        // 🟢 If all good, return success response
        res.status(200).json({
            message: "Login Successful",
            user: {
                _id: user._id,
                fullname: user.fullname,
                email: user.email,
            },
        });
    } catch (error) {
        console.log("error: " + error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};
