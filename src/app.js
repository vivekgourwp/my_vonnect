const express = require('express');

const userRoutes = require('./routes/user.routes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Property Management API Running');
});

app.use('/api/users', userRoutes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

app.use((err, req, res, next) => {
    res.status(500).json({
        success: false,
        message: err.message
    });
});

const loggerMiddleware = require('./middlewares/logger.middleware');

app.use(loggerMiddleware);


module.exports = app;

app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
});
