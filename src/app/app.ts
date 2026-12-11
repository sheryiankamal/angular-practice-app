import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import { Profile } from './profile/profile.component';

@Component({
  imports: [Login, Profile, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})

export class App {
  count = signal(0);
  d: string | number = 10;
  o1: any = "kamal";

  increment() {
    this.count.update(c => c + 1);
  }

  reset(){
    this.count.set(0);
    this.o1 = 1;
    this.o1 = "k";
  }

  Add(a: number, b: number){
    return a+b;
  }
}
