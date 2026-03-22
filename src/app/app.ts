import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TemplateFormComponent } from './components/template-form/template-form.component';
import { ReactiveFormComponent } from './components/reactive-form/reactive-form.component';
import { StudentSystemComponent } from './components/student-system/student-system.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    TemplateFormComponent,
    ReactiveFormComponent,
    StudentSystemComponent
  ],
  template: `
    <div class="page">
      <div class="container">
        <header class="hero">
          <div>
            <h1 class="hero__title">Forms Demo System</h1>
          </div>

          <div class="pill-row" aria-label="Topics">
            <span class="pill">Angular Forms</span>
            <span class="pill">Validation</span>
            <span class="pill">UI Layout</span>
          </div>
        </header>

        <main class="grid">
          <app-template-form></app-template-form>
          <app-reactive-form></app-reactive-form>
          <app-student-system></app-student-system>
        </main>
      </div>
    </div>
  `
})
export class AppComponent {}
