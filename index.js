const express = require('express');
const mysql = require('mysql2/promise.js');
const app = express();
const bodyParser = require('body-parser');
const port = 8000
const cors = require('cors');
app.use(cors());
app.use(bodyParser.json());
let conn = null;

const initMySQL = async () => {
    conn = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        database: 'lopter_api'
    })
}

//Path GET USERS ALL
//get localhost:8000/users
app.get('/users', async (req, res) => {
    const results = await conn.query('SELECT * FROM users');
    res.send(results[0]);
})

//Path POST USERS ALL & CREATE NEW USER
//post localhost:8000/users
app.post('/users', async (req, res) => {
    try {
        const user = req.body;
        const results = await conn.query('INSERT INTO users SET ?', user);
        res.json({
            message: 'User created',
            user: results[0]
        })
    } catch (err) {
        console.log('error message', err.message);
        res.status(500).json({
            message: 'Error creating user'
        })
    }
})

//Path GET USER BY ID
//get localhost:8000/users/:id
app.get('/users/:id', async (req, res) => {
    try {
        const results = await conn.query('SELECT * FROM users WHERE id = ?', [req.params.id]);
        if (results[0].length == 0) {
            throw { stsatusCode: 404, message: 'User not found' }
        }
        res.json(results[0][0])
    } catch (err) {
        console.log('error message', err.message);
        res.status(500).json({
            message: 'Error getting user'
        })
    }
})

//Path PUT & UPDATE
//put localhost:8000/users/:id
app.put('/users/:id', async (req, res) => {
    try {
        const user = req.body;
        const results = await conn.query('UPDATE users SET ? WHERE id = ?', [user, req.params.id]);
        res.json({
            message: 'User updated',
            user: results[0]
        })
    } catch (err) {
        console.log('error message', err.message);
        res.status(500).json({
            message: 'Error updating user'
        })
    }
})

//Path DELETE 
//delete localhost:8000/users/:id
app.delete('/users/:id', async (req, res) => {
    try {
        const results = await conn.query('DELETE FROM users WHERE id = ?', [req.params.id]);
        res.json({
            message: 'User deleted',
            user: results[0] 
        })
    } catch (err) {
        console.log('error message', err.message);
        res.status(500).json({
            message: 'Error deleting user'
        })
    }
})


app.listen(port, async () => {
    await initMySQL();
    console.log(`Server is running on port ${port}`);
})