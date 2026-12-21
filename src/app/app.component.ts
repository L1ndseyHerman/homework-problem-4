import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  gameCountArray: number[];

  onGameCountStart(gameCountArray: number[]) {
    console.log('Game Count: ' + gameCountArray[gameCountArray.length - 1]);
    this.gameCountArray = gameCountArray;
  }
}
