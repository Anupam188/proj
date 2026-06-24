let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

let count = document.getElementById("count");
let empty = document.getElementById("empty");
let clearBtn = document.getElementById("clearBtn");


document.getElementById("date").innerHTML =
new Date().toDateString();


addBtn.addEventListener("click", addTask);


input.addEventListener(
"keypress",
function(event){

if(event.key==="Enter"){
addTask();
}

}
);



function addTask(){


if(input.value===""){

alert("Please enter a task");

return;

}



let li=document.createElement("li");


let span=document.createElement("span");

span.innerHTML=input.value;



let complete=document.createElement("button");

complete.innerHTML="✓";

complete.className="complete";


complete.onclick=function(){

span.classList.toggle("completed");

};



let del=document.createElement("button");

del.innerHTML="Delete";

del.className="delete";


del.onclick=function(){

li.remove();

updateCount();

};



li.appendChild(span);

li.appendChild(complete);

li.appendChild(del);


taskList.appendChild(li);


input.value="";


updateCount();


}



function updateCount(){


let total=document.querySelectorAll("li").length;


count.innerHTML =
"Total Tasks : " + total;


if(total===0){

empty.style.display="block";

}
else{

empty.style.display="none";

}


}



clearBtn.onclick=function(){

taskList.innerHTML="";

updateCount();

};