const { Router } = require('express')
const QuizzesRouter = require('./quizzes')
const users = require('./users')

const router = new Router()
router.get('/status', (req, res) => res.status(200).json('ok'))
router.use('/quizzes', QuizzesRouter)
router.use('/users', users)

module.exports = router
