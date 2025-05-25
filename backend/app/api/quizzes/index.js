const { Router } = require('express')
const Quiz = require('../../models/quiz-model')
const { setup, getQuizById } = require('./manager')
const questionRouter = require('./questions')

const router = new Router()

router.use('/:quizId/questions', questionRouter)

router.get("/", (req, res) => {
    try {
        const quizzes = Quiz.get();
        res.status(200).json(quizzes)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Failed to get quizzes" })
    }
 })


router.get("/setup", async (req, res) => {
    try {
        const quizzes = setup();
        res.status(200).json(quizzes)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Setup failed" })
    }
})

router.get("/:quizId", async (req, res) => {
    try {
        const quiz = getQuizById(req.params.quizId);
        res.status(200).json(quiz)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Failed to get quiz" })
    }
})

router.post('/', (req, res) => {
    try {
        const quiz = Quiz.create({ ...req.body })
        res.status(201).json(quiz)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Failed to create quiz" })
    }
})

router.put('/:quizId', (req, res) => {
    try {
        res.status(200).json(Quiz.update(req.params.quizId, req.body))
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Failed to update quiz" })
    }
})

router.delete('/:quizId', (req, res) => {
    try {
        Quiz.delete(req.params.quizId)
        res.status(204).end()
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Failed to delete quiz" })
    }
})


module.exports = router
