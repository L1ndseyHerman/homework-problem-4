import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-game-control',
  templateUrl: './game-control.component.html',
  styleUrl: './game-control.component.css',
})
export class GameControlComponent {
  count = 0;
  ref: ReturnType<typeof setInterval>;
  countArray = [0];
  @Output() gameCountNumbers = new EventEmitter<number[]>();

  onStartGame() {
    // Start the interval (runs every 1 second)
    this.ref = setInterval(() => {
      this.count++;
      console.log(`Tick: ${this.count}`);
      this.countArray.push(this.count);
      this.gameCountNumbers.emit(this.countArray);
    }, 1000);
  }

  onStopGame() {
    clearInterval(this.ref);
    console.log('Timer stopped!');
  }
}
