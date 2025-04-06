import { Component, Input } from "@angular/core";
import { User } from "src/models/user.model";

@Component({
    selector: "app-user-profile-card",
    templateUrl: "./user-profile-card.component.html",
    styleUrls: ["./user-profile-card.component.scss"],
})

export class UserProfileCardComponent {

    @Input() user!: User;

    constructor() {
    }

    ngOnInit(): void {

    }
    onConnect() {

    }

    onEdit() {

    }

    onStats() {
        
    }

}