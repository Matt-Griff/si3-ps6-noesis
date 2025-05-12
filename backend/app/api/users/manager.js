const { User } = require('../../models/');

const getUsers = async (req, res) => {
    return res.status(200).json(User.get());
}

const getUserById = async (req, res) => {
    return res.status(200).json(User.getById(req.params.id));
}

const createUser = async (req, res) => {
    const user = User.create(req.body);
    if (!user) {
        return res.status(400).json({ error: 'User creation failed' });
    }
    return res.status(201).json(user);
}

const modifyUser = async (req, res) => {
    const user = User.update(req.params.id, req.body);
    if (!user) {
        return res.status(400).json({ error: 'User update failed' });
    }
    return res.status(200).json(user);
}

const deleteUser = async (req, res) => {
    const user = User.delete(req.params.id);
    if (!user) {
        return res.status(400).json({ error: 'User deletion failed' });
    }
    return res.status(200).json(user);
}

module.exports = {
    getUsers,
    getUserById,
    createUser,
    modifyUser,
    deleteUser
}