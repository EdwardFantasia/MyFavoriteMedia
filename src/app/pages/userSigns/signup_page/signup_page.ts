import { Component, inject, OnInit, signal } from "@angular/core";
import { GlobalsInjectable } from "../../../injectables/globals_injectable";
import { Router } from "@angular/router";

@Component({
    selector: 'SignupPage',
    template: `
        <div>
            <form ngNoForm (submit)="signUp($event, user.value, email.value, pass.value)">
                <label for="username">Username: </label>
                <input type="text" id="username" name="username" #user required>
                <br>
                <label for="email">Email: </label>
                <input type="email" id="email" name="email" #email required>
                <br>
                <label for="pass">Password: </label>
                <input type="password" id="pass" name="pass" #pass required>
                <br>
                <button type="submit">Sign Up</button>
            </form>
            <div>
                <p [style.display] = "hideUserCreated() ? 'none' : 'block'">User Created!</p>
                <p [style.display] = "hideCreateError() ? 'none' : 'block'">There was an error creating the account.</p>
            </div>
            <p>Have an account? <a class = "clickable" (click) = "toSignIn()">Sign In Here!</a></p>
            <p><a (click) = "toHome()" class = "clickable">Return Home</a></p>
        </div>
    `,
    styleUrls: ['signup_page.css', '../sign_pages.css']
})

export class SignupPage{
    protected globalsInjectable = inject(GlobalsInjectable)
    protected apiUrl = `${this.globalsInjectable.serverBase}/userController/createUser`
    protected router = inject(Router)
    protected hideUserCreated = signal(true)
    protected hideCreateError = signal(true)

    constructor(){

    }

    protected async signUp(e: Event, user: string, email: string, pass: string){
        e.preventDefault()
        try{
            const resp = await fetch(this.apiUrl, {
                headers: {
                    "Content-Type": "application/json",
                    'Accept': 'application/json',
                    "Authorization": "Bearer " + localStorage.getItem("token")
                },
                method: "POST",
                body: JSON.stringify({
                    username: user,
                    email: email,
                    pass: pass
                })
            })

            console.log("resp: ", resp)

            if(!resp.ok){
                throw new Error(`${resp.status}`)
            }

            this.toSignIn()
        }
        catch(e){
            this.hideCreateError.set(false)
            console.error(e)
        }
    }

    protected toSignIn(){
        this.router.navigate(["user/signIn"])
    }

    protected toHome(){
        this.router.navigate([""])
    }
}