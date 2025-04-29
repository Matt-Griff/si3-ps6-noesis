import { Injectable } from "@angular/core";
import { MRLIA, USERS } from "src/mocks/user.mock";
import { ConfigurationProfile } from "src/models/configuration-profile.model";
import { User } from "src/models/user.model";

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private readonly STORAGE_KEY = 'userConfiguration';
    private users: User[] = USERS;
    defaultUser: User = MRLIA;
    currentUser: User = this.defaultUser;

    constructor() {
        this.loadConfigurationFromStorage();
    }

    getUsers(): User[] {
        return this.users;
    }

    getCurrentUser(): User {
        return this.currentUser;
    }

    setCurrentUser(userId: number): void {
        const user = this.getUserById(userId);
        if (user) {
            this.currentUser = user;
            this.saveConfigurationToStorage();
        } else {
            console.error(`User with ID ${userId} not found.`);
        }
        console.log("Current user set to:", this.currentUser);
    }

    getCurrentUserConfiguration(): ConfigurationProfile {
        const storedConfig = localStorage.getItem(this.STORAGE_KEY + this.currentUser.id);
        if (storedConfig) {
            this.currentUser.configurationProfile = JSON.parse(storedConfig);
        }        
        return this.currentUser.configurationProfile;
    }


    getDefaultUser(): User {
        return this.defaultUser;
    }

    getUserById(userId:number): User | null {
        const user = this.users.find(user => user.id === userId);
        return user ? user:null;
    }

    getDefaultUserConfiguration(): ConfigurationProfile {
        return this.defaultUser.configurationProfile;
    }

    updateCurrentUserConfiguration(updatedConfig: Partial<ConfigurationProfile>): void {
        this.currentUser.configurationProfile = {
            ...this.currentUser.configurationProfile,
            ...updatedConfig
        };
        this.saveConfigurationToStorage();
    }

    private saveConfigurationToStorage(): void {
        const config = this.currentUser.configurationProfile;
        localStorage.setItem(this.STORAGE_KEY + this.currentUser.id, JSON.stringify(config));
    }

    private loadConfigurationFromStorage(): void {
        const storedConfig = localStorage.getItem(this.STORAGE_KEY + this.defaultUser.id);
        if (storedConfig) {
            this.defaultUser.configurationProfile = JSON.parse(storedConfig);
        }
    }

    getCurrentUserId(): number {
        return this.defaultUser.id; 
  }


    
}
