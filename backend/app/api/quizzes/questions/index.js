const { Router } = require('express');
const { Question , Quiz}  = require('../../../models/');
const { setup } = require('./manager');
const AnswersRouter = require('./answers');


const router = new Router({ mergeParams : true });

router.get("/", (req, res) => {
    try {
        Quiz.getById(req.params.quizId)
        const questions = Question.get();
        res.status(200).json(questions)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Failed to get questions" })
    }
})

router.get("/:questionId", async (req, res) => {
    try {
        const question = Question.getById(req.params.questionId);
        res.status(200).json(question)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Failed to get question" })
    }
})

router.get("/setup", async (req, res) => {
    try {
        const questions = setup();
        res.status(200).json(questions)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Setup failed" })
    }
})

router.post('/', (req, res) => {
    try {
        const question = Question.create({ ...req.body })
        res.status(201).json(question)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Failed to create question" })
    }
})

router.put('/:questionId', (req, res) => {
    try {
        res.status(200).json(Question.update(req.params.questionId, req.body))
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Failed to update question" })
    }
})

router.delete('/:questionId', (req, res) => {
    try {
        res.status(200).json(Question.delete(req.params.questionId))
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Failed to delete question" })
    }
})

  
router.use('/:questionId/answers', AnswersRouter)

module.exports = router
