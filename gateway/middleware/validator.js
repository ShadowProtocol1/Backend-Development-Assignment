
function validateFields(source, requiredFields, req) {
    if (!requiredFields) return null;
    const data = req[source] || {};
    for (const field of requiredFields) {
        if (data[field] === undefined) {
            return `${field} is required in ${source}`;
        }
    }
    return null;
}

function validator(req, res, next, validation) {
    if (!validation) return next();
    let error = null;
    if (validation.body) {
        error = validateFields('body', validation.body.required, req);
    }
    if (!error && validation.query) {
        error = validateFields('query', validation.query.required, req);
    }
    if (!error && validation.headers) {
        error = validateFields('headers', validation.headers.required, req);
    }
    if (error) {
        return res.status(400).json({ error });
    }
    next();
}

module.exports = validator;
