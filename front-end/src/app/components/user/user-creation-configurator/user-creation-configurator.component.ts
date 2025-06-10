import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import { Router } from "@angular/router";
import { User } from "src/models/user.model";
import { UserService } from "src/services/user-service.service";
import { isUserValid } from "src/utils/user-validator";

@Component({
    selector: 'app-user-creation-configurator',
    templateUrl: './user-creation-configurator.component.html',
    styleUrls: ['./user-creation-configurator.component.scss']
})

export class UserCreationConfiguratorComponent implements OnInit, OnDestroy {

    @Input()
    public user!: User;

    formGroup!: FormGroup

    public warningMessage: string = "";
    private formValues: any;
    private initialFormValues: any = {};
    private disableGuard: boolean = false;

    constructor(private userService: UserService, private formBuilder: FormBuilder, private router: Router) {
        
    }

    ngOnInit(): void {
        this.formGroup = this.formBuilder.group({
            surname: [this.user.surname === "New" ? "" : this.user.surname],
            firstName: [this.user.firstName === "User" ? "" : this.user.firstName],
            dateOfBirth: [this.user.dateOfBirth === undefined ? "" : this.user.dateOfBirth],
            gender: [this.user.gender === undefined ? "" : this.user.gender],
            profilePictureUrl: [this.user.profilePicture === "./assets/utilisateur.png" ? "" : this.user.profilePicture],
        });

        // Stocke les valeurs initiales
        this.initialFormValues = { ...this.formGroup.value };



        this.formGroup.valueChanges.subscribe((value) => {
            this.user.surname = value.surname;
            this.user.firstName = value.firstName;
            this.user.dateOfBirth = value.dateOfBirth;
            this.user.gender = value.gender;
            if(this.imageExists(value.profilePictureUrl)) {
                this.user.profilePicture = value.profilePictureUrl;
            } else {
                this.user.profilePicture = "./assets/utilisateur.png";
            }
            this.user.dateOfCreation = new Date();
            this.formValues = value;
        });
    }

    ngOnDestroy(): void {
        const currentNavigation = this.router.getCurrentNavigation();
        const targetUrl = currentNavigation?.finalUrl?.toString();

        if (!targetUrl?.includes('/profile-configuration')) {
            this.userService.removeTemporaryUser(this.user.id)
        }

    }

    public isFormModified(): boolean {
        const currentValues = this.formGroup.value;
        return Object.keys(currentValues).some(key => {
            return currentValues[key] !== this.initialFormValues[key];
        });
    }

    public isGoingToProfilConfig(): boolean {
        const currentNavigation = this.router.getCurrentNavigation();
        const targetUrl = currentNavigation?.finalUrl?.toString();
        return targetUrl?.includes('/profile-configuration') as boolean;
    }
    

    navigateToProfileConfig() {
        const url = "/profile-configuration/" + this.user.id;
        this.router.navigate([url]);
    }


    // addDisorder(): void {
    //     this.user.disorders.push("");
    //     this.formGroup.addControl("disorder_" + (this.user.disorders.length - 1), this.formBuilder.control(this.user.disorders[this.user.disorders.length - 1]));
    // }
    
    // removeDisorder(index: number): void {
    //     this.user.disorders.splice(index, 1);
    //     this.formGroup.removeControl("disorder_" + index);
    // }

    saveUser() {
        const validation = isUserValid(this.user);
        if (!validation.isPassed) {     
            this.warningMessage = validation.message;
            return;       
        }
        this.disableGuard = true;
        this.userService.addNewUser(this.user);
        this.router.navigate(['/homepage']);
        
    }

    cancelUserCreation() {
        // Temporary user is already removed in ngOnDestroy
        this.router.navigate(["/homepage"]);
    }

    imageExists(url: string): boolean {
        const img = new Image();
        img.src = url;
        return img.complete && img.naturalWidth !== 0;
    }

    trackByIndex(index: number, _: any): number {
        return index;
    }

    public disableGuardFn(): boolean {
        return this.disableGuard;
    }


}
