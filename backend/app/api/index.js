const { Router } = require('express')
const users = require('./users')
const quizAttempts = require('./quizAttempt');

const router = new Router()
router.get('/status', (req, res) => res.status(200).json('ok'))
router.use('/users', users)
router.use('/quiz-attempts', quizAttempts);

module.exports = router;
