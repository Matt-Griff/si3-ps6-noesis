import { Quiz } from '../models/quiz.model';
import { Difficulty, Question } from '../models/question.model';

export const QUESTION_1: Question = {
  id: '1',
  intitule: 'Quelle est la capitale de la France ?',
  answers: [
    { text: 'Rome', image: 'https://shorturl.at/m7CIA', isCorrect: false, hidden: false, id : '1' },
    { text: 'Barcelone', image: 'https://shorturl.at/Yki5W', isCorrect: false, hidden: false , id : '2' },
    { text: 'Paris', image: 'https://shorturl.at/DSBH8', isCorrect: true, hidden: false , id : '3' },
    { text: 'Berlin', image: 'https://shorturl.at/dWhNb', isCorrect: false, hidden: false , id : '4' },
    { text: 'Londres', image: 'https://shorturl.at/JRK4H', isCorrect: false, hidden: false , id : '5' },
    { text: 'Lisbonne', image: 'https://media.routard.com/image/62/8/lisbonne-2.1475628.w430.jpg', isCorrect: false, hidden: false , id : '6' },
    { text: 'Madrid', image: 'https://content.r9cdn.net/rimg/dimg/5f/38/353ec907-ap-MAD-551b0685.jpg', isCorrect: false, hidden: false , id : '7' },
    { text: 'Amsterdam', image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/43/2c/43/les-maison-typiques-a.jpg', isCorrect: false, hidden: false , id : '8' }
  ],
  message:'',
  hint:'Le nom commence par un P',
  answerChecked: false,
  showValidationButton: false ,
  showNextButton: false,
  numberOfErrors: 0,
  difficulty: Difficulty.Easy,
  answered: false
};

export const QUESTION_6: Question = {
  id: '2',
  intitule: 'Quelle est la capitale de l’Italie ?',
  answers: [
    { text: 'Milan', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Milan_Cathedral_from_Piazza_del_Duomo.jpg/280px-Milan_Cathedral_from_Piazza_del_Duomo.jpg', isCorrect: false, hidden: false , id : '1' },
    { text: 'Naples', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlT8jKbDfaLpRhPHRjDdKUgk1SFuAVdcXCdA&s', isCorrect: false, hidden: false , id : '2' },
    { text: 'Rome', image: 'https://shorturl.at/m7CIA', isCorrect: true, hidden: false , id : '3' },
    { text: 'Venise', image: 'https://www.trace-ta-route.com/wp-content/uploads/2023/05/Venise-Grand-Canal-Ponte-Accademia-1-Trace-Ta-Route-blog-voyage.jpg', isCorrect: false, hidden: false , id : '4' }
  ],
  message: '',
  hint: 'Un autre pays est présent dans la ville',
  answerChecked: false,
  showValidationButton: false,
  showNextButton: false,
  numberOfErrors: 0,
  difficulty: Difficulty.Easy,
  answered: false
};

export const QUESTION_4: Question = {
  id: '4',
  intitule: 'Dans quel pays se trouve le désert du Sahara ?',
  answers: [
    { text: 'Arabie Saoudite', image: 'https://ulysse.com/news/wp-content/uploads/2024/10/Arabie-Saoudite-El-Mukaab.jpg', isCorrect: false, hidden: false , id : '1' },
    { text: 'Égypte', image: 'https://img-4.linternaute.com/WTvfQ_8j8ac4jshG1vBidctBwc8=/660x366/smart/305a4e87618243c49c4e2f17f3b390a7/ccmcms-linternaute/18061072.jpg', isCorrect: true, hidden: false , id : '2' },
    { text: 'Inde', image: 'https://lh3.googleusercontent.com/proxy/d7ujjpFLMWBhyluB_2WD_3a81MCVIPSIJ92NgjICTkgzNOZS7KN4T7EoWdpAaGYv9m7mzvm8c7BrVXBipQ', isCorrect: false, hidden: false , id : '3' },
    { text: 'Australie', image: 'https://www.cherifaistesvalises.com/wp-content/uploads/2024/04/Australie-villes.jpg.webp', isCorrect: false, hidden: false , id : '4' }
  ],
  message: '',
  hint: 'Le pays est en Afrique',
  answerChecked: false,
  showValidationButton: false,
  showNextButton: false,
  numberOfErrors: 0,
  difficulty: Difficulty.Easy,
  answered: false
};

export const QUESTION_5: Question = {
  id: '5',
  intitule: 'Quelle ville est célèbre pour sa tour penchée ?',
  answers: [
    { text: 'Pise', image: 'https://static.nationalgeographic.fr/files/styles/image_3200/public/iStock-929861782.webp?w=1600&h=900', isCorrect: true, hidden: false , id : '1' },
    { text: 'Venise', image: 'https://www.trace-ta-route.com/wp-content/uploads/2023/05/Venise-Grand-Canal-Ponte-Accademia-1-Trace-Ta-Route-blog-voyage.jpg', isCorrect: false, hidden: false , id : '2' },
    { text: 'Florence', image: 'https://florencesite.fr/images/florencesite.jpg', isCorrect: false, hidden: false , id : '3' },
    { text: 'Rome', image: 'https://shorturl.at/m7CIA', isCorrect: false, hidden: false , id : '4' }
  ],
  message: '',
  hint: 'La ville a un i dans son nom',
  answerChecked: false,
  showValidationButton: false,
  showNextButton: false,
  numberOfErrors: 0,
  difficulty: Difficulty.Easy,
  answered: false
};


export const QUESTION_3: Question = {
  id: '3',
  intitule: 'Quel est le plus long fleuve du monde ?',
  answers: [
    { text: 'Amazon', image: 'https://www.larousse.fr/encyclopedie/data/images/1314421-Amazone.jpg', isCorrect: false, hidden: false , id : '1' },
    { text: 'Yangtsé', image: 'https://www.cielchine.com/wp-content/uploads/2019/03/Croisiere-Yangtse-1.jpg', isCorrect: false, hidden: false , id : '2' },
    { text: 'Mississippi', image: 'https://www.mcknight.org/wp-content/uploads/Mississippi-River-Aerial.jpg', isCorrect: false, hidden: false , id : '3' },
    { text: 'Nil', image: 'https://i0.wp.com/lenouveaucenacle.fr/wp-content/uploads/2013/07/nil.jpg?fit=685%2C457', isCorrect: true, hidden: false , id : '4' },
  ],
  message: '',
  hint: 'Le fleuve est en Afrique',
  answerChecked: false,
  showValidationButton: false,
  showNextButton: false,
  numberOfErrors: 0,
  difficulty: Difficulty.Medium,
  answered: false
};

export const QUESTION_7: Question = {
  id: '7',
  intitule: 'Quel est le plus haut sommet du monde ?',
  answers: [
    { text: 'Mont Everest', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Everest_North_Face_toward_Base_Camp_Tibet_Luca_Galuzzi_2006_edit_1.jpg/330px-Everest_North_Face_toward_Base_Camp_Tibet_Luca_Galuzzi_2006_edit_1.jpg', isCorrect: true, hidden: false, id: '1' },
    { text: 'Mont Kilimandjaro', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Mount_Kilimanjaro.jpg/330px-Mount_Kilimanjaro.jpg', isCorrect: false, hidden: false, id: '2' },
    { text: 'Mont Elbrouz', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Mount_Elbrus_May_2008.jpg/330px-Mount_Elbrus_May_2008.jpg', isCorrect: false, hidden: false, id: '3' },
    { text: 'Mont McKinley', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Wonder_Lake_and_Denali.jpg/1280px-Wonder_Lake_and_Denali.jpg', isCorrect: false, hidden: false, id: '4' },
  ],
  message: '',
  hint: 'Ce sommet est situé en Asie.',
  answerChecked: false,
  showValidationButton: false,
  showNextButton: false,
  numberOfErrors: 0,
  difficulty: Difficulty.Medium,
  answered: false
};

export const QUESTION_8: Question = {
  id: '8',
  intitule: 'Quel est l’animal terrestre le plus rapide ?',
  answers: [
    { text: 'Guepard', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/TheCheethcat.jpg/330px-TheCheethcat.jpg', isCorrect: true, hidden: false, id: '1' },
    { text: 'Lion', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/011_The_lion_king_Tryggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg/330px-011_The_lion_king_Tryggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg', isCorrect: false, hidden: false, id: '2' },
    { text: 'Antilope', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Haeckel_Antilopina.jpg/330px-Haeckel_Antilopina.jpg', isCorrect: false, hidden: false, id: '3' },
    { text: 'Léopard', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Namibie_Etosha_Leopard_01edit.jpg/330px-Namibie_Etosha_Leopard_01edit.jpg', isCorrect: false, hidden: false, id: '4' },
  ],
  message: '',
  hint: 'Cet animal est célèbre pour ses sprints éclairs.',
  answerChecked: false,
  showValidationButton: false,
  showNextButton: false,
  numberOfErrors: 0,
  difficulty: Difficulty.Difficult,
  answered: false
};

export const QUESTION_9: Question = {
  id: '9',
  intitule: 'Quel est le plus grand désert du monde ?',
  answers: [
    { text: 'Désert du Sahara', image: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Sahara_Dunes.jpg', isCorrect: false, hidden: false, id: '1' },
    { text: 'Désert de Gobi', image: 'https://upload.wikimedia.org/wikipedia/commons/4/42/Gobi_desert.jpg', isCorrect: false, hidden: false, id: '2' },
    { text: 'Désert d’Atacama', image: 'https://upload.wikimedia.org/wikipedia/commons/2/20/Atacama_Desert_%2811063876283%29.jpg', isCorrect: false, hidden: false, id: '3' },
    { text: 'Antarctique', image: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/Antarctica_Blue-Ice.jpg', isCorrect: true, hidden: false, id: '4' },
  ],
  message: '',
  hint: 'Ce désert est recouvert de glace.',
  answerChecked: false,
  showValidationButton: false,
  showNextButton: false,
  numberOfErrors: 0,
  difficulty: Difficulty.Medium,
  answered: false
};

export const QUESTION_10: Question = {
  id: '10',
  intitule: 'Quelle est la capitale de l’Australie ?',
  answers: [
    { text: 'Sydney', image: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Sydney_skyline_from_the_north_aerial_2010.jpg', isCorrect: false, hidden: false, id: '1' },
    { text: 'Melbourne', image: 'https://upload.wikimedia.org/wikipedia/commons/f/f0/Melbourne_skyline_and_river.jpg', isCorrect: false, hidden: false, id: '2' },
    { text: 'Canberra', image: 'https://upload.wikimedia.org/wikipedia/commons/d/db/Parliament_House_Canberra.jpg', isCorrect: true, hidden: false, id: '3' },
    { text: 'Brisbane', image: 'https://upload.wikimedia.org/wikipedia/commons/8/8b/Brisbane_CBD_and_Brisbane_River.jpg', isCorrect: false, hidden: false, id: '4' },
  ],
  message: '',
  hint: 'Ce n’est pas la plus grande ville du pays.',
  answerChecked: false,
  showValidationButton: false,
  showNextButton: false,
  numberOfErrors: 0,
  difficulty: Difficulty.Easy,
  answered: false
};

export const QUESTION_11: Question = {
  id: '11',
  intitule: 'Quel pays possède le plus grand nombre d’îles au monde ?',
  answers: [
    { text: 'Indonésie', image: 'https://upload.wikimedia.org/wikipedia/commons/9/90/Raja_Ampat_Islands.jpg', isCorrect: false, hidden: false, id: '1' },
    { text: 'Canada', image: 'https://upload.wikimedia.org/wikipedia/commons/7/7a/Canadian_Arctic_Archipelago.jpg', isCorrect: false, hidden: false, id: '2' },
    { text: 'Suède', image: 'https://upload.wikimedia.org/wikipedia/commons/7/73/Stockholm_archipelago_in_summer.jpg', isCorrect: true, hidden: false, id: '3' },
    { text: 'Philippines', image: 'https://upload.wikimedia.org/wikipedia/commons/6/66/Philippines_Boracay_Island.jpg', isCorrect: false, hidden: false, id: '4' },
  ],
  message: '',
  hint: 'Ce pays nordique compte plus de 200 000 îles !',
  answerChecked: false,
  showValidationButton: false,
  showNextButton: false,
  numberOfErrors: 0,
  difficulty: Difficulty.Difficult,
  answered: false
};


export const QUESTION_2: Question = {
  id: '2',
  intitule: 'Quelle est la durée d’un match de football?',
  answers: [
    { text: '60 minutes', isCorrect: false, hidden: false , id : '1' },
      { text: '30 minutes', isCorrect: false, hidden: false , id : '2' },
      { text: '90 minutes', isCorrect: true, hidden: false , id : '3' },
      { text: '75 minutes', isCorrect: false, hidden: false , id : '4' }
  ],
  message:'',
  hint:'Une mi-temps dure 45 minutes',
  answerChecked: false,
  showValidationButton: false ,
  showNextButton: false,
  numberOfErrors: 0,
  difficulty: Difficulty.Easy,
  answered: false
};


export const QUIZ_LIST: Quiz[] = [
  {
    id: '1',
    name: 'Les capitales du monde',
    description: 'Testez vos connaissances sur les capitales du monde !',
    theme: 'Géographie',
    questions: [QUESTION_1,QUESTION_3,QUESTION_4,QUESTION_5,QUESTION_6,QUESTION_7,QUESTION_8, QUESTION_9,QUESTION_10,QUESTION_11],
    withImage: true
  },
  {
    id: '2',
    name: 'Coupe du monde',
    theme: 'football',
    description: 'Testez vos connaissances sur la coupe du monde de football !',
    questions: [QUESTION_2],
    withImage: false
  },
  {
    id: '2',
    name: 'Coupe du monde',
    theme: 'football',
    description: 'Testez vos connaissances sur la coupe du monde de football !',
    questions: [QUESTION_2],
    withImage: false
  },  {
    id: '2',
    name: 'Coupe du monde',
    theme: 'football',
    description: 'Testez vos connaissances sur la coupe du monde de football !',
    questions: [QUESTION_2],
    withImage: false
  },  {
    id: '2',
    name: 'Coupe du monde',
    theme: 'football',
    description: 'Testez vos connaissances sur la coupe du monde de football !',
    questions: [QUESTION_2],
    withImage: false
  },  {
    id: '2',
    name: 'Coupe du monde',
    theme: 'football',
    description: 'Testez vos connaissances sur la coupe du monde de football !',
    questions: [QUESTION_2],
    withImage: false
  },  {
    id: '2',
    name: 'Coupe du monde',
    theme: 'football',
    description: 'Testez vos connaissances sur la coupe du monde de football !',
    questions: [QUESTION_2],
    withImage: false
  },
];
