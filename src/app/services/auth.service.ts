import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, catchError, of } from 'rxjs';
import { GlobalsInjectable } from '../injectables/globals_injectable';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
    private globals_injectable = inject(GlobalsInjectable)
    public async getGuestToken(){
      try{
        let resp = await fetch(`${this.globals_injectable.serverBase}/auth/guest`, {
            method: 'GET',
            mode: "cors",
            headers: {
              'Accept': 'application/json',
            }
        })
        if(!resp.ok){
          throw new Error("call failed")
        }
        console.log("guest token: ", resp)
        let respJson = await resp.json()
        console.log("respJson: ", respJson)
        localStorage.setItem("token", respJson["accessToken"])
      }
      catch(e){
        throw new Error("call failed");
      }
    }

    public async getUserToken(si: string, pass: string){
      try{
            const resp = await fetch(`${this.globals_injectable.serverBase}/auth/signIn`, {
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "Authorization": "Bearer " + localStorage.getItem("token")
                },
                method: "POST",
                mode: "cors",
                body: JSON.stringify({
                    si: si,
                    pass: pass
                })
            })
            console.log("resp: ", resp)
            if(!resp.ok){
                throw new Error("bad resp")
            }
            const respJson = await resp.json()
            console.log("respJson: ", respJson)
            localStorage.setItem("token", respJson["accessToken"])
            if(respJson["pfp"]){
              this.globals_injectable.setUserProfile(respJson["pfp"])
            }
        }
        catch(e){
          console.log("auth.service: error signing in")
          throw new Error("sign in failed")
        }
    }
}