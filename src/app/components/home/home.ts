import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { MyPerformance } from "../my-performance/my-performance";

@Component({
  selector: 'app-home',
  imports: [CardModule, ButtonModule, MyPerformance],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

}
