const submit=document.getElementById("addTaskBtn");
const deleteall=document.getElementById("deleteTaskBtn");
const taskListElement=document.getElementById("taskList");

let taskList=[];

function rendtaskList(){
  taskListElement.innerHTML="";
  taskList.forEach((task,index) => {
    const listItem=document.createElement("li");
    listItem.innerHTML=`${task.task}-${task.status}  <button class="deleteTaskBtn" onclick="deleteTask(${index})">Del </button>`;
    taskListElement.appendChild(listItem);

  }); 


};


submit.addEventListener('click' ,()=>{
 const taskInput=document.getElementById("taskInput");
 const taskStatus=document.getElementById("taskStatus");



 console.log(taskInput.value);
 console.log(taskStatus.value);

  taskList.unshift({task:taskInput.value,status:taskStatus.value});
  rendtaskList();
  taskInput.value="";
 
});
 deleteall.addEventListener('click',()=>{
   taskList=[];
   rendtaskList();

 });

 window.deleteTask=(index)=>{
   taskList.splice(index,1)
   rendtaskList();

 };





























