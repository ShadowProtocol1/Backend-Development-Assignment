
const { createProxyMiddleware } = require('http-proxy-middleware');

function proxy(target, options = {}) {
	return createProxyMiddleware({
		target,
		changeOrigin: true,
		...options
	});
}

module.exports = proxy;
