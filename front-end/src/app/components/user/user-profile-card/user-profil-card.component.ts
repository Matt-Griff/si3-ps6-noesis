import { Component, Input } from "@angular/core";
import { Router } from "@angular/router";
import { User } from "src/models/user.model";

@Component({
    selector: "app-user-profile-card",
    templateUrl: "./user-profile-card.component.html",
    styleUrls: ["./user-profile-card.component.scss"],
})

export class UserProfileCardComponent {

    @Input() user!: User;
    private userProfileCardRouter: Router;

    constructor(private router: Router) {
        this.userProfileCardRouter = router;
    }

    ngOnInit(): void {

    }
    onConnect() {
        localStorage.setItem("isAdmin", "false");
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userId", this.user.id.toString());
        localStorage.setItem("profilePicture", this.user.profilePicture);
        this.userProfileCardRouter.navigate(["/homepage"]);
    }

    onEdit() {
        this.userProfileCardRouter.navigate(["/profile-configuration"]);
    }

    onStats() {
        this.userProfileCardRouter.navigate(["/statistiques/accueilli/"+this.user.id]);
    }

}