
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

const dataPath = path.join(__dirname, 'data.json');
let users = [];
try {
	users = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
} catch (err) {
	console.error('Error reading data.json:', err);
}

app.get('/users', (req, res) => {
	res.json(users.map(({ profile, ...user }) => user));
});

app.get('/profiles', (req, res) => {
	res.json(users.map(user => ({ id: user.id, profile: user.profile })));
});

app.listen(3000, () => {
	console.log('Service 1 is listening on port 3000');
	console.log('available at http://localhost:3000');
	console.log('\nAvailable routes:');
	console.log('  GET /users    -> http://localhost:3000/users');
	console.log('  GET /profiles -> http://localhost:3000/profiles');
});
