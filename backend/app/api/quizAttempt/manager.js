const {Stats} = require('../../models')

const getQuizAttemptsFromUser = async(req, res) =>{
    let userId = req.params.userId;
    if(typeof userId ==='string')userId = parseInt(userId,10);
    const quizAttempts = Stats.get();
    return res.status(200).json(quizAttempts.filter(quizAttempt => quizAttempt.userId === userId));
}

const getQuestionStatsFromAQuizAttempt = async(req, res)=>{
    const quizAttempt = Stats.getById(req.params.id);
    if(!quizAttempt){
        return res.status(400).json({error: 'Quiz attempt not found'});
    }
    return res.status(200).json(quizAttempt.questionStats)
}

const createUserQuizAttempt = async(req,res)=>{
    const quizAttempt = Stats.create(req.body);
    if(!quizAttempt){
        return res.status(400).json({error: 'QuizAttempt creation failed'});
    }
    return res.status(201).json(quizAttempt);
}

const deleteQuizAttemptsFromUser = async(req,res)=>{
    let userId = req.params.userId;
    if (typeof userId === 'string') userId = parseInt(userId, 10);
    const quizAttempts = Stats.get().filter(quizAttempt => quizAttempt.userId === userId);
    if(!quizAttempts){
        return res.status(400).json({error: 'UserId not found'});
    }
    quizAttempts.forEach(quizAttempt =>{
        Stats.delete(quizAttempt.id);
    })
    return res.status(200).json(quizAttempts);
}

module.exports ={
    getQuizAttemptsFromUser,
    getQuestionStatsFromAQuizAttempt,
    createUserQuizAttempt,
    deleteQuizAttemptsFromUser
}
