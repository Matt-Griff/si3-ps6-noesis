import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import Config from "chart.js/dist/core/core.config";
import { BehaviorSubject } from "rxjs";
import { serverUrl } from "src/config/server.config";
import { MRLIA, USERS } from "src/mocks/user.mock";
import { ConfigurationProfile, FontSize, ImageSize } from "src/models/configuration-profile.model";
import { Gender, User } from "src/models/user.model";

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private readonly STORAGE_KEY = 'userConfiguration';
    private users: User[] = [];
    public users$: BehaviorSubject<User[]> = new BehaviorSubject<User[]>([]);
    private temporaryUsers: User[] = [];
    defaultUser: User = MRLIA;
    currentUser: User = this.defaultUser;

    private readonly API_URL = serverUrl + "/users";

    constructor(private http: HttpClient) {
        this.retrieveUsers();
        this.loadConfigurationFromStorage();
    }

    private retrieveUsers(): void {
        this.http.get<User[]>(this.API_URL).subscribe(
            response => {
                this.users = response;
                this.users$.next(this.users);
            }
        )
    }

    updateUserConfiguration(userId: number, updateConfig: ConfigurationProfile): void {
        console.log("Updating user configuration for user ID:", userId, "with config:", updateConfig);

        this.http.put<User>(`${this.API_URL}/${userId}/config`, updateConfig).subscribe(
            response => {
                console.log('User configuration updated successfully:', response);
                this.retrieveUsers();
            },
            error => {
                console.error('Error updating user configuration:', error);
            }
        );
    }

    getUsers(): User[] {
        return this.users;
    }

    getCurrentUser(): User {
        return this.currentUser;
    }

    setCurrentUser(userId: number): void {
        const user = this.getUserById(userId) || this.getTemporaryUserById(userId);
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
        return user ?? null;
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
        console.log("Saving configuration to storage:", this.currentUser.id, config);
        localStorage.setItem(this.STORAGE_KEY + this.currentUser.id, JSON.stringify(config));
    }

    private loadConfigurationFromStorage(): void {
        const storedConfig = localStorage.getItem(this.STORAGE_KEY + this.defaultUser.id);
        if (storedConfig) {
            this.defaultUser.configurationProfile = JSON.parse(storedConfig);
        }
    }

    getCurrentUserId(): number {
        return this.currentUser.id; 
    }

    getNewUserId(): number {
        const maxId = this.users.reduce((max, user) => Math.max(max, user.id), 0);
        return maxId + 1;
    }

    createNewUser(): User {
        const newUserId = this.getNewUserId();
        const newUser: User = {
            id: newUserId,
            surname: "New",
            firstName: "User",
            dateOfBirth: new Date(),
            gender: null,
            profilePicture: "./assets/utilisateur.png",
            configurationProfile: this.createDefaultConfigurationProfile(newUserId),
        };
        return newUser;
    }

    addNewUser(user: User): void {
        const existingUser = this.getTemporaryUserById(user.id);
        if (!existingUser) {
            console.error(`Temporary user with ID ${user.id} not found.`);
            return;
        }
        // No need to remove the temporary user from the list, as it will be removed when with the ngOnDestroy method in the component

        // Update api
        this.saveUserToApi(user).subscribe(
            response => {
                this.retrieveUsers();
            }
        )
    }

    private saveUserToApi(user: User) {
        const url = serverUrl + "/users";
        const headers = { 'Content-Type': 'application/json' };
        const body = JSON.stringify(user);
        console.log("Saving user to API:", body);
        return this.http.post(url, body, { headers });
    }
        

    private createDefaultConfigurationProfile(userId: number): ConfigurationProfile {
        const defaultConfig: ConfigurationProfile = {
            fontSize: FontSize.Medium,
            imageSize: ImageSize.Medium,
            hintAfterXSeconds: 5,
            interactionReminderAfterXSeconds: 10,
            RemoveAnswerAfterXFails: 3,
            skipToNextQuestionAfterXFails: 3,
            confirmationBeforeValidation: true,
            maximumOfAnswersPerQuestion: 4,
        };
        return defaultConfig;
    }

    addTemporaryUser(user: User): void {
        this.temporaryUsers.push(user);
    }

    getTemporaryUserById(userId: number): User | null {
        const user = this.temporaryUsers.find(user => user.id === userId);
        return user ?? null;
    }

    removeTemporaryUser(userId: number): void {
        if(!this.isTemporaryUser(userId)) {
            console.error(`User with ID ${userId} is not a temporary user.`);
            return;
        }
        const user = this.getTemporaryUserById(userId);
        if (user) {
            this.temporaryUsers = this.temporaryUsers.filter(user => user.id !== userId);
            localStorage.removeItem(this.STORAGE_KEY + userId);
        } else {
            console.error(`Temporary user with ID ${userId} not found.`);
        }
    }

    isTemporaryUser(userId: number): boolean {
        return this.temporaryUsers.some(user => user.id === userId);
    }

    deleteUser(userId: number): void {
        const userIndex = this.users.findIndex(user => user.id === userId);
        if (userIndex !== -1) {
            this.http.delete(`${this.API_URL}/${userId}`).subscribe(
                () => {
                    this.users.splice(userIndex, 1);
                    this.users$.next(this.users);
                    console.log(`User with ID ${userId} deleted successfully.`);
                },
                error => {
                    console.error(`Error deleting user with ID ${userId}:`, error);
                }
            );
        } else {
            console.error(`User with ID ${userId} not found.`);
        }
    }
}
