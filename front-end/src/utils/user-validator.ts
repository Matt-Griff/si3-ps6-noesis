import { User } from "src/models/user.model"

const checkIfDateIsValid = (date: Date) => {
    const currentDate = new Date();
    const toCompareDate = new Date(date);
    
    // Check if the date is not the same as today
    if (toCompareDate.getFullYear() === currentDate.getFullYear() && toCompareDate.getMonth() === currentDate.getMonth() && toCompareDate.getDate() === currentDate.getDate()) {
        return {
            isPassed: false,
            message: "La date de naissance n'est pas valide"
        }
    }

    // Check if the date is not in the future
    if (toCompareDate > currentDate) {
        return {
            isPassed: false,
            message: "La date de naissance ne peut pas être dans le futur"
        }
    }

    // Check if the date is not too far in the past (e.g., more than 120 years ago)
    const maxDate = new Date(currentDate.getFullYear() - 120, currentDate.getMonth(), currentDate.getDate());
    if (toCompareDate < maxDate) {
        return {
            isPassed: false,
            message: "La date de naissance ne peut pas être plus ancienne que 120 ans"
        }
    }

    return {
        isPassed: true,
        message: ""
    }
}

const isUserValid = (user: User) => {

    if(!user.surname || user.surname.startsWith("New")) {
        return {
            isPassed: false,
            message: "Le nom de l'accueilli est incomplet"
        }
    }

    if(!user.firstName || user.firstName.startsWith("User")) {
        return {
            isPassed: false,
            message: "Le prénom de l'accueilli est incomplet"
        }
    }

    if(!user.dateOfBirth || !checkIfDateIsValid(user.dateOfBirth).isPassed) {
        return {
            isPassed: false,
            message: "La date de naissance de l'accueilli est invalide"
        }
    }

    if(!user.gender) {
        return {
            isPassed: false,
            message: "Le genre de l'accueilli n'est pas défini"
        }
    }

    // The profile pic will be set to default if not provided so no need to check it

    if(!user.diseaseStage) {
        return {
            isPassed: false,
            message: "Le stade de la maladie de l'accueilli n'est pas défini"
        }
    }

    // The user can have no disorders so no need to check it
    // But if it has, they should not be empty
    if(user.disorders.length > 0) {
        for(const disorder of user.disorders) {
            if(!disorder) {
                return {
                    isPassed: false,
                    message: "Le trouble n° " + (user.disorders.indexOf(disorder) + 1) + " est incomplet"
                }
            }
        }
    }

    
    return {
        isPassed: true,
        message: ""
    }
}

export { isUserValid, checkIfDateIsValid }