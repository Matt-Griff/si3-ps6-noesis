const { Router } = require('express')
const users = require('./users')

const router = new Router()
router.get('/status', (req, res) => res.status(200).json('ok'))
router.use('/users', users)

module.exports = router
