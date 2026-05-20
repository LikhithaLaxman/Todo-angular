import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface ITaskList{
  id:number,
  task:string
}

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})

export class Todo implements OnInit {

  newTask:any = ""

  taskList:ITaskList[] = []

  editId:number | null = null


  // Load Data From Local Storage

  ngOnInit(): void {

    let data = localStorage.getItem('taskList')

    if(data != null){
      this.taskList = JSON.parse(data)
    }

  }


  // Add & Update Task

  onAdd(){

    if(this.newTask !== ""){

      // Update Existing Task

      if(this.editId != null){

        this.taskList = this.taskList.map(res =>

          res.id == this.editId
          ? {...res , task:this.newTask}
          : res

        )

        this.editId = null

      }

      // Add New Task

      else{

        this.taskList.push({

          id: this.taskList.length > 0
          ? Math.max(...this.taskList.map(res => res.id)) + 1
          : 1,

          task:this.newTask

        })

      }

      // Store In Local Storage

      localStorage.setItem(
        'taskList',
        JSON.stringify(this.taskList)
      )

      this.newTask = ""

    }

  }


  // Delete Task

  onDelete(id:number){

    this.taskList = this.taskList.filter(
      res => res.id != id
    )

    localStorage.setItem(
      'taskList',
      JSON.stringify(this.taskList)
    )

  }


  // Edit Task

  onUpdate(id:number){

    let record = this.taskList.find(
      res => res.id == id
    )

    if(record){

      this.newTask = record.task

      this.editId = id

    }

  }

}