require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const config = require('./config');
const { createProxyMiddleware } = require('http-proxy-middleware');

const authMiddleware = require('./middleware/auth');
const limiter = require('./middleware/rateLimiter');
const validator = require('./middleware/validator');
const loginController = require('./controllers/loginController');

const app = express();
app.use(express.json());
app.use(morgan('dev'));

const routes = config.routes;

app.post('/login', loginController);



routes.forEach(route => {
    const methods = route.methods.map(m => m.toLowerCase());
    methods.forEach(method => {
        app[method](route.path,
            limiter,
            authMiddleware,
            (req, res, next) => validator(req, res, next, route.validation),
            createProxyMiddleware({
                target: route.target,
                changeOrigin: true,
                pathRewrite: (pathReq) => pathReq.replace(route.path, route.rewrite || route.path)
            })
        );
    });
});

app.listen(8080, () => {
    console.log('API Gateway running on port 8080');
    console.log('Gateway: http://localhost:8080');
});
