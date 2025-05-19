const { Router } = require('express');
const { Answer }  = require('../../../../models/');
const { setup } = require('./manager.js');


const router = new Router({ mergeParams : true });

router.get("/", (req, res) => {
    try {
        const answersAll = Answer.get();
        const answers = answersAll.filter(answer => answer.questionId === req.params.questionId);
        if(answers.length === 0) {
            res.status(404).json({ error: "No answers found" })
            return;
        }
        res.status(200).json(answers)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Failed to get answer" })
    }
})

router.get("/setup", async (req, res) => {
    try {
        const answers = setup();
        res.status(200).json(answers)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Setup failed" })
    }
})

router.post('/', (req, res) => {
    try {
        const answer = Answer.create({ ...req.body })
        res.status(201).json(answer)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Failed to create answer" })
    }
})

router.put('/:answerId', (req, res) => {
    try {
        res.status(200).json(Answer.update(req.params.answerId, req.body))
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Failed to update answer" })
    }
})

router.delete('/:answerId', (req, res) => {
    try {
        res.status(200).json(Answer.delete(req.params.answerId))
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Failed to delete answer" })
    }
})

module.exports = router
