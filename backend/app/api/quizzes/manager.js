const Quiz = require('../../models/quiz-model')

const baseQuiz =  {
    id: '1',
    name: 'La geographie du monde',
    description: 'Testez vos connaissances sur le monde !',
    theme: 'Géographie',
    withImage: true,
    image: 'https://i.ebayimg.com/images/g/Nc0AAOSw1XZjBNgF/s-l1200.jpg'
}

const setup =  () => {
    Quiz.create(baseQuiz);
    return Quiz.get();
}

const getQuizById = (quizId) => {
    return Quiz.getById(quizId);
}

module.exports = { setup, getQuizById }
