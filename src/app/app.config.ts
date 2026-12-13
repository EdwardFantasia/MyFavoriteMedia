import { ApplicationConfig, provideBrowserGlobalErrorListeners, inject } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideAppInitializer } from '@angular/core';
import { AuthService } from './services/auth.service';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(),
    provideAppInitializer(async () => {
      const authService = inject(AuthService);
      try{
        //TODO: with this, local storage keeps getting rewritten upon a refresh even if user has a token, need to figure this out
        await authService.getGuestToken()
        if(!localStorage.getItem("token")){
          throw new Error("error creating guest token")
        }
      }
      catch(e){
        throw new Error("error getting guest")
      }
    })
  ]
};
