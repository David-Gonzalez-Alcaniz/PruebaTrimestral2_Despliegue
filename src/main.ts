import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';

/* Así es como aparece inicialmente

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
*/ 

// Así es como tiene que quedar añadiendo el provider. Eliminamos appConfig también.
bootstrapApplication(AppComponent, {
  providers: [provideHttpClient(), provideRouter(routes)]
})
  .catch((err) => console.error(err));
