import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GameComponent } from './components/game/game.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [GameComponent, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Interactive Mini-Game';
}
