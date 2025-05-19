import { ConfigurationProfile } from "./configuration-profile.model";

export interface User {
    id: number;
    surname: string;
    firstName: string;
    dateOfBirth: Date;
    gender: Gender | null;
    profilePicture: string;
    configurationProfile: ConfigurationProfile;
    dateOfCreation?: Date;
}

export enum Gender{
    Male = "M",
    Female = "F"
}