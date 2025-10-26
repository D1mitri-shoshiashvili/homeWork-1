import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class App {
  protected readonly title = signal('my-project');
  
  message: string;
  counter: number;
  intervalId: any;


  constructor(){
    this.message='String interpolation is useful'
    this.counter=0;

    this.intervalId=setInterval(()=>{
      this.counter++;
    },1000);

    setTimeout(()=>{
      clearInterval(this.intervalId);
    },20000);
  }
}
