const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

const dataPath = path.join(__dirname, 'data.json');
let posts = [];
try {
	posts = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
} catch (err) {
	console.error('Error reading data.json:', err);
}


app.get('/tasks', (req, res) => {
	res.json(posts);
});


app.get('/projects', (req, res) => {
	const projects = posts.map(post => post.title);
	res.json([...new Set(projects)]);
});

app.listen(3001, () => {
	console.log('Service 2 is listening on port 3001');
	console.log('available at http://localhost:3001');
	console.log('\nAvailable routes:');
	console.log('  GET /tasks    -> http://localhost:3001/tasks');
	console.log('  GET /projects -> http://localhost:3001/projects');
});
