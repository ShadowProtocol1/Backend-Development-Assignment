const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET;
const users = ['Alice', 'Bob', 'Charlie']; // Example users

function loginController(req, res) {
    const { username } = req.body;
    if (!username) {
        return res.status(400).json({ error: 'Username is required' });
    }
    if (!users.includes(username)) {
        return res.status(401).json({ error: 'Invalid username' });
    }
    const token = jwt.sign({ username }, SECRET, { expiresIn: '1h' });
    res.json({ token });
}

module.exports = loginController;
