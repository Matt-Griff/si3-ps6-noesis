import { ConfigurationProfile } from "./configuration-profile.model";

export interface User {
    id: number;
    surname: string;
    firstName: string;
    dateOfBirth: Date;
    gender: Gender;
    profilePicture: string;
    configurationProfile: ConfigurationProfile;
    diseaseStage: string;
    disorders: string[];
}

export enum Gender{
    Male = "M",
    Female = "F"
}