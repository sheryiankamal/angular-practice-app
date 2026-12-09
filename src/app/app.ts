import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})

export class App {
  count = signal(0);
  
  increment() {
    this.count.update(c => c + 1);
  }

  reset(){
    this.count.set(0);
  }

  Add(a: number, b: number){
    return a+b;
  }
}
