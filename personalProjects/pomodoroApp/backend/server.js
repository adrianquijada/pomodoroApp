import { User } from './users.js'
import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import jwt from 'jsonwebtoken'
import { randomBytes } from 'crypto' 

const app = express()
app.use(express.json())
dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ Mongo error:", err));


const PORT = 5174

function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader?.split(' ')[1];

    if (!token) return res.status(401).json({
        error: "Token missing"
    })
    jwt.verify(token, process.env.TOKEN, (err, user) =>{
        if (err) {
            return res.status(403).json({error: "Invalid Token"});
         }
        req.user = user;
        next();
    })
}

app.post('/Sign-In', async (req, res) => {

    const {userName, password} = req.body;
    console.log (req.body)

    try {
        const existingUser = await User.findOne({
            userName: userName,
            password: password
        })

        if (existingUser) {
            const token = jwt.sign( 
            { userName : existingUser.userName },
                process.env.TOKEN,
                {expiresIn: '2h'}
            );

              return res.status(200).json({
                message: "Sign-in successful",
                token,
                userName: existingUser.userName,
                timeLeft: existingUser.timeLeft,
                session: existingUser.session
            })
            }
         else {
                res.status(401).send("Invalid username or password")
            }
    } catch (err) {
        res.status(500).json( {
            error: "Server error"
        })
    }
})

app.post('/Register', async (req, res) => {

    const {userName , password} = req.body
    console.log(req.body)

    try {
     const existingUser = await User.findOne(
        { userName: userName } 
    )

     if (existingUser) {
        return res.status(409).json({ error: "User already exists"})
     }

    const newUser = new User({userName: userName, password: password});
    await newUser.save()

    const token = jwt.sign(
        { userName: newUser.userName},
        process.env.TOKEN,
        {expiresIn: '2h'}
    )
    res.status(201).json({
      message: "User registration successful",
      userName: newUser.userName,
      timeLeft: newUser.timeLeft,
      session: newUser.session,
    });
    console.log("Session", newUser.session)

    } catch (err) {
        res.status(500).json({
            error: "Server error"
        })
    }
})


app.post('/Main' , authenticateToken, async (req, res) => {
    const { timeLeft } = req.body;
    const userName = req.user.userName

   try {
    const user = await User.findOneAndUpdate(
        {userName},
        {timeLeft},
        {new: true}
    );

      if(!user) {
        return res.status(500).json({
            error: "Internal user error"
        })
      }
      
    res.status(200).json({
        timeLeft: user.timeLeft
    })

   } catch (err) {
    res.status(500).json({
        error: "Server error"
    })
   }

})

app.listen(PORT, console.log(`Server listening at port ${PORT}`))