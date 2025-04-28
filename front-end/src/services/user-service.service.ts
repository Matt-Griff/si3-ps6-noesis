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

    constructor() {
        this.loadConfigurationFromStorage();
    }

    getUsers(): User[] {
        return this.users;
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

    updateDefaultUserConfiguration(updatedConfig: Partial<ConfigurationProfile>): void {
        this.defaultUser.configurationProfile = {
            ...this.defaultUser.configurationProfile,
            ...updatedConfig
        };
        this.saveConfigurationToStorage();
    }

    private saveConfigurationToStorage(): void {
        const config = this.defaultUser.configurationProfile;
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(config));
    }

    private loadConfigurationFromStorage(): void {
        const storedConfig = localStorage.getItem(this.STORAGE_KEY);
        if (storedConfig) {
            this.defaultUser.configurationProfile = JSON.parse(storedConfig);
        }
    }

    getCurrentUserId(): number {
        return this.defaultUser.id; 
  }


    
}
