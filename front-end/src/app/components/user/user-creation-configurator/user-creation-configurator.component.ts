import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { Router } from "@angular/router";
import { User } from "src/models/user.model";
import { UserService } from "src/services/user-service.service";

@Component({
    selector: 'app-user-creation-configurator',
    templateUrl: './user-creation-configurator.component.html',
    styleUrls: ['./user-creation-configurator.component.scss']
})

export class UserCreationConfiguratorComponent implements OnInit, OnDestroy {

    @Input()
    public user!: User;

    formGroup!: FormGroup

    constructor(private userService: UserService, private formBuilder: FormBuilder, private router: Router) {
        
    }

    ngOnInit(): void {
        this.formGroup = this.formBuilder.group({
            surname: [this.user.surname === "New" ? "" : this.user.surname],
            firstName: [this.user.firstName === "User" ? "" : this.user.firstName],
            dateOfBirth: [this.user.dateOfBirth === new Date() ? "" : this.user.dateOfBirth],
            gender: [],
            profilePictureUrl: [this.user.profilePicture === "" ? "" : this.user.profilePicture],
            diseaseStage: [this.user.diseaseStage === "" ? "" : this.user.diseaseStage],
            disorders: [this.user.disorders.length === 0 ? [] : this.user.disorders],
        });
    }

    ngOnDestroy(): void {
        this.userService.removeTemporaryUser(this.user.id);
    }

    navigateToProfileConfig() {
        const url = "/profile-configuration/" + this.user.id;
        this.router.navigate([url]);
    }



}
