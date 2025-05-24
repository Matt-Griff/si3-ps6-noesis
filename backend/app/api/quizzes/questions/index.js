const { Router } = require('express');
const { Question , Quiz}  = require('../../../models/');
const { setup } = require('./manager');
const AnswersRouter = require('./answers');


const router = new Router({ mergeParams : true });

router.get("/", (req, res) => {
    try {
        const questionsAll = Question.get();
        const questions = questionsAll.filter(question => question.quizId === req.params.quizId);
        if(questions.length === 0) {
            res.status(404).json({ error: "No questions found" })
            return;
        }
        res.status(200).json(questions)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Failed to get questions" })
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
