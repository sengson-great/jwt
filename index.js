console.log('🔥 THIS FILE IS RUNNING');
const express = require('express');
const db = require('./database/db');
const User = require('./models/user');
const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');
const { generateToken, validateToken } = require('./JWT');
const app = express();

app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
    res.send('Server is alive');
});

app.post('/register', async(req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json('Username and password are required');
    }
    bcrypt.hash(password, 10, async (err, hash) => {
        if (err) {
            return res.status(500).json('Error hashing password');
        }
        req.body.password = hash;
        await User.create(req.body);
        res.json('User registered successfully');
    })
});

app.post('/login', async(req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) {
        return res.status(404).json('User not found');
    }
    bcrypt.compare(password, user.password, (err, result) => {
        if (err || !result) {
            return res.status(401).json('Invalid credentials');
        } else {
            const token = generateToken(user);
            res.cookie('token', token, { httpOnly: true, sameSite: 'strict', maxAge: 365 * 24 * 60 * 60 * 1000 }); // 1 year
            res.json('User logged in successfully');
        }
    });
});

app.get('/profile',validateToken, (req, res) => {
    res.json('User profile data');
});

app.listen(3001, () => {
    console.log('Server is running on port 3001');
})