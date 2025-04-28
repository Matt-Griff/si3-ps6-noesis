import { User } from "src/models/user.model";
import { Gender } from "src/models/user.model";
import { CONFIG_MRLIA, CONFIG_PRECILIA } from "./configuration.mock";

export const MRLIA: User = {
    id: 1,
    surname: 'Vladimiros',
    firstName: 'Lia',
    dateOfBirth: new Date(65,1,23),//année - mois -jour
    gender: Gender.Male,
    profilePicture: './assets/image.png',
    configurationProfile: CONFIG_MRLIA,
    dateOfCreation: new Date(2023, 2, 15),
    diseaseStage: 'Léger',
    disorders: ['Trouble mémoire', 'Difficulté d\'orientation']
}
export const MMEPRECILIA: User = {
    id: 2,
    surname: 'Précilia',
    firstName: 'Mélanie',
    dateOfBirth: new Date(75,12,12),//année - mois -jour
    gender : Gender.Female,
    profilePicture: './assets/confetti.png',
    configurationProfile: CONFIG_PRECILIA,
    diseaseStage: 'Moyen',
    disorders: ['Trouble mémoire', 'Difficulté d\'orientation']
}

export const USERS: User[] = [
    MRLIA, // More to come
    MMEPRECILIA,
]