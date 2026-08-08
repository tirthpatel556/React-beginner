const express = require('express');
const cors = require('cors');
const app = express()
const port = 3000
const mongoose = require('mongoose')
const User = require('./model/User')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const productsRouter = require('./routes/productRoutes')
const categorysRouter = require('./routes/categorysRoutes')
const cartRoutes = require('./routes/cartRoutes')

mongoose.connect('mongodb://localhost:27017/4-30')
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.log(err))

app.use(express.json())
app.use(cors())
app.use("/uploads", express.static("uploads"))

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.use('/api/products', productsRouter)
app.use('/api/category', categorysRouter)
app.use('/api/cart', cartRoutes)
 


app.use('/api/user/:userId', async(req, res) => {
  try {
    const {userId} = req.params
    const user = await User.findById(userId)

    res.status(200).json({
      message: "User data",
      user
    })
  } 
  catch (err) {
    res.status(500).json({
      message: "Server error",
      error: err
    })
  }
})

app.post('/register', async (req, res) => {
  console.log(req.body)
  try {
    const {name,email,password,phone} = req.body
    const existingUser = await User.findOne({email})

    if(existingUser) {
      return res.status(400).json({
        message: 'User already exists'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = new User({name,email,password: hashedPassword,phone})
    await user.save()

    res.status(200).json({
      message: "User is Registered"
    })
  } catch (error) {
    res.status(500).json({
      message: 'Server error',
      error: err
    })
  }
})

app.post('/login', async (req, res) => {
  console.log(req.body) 
  try {
    const { email, password } = req.body
    const existingUser = await User.findOne({email})
    if(!existingUser) {
      return res.status(400).json({
        message: 'User not found'
      })
    }
    const isMatch = await bcrypt.compare(password, existingUser.password)
    if(!isMatch) {
      return res.status(400).json({
        message: 'Invalid password'
      })
    }
    const token = await jwt.sign({ userId: existingUser._id }, 'secret', { expiresIn: '1D' })

    res.status(200).json({
      message: 'User is logged in',
      token: token,
      userId: existingUser._id,
      name: existingUser.name,
      email: existingUser.email,
      phone: existingUser.phone,
      role: existingUser.role
    })
  } catch (error) {
    res.status(500).json({
      message: 'Server error',
      error: err
    })
  }
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
