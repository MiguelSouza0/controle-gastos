import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

// 2
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
})
export class App {}
