const User = require('../Models/userSchema');
const path = require('path');
const addUser = async (req, res) => {
    try {
        const { username, email, phone } = req.body;

        console.log(username,email,phone)
        if (!username || !email || !phone) {
            return res.status(400).send("All fields are required");
        }
        const user = await User.create({ userName: username, email: email, phoneNumber: phone});

        res.status(200).json(user);
    }
    catch (err) {
        console.log(err);
        res.status(500).send('Something went wrong');
    }
};

const getUser = async (req, res) => {
    try {
        const user = await User.findAll();

        if (user.length === 0) return res.status(404).send('User not found!');

        res.status(200).json(user);
        // res.sendFile(path.join(__dirname,'Views','index.html'));
    }
    catch (err) {
        console.log(err);
        res.status(500).send('Something went wrong');
    }
};

const deleteUser = async (req, res) => {
    try {
        const {id} = req.params;
        const deleted = await User.destroy({
            where:{
                id:id
            }
        });

        if (deleted === 0) return res.status(404).send('User not found!');

        res.status(200).json({message:"User deleted"});
        // res.sendFile(path.join(__dirname,'Views','index.html'));
    }
    catch (err) {
        console.log(err);
        res.status(500).send('Something went wrong');
    }
};
const editUser = async (req, res) => {
    try {
        const {id} = req.params;
        const { username, email, phone } = req.body;

        const user = await User.findByPk(id);

        user.userName = username;
        user.email = email;
        user.phoneNumber = phone;

        await user.save();
        
       

        res.status(200).json(user);
        // res.sendFile(path.join(__dirname,'Views','index.html'));
    }
    catch (err) {
        console.log(err);
        res.status(500).send('Something went wrong');
    }
};

module.exports = {
    addUser,
    getUser,
    deleteUser,
    editUser
}