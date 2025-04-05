import { ConfigurationProfile } from "./configuration-profile.model";

export interface User {
    id: string;
    surname: string;
    firstName: string;
    dateOfBirth: Date;
    gender: Gender;
    profilePicture: string;
    configurationProfile: ConfigurationProfile;
}

export enum Gender{
    Male = "M",
    Female = "F"
}