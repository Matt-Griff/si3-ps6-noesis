import { Component, Input } from "@angular/core";
import { Router } from "@angular/router";
import { User } from "src/models/user.model";
import { UserService } from "src/services/user-service.service";

@Component({
    selector: "app-user-profile-card",
    templateUrl: "./user-profile-card.component.html",
    styleUrls: ["./user-profile-card.component.scss"],
})

export class UserProfileCardComponent {

    @Input() user!: User;
    private userProfileCardRouter: Router;

    constructor(private router: Router, public userService: UserService) {
        this.userProfileCardRouter = router;
    }

    ngOnInit(): void {

    }

    onConnect() {
        localStorage.setItem("isAdmin", "false");
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userId", this.user.id.toString());
        localStorage.setItem("profilePicture", this.user.profilePicture);
        this.userService.setCurrentUser(this.user.id);
        this.userProfileCardRouter.navigate(["/homepage"]);
    }

    onEdit() {
        this.userService.setCurrentUser(this.user.id);
        this.userProfileCardRouter.navigate(["/profile-configuration", this.user.id]);
    }

    onStats() {
        this.userService.setCurrentUser(this.user.id);
        this.userProfileCardRouter.navigate(["/statistiques/accueilli/"+this.user.id]);
    }

    delete() {
        if (confirm("Voulez-vous vraiment supprimer ce profil ?")) {
            this.userService.deleteUser(this.user.id);
        }
    }

}