const {Router} =require('express');
const {getQuizAttemptsFromUser, getQuestionStatsFromAQuizAttempt, createUserQuizAttempt, deleteQuizAttemptsFromUser} = require("./manager")
const router = new Router();

// GET /api/quizAttempts/user/:userId
//Récupère tous les quiz attempts d'un user donné
router.get("/:userId", (req, res)=>{
    try{
        if(req.params.userId !==undefined&& rq.params.userId !== null){
            return getQuizAttemptsFromUser(req, res);
        }
    } catch (err) {
        return res.status(500).json({ error: err.message});
    }
})

//GET /api/quizAttempts/:id
//Récupère le quiz attempt donné
router.get("/:id", (req, res)=>{
    try{
        if(req.params.id !==undefined&& rq.params.id !== null){
            return getQuestionStatsFromAQuizAttempt(req, res);
        }
    } catch (err) {
        return res.status(500).json({ error: err.message});
    }
})

//POST /api/quizAttempts/user/:userId
//Ajoute un nouveau quiz attempt
router.post("/:userId", (req,res)=>{
    try {
        if(req.body !== undefined && req.body !=null){
            return createUserQuizAttempt(req, res);
        }
    } catch (err) {
        return res.status(500).json({error: err.message});
    }
})

//DELETE /api/quizAttempts/user/:userId
//Suppprime tous les quiz attempts d'un user
router.delete("/:userId", (req,res)=>{
    try {
        if(req.body !== undefined && req.body!== null){
            return deleteQuizAttemptsFromUser(req, res);
        }
    } catch (err){
        return res.status(500).json({error : err.message});
    }
})
