"use strict";

const taskInput = document.querySelector(".task_input");
const taskAdd = document.querySelector(".add_task");
const tasks = document.querySelector(".tasks");
const task = document.querySelectorAll(".task");
const taskDell = document.querySelectorAll(".del");
const checkTask = document.querySelector(".check_task")
let taskValue;
let completedTask = false;


    class Tasks{
    constructor(task, selector){
        this.task = task;
        this.selector = document.querySelector(selector);
    }
    

    render(){
        const {task, selector} = this;
        const element = document.createElement("div");
        element.innerHTML = `
            <div class="task">
                <p>${task}</p> 
                    <div class="task_buttons">
                        <input type="checkbox">
                        <img class="del" src="images/Trash.svg" alt="">
                    </div>
            </div>
        `
        selector.prepend(element);
    };
    
};
    
    taskInput.addEventListener("input", (e) =>{
        e.preventDefault();
        taskValue = e.target.value;
    });
    console.log(taskValue)
    taskAdd.addEventListener("click", (e) =>{
        if(taskValue){
            const a = new Tasks(taskValue, ".tasks");
            a.render();
        }
    
        checkTask.addEventListener("click" ,() =>{
            completedTask = true
        })
    
        const taskInfo = {
        "title": taskValue,
        "isCompleted": completedTask
    }
    
    const data = JSON.stringify(taskInfo)
    console.log(data)
    console.log(JSON.stringify(taskInfo))
    axios.post("http://localhost:7777/task", data)
        .then(response => console.log(response))
        
    });









