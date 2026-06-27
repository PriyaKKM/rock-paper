import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('rock-paper');
  computer:string=''
  result:string=''
  num=0
  user_score=0
  computer_score=0
  Myfun(user:any){

this.num=Math.random()
this.num=this.num*100
if(this.num>=0 && this.num<=33){
  this.computer='paper'
}
else if(this.num>=34 && this.num<=66){
  this.computer='rock'
}
else{
  this.computer='scissor'
}
if(user==this.computer){
  this.result="Game has been drawn"
}
else if(user=='rock' && this.computer=='papar'){
  this.result="Computer has won"
  this.computer_score=this.computer_score+1
}
else if(user=='rock' && this.computer=='scissor'){
this.result='You have won'
this.user_score=this.user_score+1
}
else if(user=='paper' && this.computer=='scissor'){
  this.result='Computer has won'
    this.computer_score=this.computer_score+1

  } 
  else if(user=='paper' && this.computer=='rock'){
    this.result='You have won'
    this.user_score=this.user_score+1

  }
  else if(user=='scissor' && this.computer=='rock'){
this.result='Computer has won'
  this.computer_score=this.computer_score+1

  }
  else if(user=='scissor' && this.computer=='paper'){
this.result='You have won'
this.user_score=this.user_score+1

  }

  }
  
  ResetGame(){
    window.location.reload()
  }
}
