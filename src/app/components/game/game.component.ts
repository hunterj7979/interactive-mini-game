import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ModalComponent } from '../modal/modal.component';
import { FormsModule } from '@angular/forms';

type CellState = 'blue' | 'yellow' | 'green' | 'red';

@Component({
  selector: 'app-game',
  imports: [ModalComponent, CommonModule, FormsModule],
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.scss']
})
export class GameComponent {
  grid: CellState[] = Array(100).fill('blue');
  activeIndex: number | null = null;
  timer: any;

  timeLimit = 1000;
  playerScore = 0;
  computerScore = 0;
  gameOver = false;
  winner = '';

  startGame(isContinue = false) {
    if (!isContinue) {
      this.resetGame();
    }
    if (this.gameOver) return;
    this.highlightRandomCell();
  }

  highlightRandomCell() {
    const available = this.grid
      .map((v, i) => v === 'blue' ? i : null)
      .filter(v => v !== null) as number[];

    if (!available.length) return;

    this.activeIndex = available[Math.floor(Math.random() * available.length)];
    this.grid[this.activeIndex] = 'yellow';

    this.timer = setTimeout(() => {
      if (this.grid[this.activeIndex!] === 'yellow') {
        this.grid[this.activeIndex!] = 'red';
        this.computerScore++;
        this.checkWinner();
        this.startGame(true);
      }
    }, this.timeLimit);
  }

  onCellClick(index: number) {
    if (index !== this.activeIndex || this.gameOver) return;

    clearTimeout(this.timer);
    this.grid[index] = 'green';
    this.playerScore++;
    this.checkWinner();
    this.startGame(true);
  }

  checkWinner() {
    if (this.playerScore === 10) {
      this.endGame('Player');
    }
    if (this.computerScore === 10) {
      this.endGame('Computer');
    }
  }

  endGame(winner: string) {
    this.gameOver = true;
    this.winner = winner;
    clearTimeout(this.timer);
  }

  resetGame() {
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.grid.fill('blue');
    this.activeIndex = null;
    this.playerScore = 0;
    this.computerScore = 0;
    this.gameOver = false;
    this.winner = '';
  }
}
