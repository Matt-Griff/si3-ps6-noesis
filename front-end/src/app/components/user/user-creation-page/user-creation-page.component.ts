import { Component, EventEmitter, OnInit, ViewChild } from "@angular/core";
import { User } from "src/models/user.model";
import { UserService } from "src/services/user-service.service";
import { UserCreationConfiguratorComponent } from "../user-creation-configurator/user-creation-configurator.component";

@Component({
    selector: 'app-user-creation-page',
    templateUrl: './user-creation-page.component.html',
    styleUrls: ['./user-creation-page.component.scss']
})

export class UserCreationPageComponent implements OnInit {

    public user!: User;
    @ViewChild(UserCreationConfiguratorComponent)
    configuratorComponent!: UserCreationConfiguratorComponent;

    constructor(private readonly userService: UserService) {
    }


    ngOnInit(): void {
        const state = history.state;
    
        if (state) {
            const userIndex = state.userIndex;
            this.user = this.userService.getTemporaryUserById(userIndex) as User;
           

            if (!this.user) {
                this.user = this.userService.createNewUser();
                this.userService.addTemporaryUser(this.user);
            }
        }
        
           
    }

    isFormModified(): boolean {
        return this.configuratorComponent.isFormModified();
    }

    isGoingToProfilConfig(): boolean {
        return this.configuratorComponent.isGoingToProfilConfig();
    }

    disableGuardFn(): boolean {
        return this.configuratorComponent.disableGuardFn();
    }
}