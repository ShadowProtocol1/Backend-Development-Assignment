module.exports = {
    routes: [
        {
            path: '/user',
            target: 'http://localhost:3000',
            methods: ['GET', 'POST', 'PUT', 'DELETE'],
            rewrite: '/users'
        },
        {
            path: '/profile',
            target: 'http://localhost:3000',
            methods: ['GET', 'POST', 'PUT', 'DELETE'],
            rewrite: '/profiles'
        },
        {
            path: '/tasks',
            target: 'http://localhost:3001',
            methods: ['GET', 'POST', 'PUT', 'DELETE'],
            rewrite: '/tasks'
        },
        {
            path: '/projects',
            target: 'http://localhost:3001',
            methods: ['GET', 'POST', 'PUT', 'DELETE'],
            rewrite: '/projects'
        }
    ]
};
