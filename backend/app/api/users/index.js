const { Router } = require("express");

const { getUsers, getUserById, createUser, modifyUser, modifyUserConfig, deleteUser } = require("./manager");
const router = new Router();

// GET /api/users
// Va récupérer la liste de tous les utilisateurs du json

router.get("/", (req, res) => {
    try {
        return getUsers(req, res);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// GET /api/users/:id
// Va récupérer un utilisateur en fonction de son id
// Si l'id est null ou undefined, on ne fait rien

router.get("/:id", (req, res) => {
    try {
        if(req.params.id !== undefined && req.params.id !== null) {
            return getUserById(req, res);
        }
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/users
// Va créer un utilisateur
// Si le body est null ou undefined, on ne fait rien

// ATTENTION : 
// Il faut absolument que les attributs de l'utilisateur soient les mêmes que ceux du json

router.post("/", (req, res) => {
    try {
        if(req.body !== undefined && req.body !== null) {
            return createUser(req, res);
        }
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// PUT /api/users/:id
// Va mettre à jour un utilisateur

router.put("/:id", (req, res) => {
    try {
        if(req.params.id !== undefined && req.params.id !== null) {
            return modifyUser(req, res);
        }
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// PUT /api/users/:id/config
// Va mettre à jour la configuration d'un utilisateur
router.put("/:id/config", (req, res) => {
    try {
        if(req.params.id !== undefined && req.params.id !== null) {
            return modifyUserConfig(req, res);
        }
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// DELETE /api/users/:id
// Va supprimer un utilisateur

router.delete("/:id", (req, res) => {
    try {
        if(req.params.id !== undefined && req.params.id !== null) {
            console.log(`Deleting user with ID: ${req.params.id}`);
            return deleteUser(req, res);
        }
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

module.exports = router;