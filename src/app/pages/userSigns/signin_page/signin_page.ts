import { Component, inject, signal } from "@angular/core";
import { GlobalsInjectable } from "../../../injectables/globals_injectable";
import { Router } from "@angular/router";
import { AuthService } from "../../../services/auth.service";
@Component({
    selector: 'SigninPage',
    template: `
        <div>
            <form ngNoForm (submit) = "signIn($event, si.value, pass.value)">
                <label for="si">Email or Username: </label>
                <input type="text" id="si" name="si" #si required>
                <br>
                <label for="pass">Password: </label>
                <input type="password" id="pass" name="pass" #pass required>
                <br>
                <button type="submit">Sign In</button>
            </form>
            <p [style.display] = "hideSIError() ? 'none' : 'block'">There was an error logging in.</p>
            <p>Don't have an account? <a class = "clickable" (click) = "toSignUp()">Sign Up Here!</a></p>
            <p><a (click) = "toHome()" class = "clickable">Return Home</a></p>
        </div>
    `,
    styleUrls: ['signin_page.css', '../sign_pages.css']
})

export class SigninPage{
    protected globalsInjectable = inject(GlobalsInjectable)
    protected router = inject(Router)
    protected apiUrl = `${this.globalsInjectable.serverBase}/userController/signIn`
    protected hideSIError = signal(true)
    protected authService = inject(AuthService)

    constructor(){

    }

    protected async signIn(e: Event, si: string, pass: string){
        e.preventDefault()
        try{
            await this.authService.getUserToken(si, pass) 
            this.toHome()
        }
        catch(e){
            console.error("sign in error: ", e)
            this.hideSIError.set(false)
        }
    }

    protected toSignUp(){
        this.router.navigate(["user/signUp"])
    }

    protected toHome(){
        this.router.navigate([""])
    }
}