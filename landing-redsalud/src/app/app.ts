import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Beneficios } from './components/beneficios/beneficios';
import { Planes } from './components/planes/planes';
import { ComoUsar } from './components/como-usar/como-usar';
import { Faq } from './components/faq/faq';
import { Footer } from './components/footer/footer';
import { Contact } from "./components/contact/contact";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Hero, Beneficios, Planes, ComoUsar, Faq, Footer, CommonModule, Contact],
  template: `<app-header />
            <app-hero />
            <app-beneficios />
            <app-planes />
            <app-como-usar />
            <app-faq /> 
            <app-contact />
            <app-footer />`,
})
export class AppComponent {}