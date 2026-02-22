import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { LoaderService } from './services/loader-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProgressSpinnerModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {

  protected readonly title = signal('my-app');

  constructor(public loaderService: LoaderService) {};
  
}
