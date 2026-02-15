const express = require('express');
const router = express.Router();

const userController = require('../controllers/user.controller');

// router.get('/', userController.getUsers);
router.post('/', userController.createUser);

const loggerMiddleware = require('../middlewares/logger.middleware');

router.get('/', loggerMiddleware, userController.getUsers);


const authMiddleware = require('../middlewares/auth.middleware');

router.get('/secure', authMiddleware, (req, res) => {
    res.json({ message: "Secure route accessed" });
});



module.exports = router;
