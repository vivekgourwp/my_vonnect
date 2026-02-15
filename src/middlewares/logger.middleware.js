const loggerMiddleware = (req, res, next) => {
    console.log(`Request Method: ${req.method}`);
    console.log(`Request URL: ${req.originalUrl}`);
    next();
};

module.exports = loggerMiddleware;
