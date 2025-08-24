import { bootstrapApplication } from "@angular/platform-browser";
import { singleSpaAngular } from "single-spa-angular";
import { HeaderComponent } from './app/components/header/header';
import { NgZone } from "@angular/core";


const lifecycles = singleSpaAngular({
  bootstrapFunction: () => bootstrapApplication(HeaderComponent), //Componente a importar
  template: '<app-header></app-header>', //selector de cada componente
  NgZone: NgZone,
});


export const { bootstrap, mount, unmount } = lifecycles;
