const { Router } = require('express')
const QuizzesRouter = require('./quizzes')
const users = require('./users')
const quizAttempts = require('./quizAttempt');

const router = new Router()
router.get('/status', (req, res) => res.status(200).json('ok'))
router.use('/quizzes', QuizzesRouter)
router.use('/users', users)
router.use('/quiz-attempts', quizAttempts);

module.exports = router;
