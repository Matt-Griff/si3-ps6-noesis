const Answer = require("../../../../models/answer-model");

const baseAnswer = [
  {
    text: "Rome",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Saint_Peter%27s_Square_Vatican_04.jpg/1280px-Saint_Peter%27s_Square_Vatican_04.jpg",
    isCorrect: false,
    hidden: false,
    id: "1",
    questionId: "1747040229609",
    nbClicked: 0,
  },
  {
    text: "Barcelone",
    image: "https://shorturl.at/Yki5W",
    isCorrect: false,
    hidden: false,
    id: "2",
    questionId: "1747040229609",
    nbClicked: 0,
  },
  {
    text: "Paris",
    image: "https://shorturl.at/DSBH8",
    isCorrect: true,
    hidden: false,
    id: "3",
    questionId: "1747040229609",
    nbClicked: 0,
  },
  {
    text: "Berlin",
    image: "https://shorturl.at/dWhNb",
    isCorrect: false,
    hidden: false,
    id: "4",
    questionId: "1747040229609",
    nbClicked: 0,
  },
  {
    text: "Londres",
    image: "https://shorturl.at/JRK4H",
    isCorrect: false,
    hidden: false,
    id: "5",
    questionId: "1747040229609",
    nbClicked: 0,
  },
  {
    text: "Lisbonne",
    image: "https://media.routard.com/image/62/8/lisbonne-2.1475628.w430.jpg",
    isCorrect: false,
    hidden: false,
    id: "6",
    questionId: "1747040229609",
    nbClicked: 0,
  },
  {
    text: "Madrid",
    image:
      "https://content.r9cdn.net/rimg/dimg/5f/38/353ec907-ap-MAD-551b0685.jpg",
    isCorrect: false,
    hidden: false,
    id: "7",
    questionId: "1747040229609",
    nbClicked: 0,
  },
  {
    text: "Amsterdam",
    image:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/43/2c/43/les-maison-typiques-a.jpg",
    isCorrect: false,
    hidden: false,
    id: "8",
    questionId: "1747040229609",
    nbClicked: 0,
  },
  {
    text: "Arabie Saoudite",
    image:
      "https://ulysse.com/news/wp-content/uploads/2024/10/Arabie-Saoudite-El-Mukaab.jpg",
    isCorrect: false,
    hidden: false,
    id: "1",
    questionId : "1747040229612",
    nbClicked: 0,
  },
  {
    text: "Égypte",
    image:
      "https://img-4.linternaute.com/WTvfQ_8j8ac4jshG1vBidctBwc8=/660x366/smart/305a4e87618243c49c4e2f17f3b390a7/ccmcms-linternaute/18061072.jpg",
    isCorrect: true,
    hidden: false,
    id: "2",
    questionId : "1747040229612",
    nbClicked: 0,
  },
  {
    text: "Inde",
    image:
      "https://static.nationalgeographic.fr/files/styles/image_3200/public/taj-mahal.jpg?w=1900&h=1188",
    isCorrect: false,
    hidden: false,
    id: "3",
    questionId : "1747040229612",
    nbClicked: 0,
  },
  {
    text: "Australie",
    image:
      "https://www.cherifaistesvalises.com/wp-content/uploads/2024/04/Australie-villes.jpg.webp",
    isCorrect: false,
    hidden: false,
    id: "4",
    questionId : "1747040229612",
    nbClicked: 0,
  },
];

const setup = () => {
    baseAnswer.forEach((a) => Answer.create({ ...a }));
    console.log("Answer setup done" + JSON.stringify(Answer.get()));
    return Answer.get();
};

module.exports = { setup };
