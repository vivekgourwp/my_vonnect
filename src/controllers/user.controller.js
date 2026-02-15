exports.getUsers = (req, res) => {
    res.status(201).json({
        success: true,
        message: "GEt all users successfully"
    });
};

exports.createUser = (req, res) => {
    res.json({
        success: true,
        message: "User created successfully"
    });
};
