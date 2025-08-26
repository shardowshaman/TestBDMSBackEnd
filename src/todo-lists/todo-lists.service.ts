import { Injectable } from '@nestjs/common';
import { ToDoModel } from '../share/model/toDoModel';

@Injectable()
export class TodoListsService {

 //==============ตั้งใจตั้งโจทย์กับคำตอบแบบนี้ เพราะไม่ต้องคิดเยอะ แถมง่ายต่อการตรวจด้วย============
 private todoLists: ToDoModel[] = [
    { Question: "Question 1", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 2", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 3", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 4", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 5", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 6", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 7", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 8", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 9", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 10", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 11", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 12", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 13", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 14", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 15", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 16", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 17", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 18", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 19", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
    { Question: "Question 20", Answer: ['A Answer' , 'B Answer', 'C Answer', 'D Answer'] },
  ];
  //==============ตั้งใจตั้งโจทย์กับคำตอบแบบนี้ เพราะไม่ต้องคิดเยอะ แถมง่ายต่อการตรวจด้วย============

  getRandomQuestion(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  findAll() {
    //=================ชุดนี้ ตั้งใจตั้งตัวแปรเอาไว้ โดยที่สร้างทีเดียว แล้วใช้วนไปเรื่อยๆ====================
    let existingRandoNumberQuestion : number[] = [];
    let currentRandomNumberQuestion  = -1;

    let existingRandoNumberAnswer : number[] = [];
    let currentRandomNumberAnswer = -1;

    let todoList: ToDoModel;
    let results: ToDoModel[] = [];
    //=================ชุดนี้ ตั้งใจตั้งตัวแปรเอาไว้ โดยที่สร้างทีเดียว แล้วใช้วนไปเรื่อยๆ====================

    //=================วนลูปเพื่อ ดึงโจทย์ออกมาจนกว่าจะครบ 20 ข้อ=============================
    while(results.length < 20)
    {
      //=========================สุ่มเลข 0 - 19 จนกว่าจะไม่เจอซ้ำกับชุดที่เคยสุ่มไปก่อนหน้า เพื่อไปดึงโจทย์ออกมา====================
      while(existingRandoNumberQuestion.includes(currentRandomNumberQuestion) || currentRandomNumberQuestion == -1)
      {
        currentRandomNumberQuestion = this.getRandomQuestion(0, 19); 
      }
      console.log('Question'+ currentRandomNumberQuestion);

      existingRandoNumberQuestion.push(currentRandomNumberQuestion);
      //=========================สุ่มเลข 0 - 19 จนกว่าจะไม่เจอซ้ำกับชุดที่เคยสุ่มไปก่อนหน้า เพื่อไปดึงโจทย์ออกมา====================

      todoList = {
        Question: this.todoLists[currentRandomNumberQuestion].Question,
        Answer: []
      };

      results.push(todoList);
      
      existingRandoNumberAnswer = [];
      currentRandomNumberAnswer = -1
      
      //=================วนลูปเพื่อ ดึงคำตอบที่สุ่มออกมา จนกว่าจะครบ 4 คำตอบ=============================
      while(todoList.Answer.length < 4)
      {
        //=========================สุ่มเลข 0 - 3 จนกว่าจะไม่เจอซ้ำกับชุดที่เคยสุ่มไปก่อนหน้า เพื่อสุ่มคำตอบภายในโจทย์====================
        while(existingRandoNumberAnswer.includes(currentRandomNumberAnswer) || currentRandomNumberAnswer == -1)
        {
          currentRandomNumberAnswer = this.getRandomQuestion(0, 3); 
        }
        //=========================สุ่มเลข 0 - 3 จนกว่าจะไม่เจอซ้ำกับชุดที่เคยสุ่มไปก่อนหน้า เพื่อสุ่มคำตอบภายในโจทย์====================
        existingRandoNumberAnswer.push(currentRandomNumberAnswer);
        console.log('Answer:'+currentRandomNumberAnswer);
        todoList.Answer.push(this.todoLists[currentRandomNumberQuestion].Answer[currentRandomNumberAnswer]);
      }
      //=================วนลูปเพื่อ ดึงคำตอบที่สุ่มออกมา จนกว่าจะครบ 4 คำตอบ=============================
    }
    //=================วนลูปเพื่อ ดึงโจทย์ออกมาจนกว่าจะครบ 20 ข้อ=============================

    return results;
  }
}
