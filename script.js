let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");


// Add button click
addBtn.addEventListener("click", addTask);


// Enter key add
input.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        addTask();
    }

});



function addTask(){

    let taskName = input.value;


    if(taskName === ""){
        alert("Enter a task");
        return;
    }


    let li = document.createElement("li");


    let span = document.createElement("span");
    span.innerText = taskName;



    let completeBtn = document.createElement("button");

    completeBtn.innerText = "✓";

    completeBtn.className = "complete";


    completeBtn.onclick = function(){

        span.classList.toggle("completed");

    };



    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.className = "delete";


    deleteBtn.onclick = function(){

        li.remove();

    };



    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);


    taskList.appendChild(li);


    input.value = "";

}