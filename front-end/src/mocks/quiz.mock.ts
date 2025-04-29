import { Quiz } from '../models/quiz.model';
import { Difficulty, Question } from '../models/question.model';

export const QUESTION_1: Question = {
  id: '1',
  intitule: 'Quelle est la capitale de la France ?',
  answers: [
    { text: 'Rome', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Saint_Peter%27s_Square_Vatican_04.jpg/1280px-Saint_Peter%27s_Square_Vatican_04.jpg', isCorrect: false, hidden: false, id : '1' ,nbClicked : 0},
    { text: 'Barcelone', image: 'https://shorturl.at/Yki5W', isCorrect: false, hidden: false , id : '2' ,nbClicked : 0},
    { text: 'Paris', image: 'https://shorturl.at/DSBH8', isCorrect: true, hidden: false , id : '3' ,nbClicked : 0},
    { text: 'Berlin', image: 'https://shorturl.at/dWhNb', isCorrect: false, hidden: false , id : '4' ,nbClicked : 0},
    { text: 'Londres', image: 'https://shorturl.at/JRK4H', isCorrect: false, hidden: false , id : '5' ,nbClicked : 0},
    { text: 'Lisbonne', image: 'https://media.routard.com/image/62/8/lisbonne-2.1475628.w430.jpg', isCorrect: false, hidden: false , id : '6' ,nbClicked : 0},
    { text: 'Madrid', image: 'https://content.r9cdn.net/rimg/dimg/5f/38/353ec907-ap-MAD-551b0685.jpg', isCorrect: false, hidden: false , id : '7' ,nbClicked : 0},
    { text: 'Amsterdam', image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/43/2c/43/les-maison-typiques-a.jpg', isCorrect: false, hidden: false , id : '8' ,nbClicked : 0}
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
    { text: 'Milan', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Milan_Cathedral_from_Piazza_del_Duomo.jpg/280px-Milan_Cathedral_from_Piazza_del_Duomo.jpg', isCorrect: false, hidden: false , id : '1' ,nbClicked : 0},
    { text: 'Naples', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlT8jKbDfaLpRhPHRjDdKUgk1SFuAVdcXCdA&s', isCorrect: false, hidden: false , id : '2' ,nbClicked : 0},
    { text: 'Rome', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Saint_Peter%27s_Square_Vatican_04.jpg/1280px-Saint_Peter%27s_Square_Vatican_04.jpg', isCorrect: true, hidden: false , id : '3' ,nbClicked : 0},
    { text: 'Venise', image: 'https://www.trace-ta-route.com/wp-content/uploads/2023/05/Venise-Grand-Canal-Ponte-Accademia-1-Trace-Ta-Route-blog-voyage.jpg', isCorrect: false, hidden: false , id : '4',nbClicked : 0 }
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
    { text: 'Arabie Saoudite', image: 'https://ulysse.com/news/wp-content/uploads/2024/10/Arabie-Saoudite-El-Mukaab.jpg', isCorrect: false, hidden: false , id : '1' ,nbClicked : 0},
    { text: 'Égypte', image: 'https://img-4.linternaute.com/WTvfQ_8j8ac4jshG1vBidctBwc8=/660x366/smart/305a4e87618243c49c4e2f17f3b390a7/ccmcms-linternaute/18061072.jpg', isCorrect: true, hidden: false , id : '2' ,nbClicked : 0},
    { text: 'Inde', image: 'https://lh3.googleusercontent.com/proxy/d7ujjpFLMWBhyluB_2WD_3a81MCVIPSIJ92NgjICTkgzNOZS7KN4T7EoWdpAaGYv9m7mzvm8c7BrVXBipQ', isCorrect: false, hidden: false , id : '3' ,nbClicked : 0},
    { text: 'Australie', image: 'https://www.cherifaistesvalises.com/wp-content/uploads/2024/04/Australie-villes.jpg.webp', isCorrect: false, hidden: false , id : '4',nbClicked : 0 }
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
    { text: 'Pise', image: 'https://static.nationalgeographic.fr/files/styles/image_3200/public/iStock-929861782.webp?w=1600&h=900', isCorrect: true, hidden: false , id : '1' ,nbClicked : 0},
    { text: 'Venise', image: 'https://www.trace-ta-route.com/wp-content/uploads/2023/05/Venise-Grand-Canal-Ponte-Accademia-1-Trace-Ta-Route-blog-voyage.jpg', isCorrect: false, hidden: false , id : '2' ,nbClicked : 0},
    { text: 'Florence', image: 'https://florencesite.fr/images/florencesite.jpg', isCorrect: false, hidden: false , id : '3' ,nbClicked : 0},
    { text: 'Rome', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Saint_Peter%27s_Square_Vatican_04.jpg/1280px-Saint_Peter%27s_Square_Vatican_04.jpg', isCorrect: false, hidden: false , id : '4',nbClicked : 0 }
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
    { text: 'Amazon', image: 'https://www.larousse.fr/encyclopedie/data/images/1314421-Amazone.jpg', isCorrect: false, hidden: false , id : '1' ,nbClicked : 0},
    { text: 'Yangtsé', image: 'https://www.cielchine.com/wp-content/uploads/2019/03/Croisiere-Yangtse-1.jpg', isCorrect: false, hidden: false , id : '2' ,nbClicked : 0},
    { text: 'Mississippi', image: 'https://www.mcknight.org/wp-content/uploads/Mississippi-River-Aerial.jpg', isCorrect: false, hidden: false , id : '3' ,nbClicked : 0},
    { text: 'Nil', image: 'https://i0.wp.com/lenouveaucenacle.fr/wp-content/uploads/2013/07/nil.jpg?fit=685%2C457', isCorrect: true, hidden: false , id : '4' ,nbClicked : 0},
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
    { text: 'Mont Everest', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Everest_North_Face_toward_Base_Camp_Tibet_Luca_Galuzzi_2006_edit_1.jpg/330px-Everest_North_Face_toward_Base_Camp_Tibet_Luca_Galuzzi_2006_edit_1.jpg', isCorrect: true, hidden: false, id: '1' ,nbClicked : 0},
    { text: 'Mont Kilimandjaro', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Mount_Kilimanjaro.jpg/330px-Mount_Kilimanjaro.jpg', isCorrect: false, hidden: false, id: '2' ,nbClicked : 0},
    { text: 'Mont Elbrouz', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Mount_Elbrus_May_2008.jpg/330px-Mount_Elbrus_May_2008.jpg', isCorrect: false, hidden: false, id: '3' ,nbClicked : 0},
    { text: 'Mont McKinley', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Wonder_Lake_and_Denali.jpg/1280px-Wonder_Lake_and_Denali.jpg', isCorrect: false, hidden: false, id: '4' ,nbClicked : 0},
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
    { text: 'Guepard', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/TheCheethcat.jpg/330px-TheCheethcat.jpg', isCorrect: true, hidden: false, id: '1' ,nbClicked : 0},
    { text: 'Lion', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/011_The_lion_king_Tryggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg/330px-011_The_lion_king_Tryggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg', isCorrect: false, hidden: false, id: '2' ,nbClicked : 0},
    { text: 'Antilope', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Haeckel_Antilopina.jpg/330px-Haeckel_Antilopina.jpg', isCorrect: false, hidden: false, id: '3' ,nbClicked : 0},
    { text: 'Léopard', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Namibie_Etosha_Leopard_01edit.jpg/330px-Namibie_Etosha_Leopard_01edit.jpg', isCorrect: false, hidden: false, id: '4' ,nbClicked : 0},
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
    { text: 'Désert du Sahara', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Sahara_satellite_hires.jpg/1920px-Sahara_satellite_hires.jpg', isCorrect: false, hidden: false, id: '1' ,nbClicked : 0},
    { text: 'Désert de Gobi', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Gobi_desert_fr.jpg/1280px-Gobi_desert_fr.jpg', isCorrect: false, hidden: false, id: '2' ,nbClicked : 0},
    { text: 'Désert d’Atacama', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Ecoregion_NT1303.svg/langfr-1280px-Ecoregion_NT1303.svg.png', isCorrect: false, hidden: false, id: '3' ,nbClicked : 0},
    { text: 'Antarctique', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Fryxellsee_Opt.jpg/1280px-Fryxellsee_Opt.jpg', isCorrect: true, hidden: false, id: '4' ,nbClicked : 0},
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
    { text: 'Sydney', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Sydney_Opera_House_-_Dec_2008.jpg/250px-Sydney_Opera_House_-_Dec_2008.jpg', isCorrect: false, hidden: false, id: '1' ,nbClicked : 0},
    { text: 'Melbourne', image: 'https://www.meltour.com/content/uploads/2024/10/visites-immanquables-melbourne-slider.webp', isCorrect: false, hidden: false, id: '2' ,nbClicked : 0},
    { text: 'Canberra', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Canberra_from_Mt_Ainslie_%285642431515%29.jpg/960px-Canberra_from_Mt_Ainslie_%285642431515%29.jpg', isCorrect: true, hidden: false, id: '3' ,nbClicked : 0},
    { text: 'Brisbane', image: 'https://www.voyage-australie.com/wp-content/uploads/adobestock-159165107-1280x800.jpeg', isCorrect: false, hidden: false, id: '4' ,nbClicked : 0},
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
    { text: 'Indonésie', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Indonesia_%28orthographic_projection%29.svg/langfr-250px-Indonesia_%28orthographic_projection%29.svg.png', isCorrect: false, hidden: false, id: '1' ,nbClicked : 0},
    { text: 'Canada', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Flag_of_Canada.svg/1280px-Flag_of_Canada.svg.png', isCorrect: false, hidden: false, id: '2' ,nbClicked : 0},
    { text: 'Suède', image: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Carte_de_la_Su%C3%A8de.png', isCorrect: true, hidden: false, id: '3' ,nbClicked : 0},
    { text: 'Philippines', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Flag_of_the_Philippines.svg/1920px-Flag_of_the_Philippines.svg.png', isCorrect: false, hidden: false, id: '4' ,nbClicked : 0},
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
    { text: '60 minutes', isCorrect: false, hidden: false , id : '1' ,nbClicked : 0},
      { text: '30 minutes', isCorrect: false, hidden: false , id : '2' ,nbClicked : 0},
      { text: '90 minutes', isCorrect: true, hidden: false , id : '3' ,nbClicked : 0},
      { text: '75 minutes', isCorrect: false, hidden: false , id : '4' ,nbClicked : 0}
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
    withImage: true,
    image: 'https://i.ebayimg.com/images/g/Nc0AAOSw1XZjBNgF/s-l1200.jpg'
  },
  {
    id: '2',
    name: 'Coupe du monde',
    theme: 'football',
    description: 'Testez vos connaissances sur la coupe du monde de football !',
    questions: [QUESTION_2],
    withImage: false,
    image: 'https://static.guim.co.uk/sys-images/Sport/Pix/pictures/2010/12/2/1291294801429/2022-World-Cup-006.jpg'
  },
  {
    id: '3',
    name: 'Les animaux',
    theme: 'Animaux',
    description: 'Testez vos connaissances sur les animaux !',
    questions: [QUESTION_1,QUESTION_2,QUESTION_3,QUESTION_4,QUESTION_5,QUESTION_6,QUESTION_7, QUESTION_8,QUESTION_9,QUESTION_10],
    withImage: true,
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Animal_diversity.jpg'
  },
  {
    id: '4',
    name: 'Les pays',
    theme: 'Géographie',
    description: 'Testez vos connaissances sur les pays du monde !',
    questions: [QUESTION_1,QUESTION_2,QUESTION_3,QUESTION_4,QUESTION_5,QUESTION_6,QUESTION_7, QUESTION_8,QUESTION_9,QUESTION_10],
    withImage: true,
    image: 'https://dailygeekshow.com/wp-content/uploads/2023/02/une-carte-monde-1024x576.jpg'
  },
  {
    id: '4',
    name: 'Les villes',
    theme: 'Géographie',
    description: 'Testez vos connaissances sur les pays du monde !',
    questions: [QUESTION_1,QUESTION_2,QUESTION_3,QUESTION_4,QUESTION_5,QUESTION_6,QUESTION_7, QUESTION_8,QUESTION_9,QUESTION_10],
    withImage: true,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg/960px-View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg'
  },
];
