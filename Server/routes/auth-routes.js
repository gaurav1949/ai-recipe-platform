import express from "express";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt";
import { pool } from "../db/pool.js";
import { requireAuth } from "../middlewares/auth.js"
const router = express.Router();
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "All Fields are required!" });
        }
        if (password.length < 6) {
            return res.status(400).json({ success: false, message: "Password must be greater than 6 characters" });
        }
        const existingUser = await pool.query(`SELECT id FROM users WHERE email=$1`, [email]);
        if (existingUser.rows.length > 0) {
            return res.status(400).json({ success: false, message: "User already exits" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(`INSERT INTO users(name,email,password) VALUES($1,$2,$3) RETURNING *`, [name.trim(), email.toLowerCase(), hashedPassword]);
        const user = result.rows[0];
        const token = jwt.sign({
            id: user.id,
            email: user.email,
        }, process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            });
        res.status(201).json({ success: true, message: "Registration Successful!",token});
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
})

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "All Fields are required!" });
        }
        const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [email]);
        if (result.rows.length === 0) {
            return res.status(401).json({ success: false, message: "Invalid email or password" });
        }
        const user = result.rows[0];
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(400).json({ success: false, message: "Invalid Credidentials!" });
        }
        const token = jwt.sign({
            id: user.id,
            email: user.email,
        }, process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            });
        res.json({
            success: true, message: "Login Successfully", token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            }
        }
        )
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
})
router.get('/me',requireAuth,async (req, res) => {
    try {
        const result=await pool.query(`SELECT id,name,email,created_at FROM users WHERE id=$1`,[req.user.id]);
        if (result.rows.length === 0) {
            return res.status(401).json({ success: false, message: "User not found!" });
        }
        res.json({success:true,user:result.rows[0]})
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
})

router.post('/logout', (req, res) => {
    res.json({ success: true, message: "Logout Successfull" })
})
export default router;