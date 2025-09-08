const addbtn = document.getElementById("addbtn");
const tasks = document.querySelector(".tasks");
const todo = document.querySelector("#inputtask");

function createtask() {
  const data = todo.value;
  if (data.trim() === "") {
    alert("Please enter a task!");
    return;
  }
  const task = document.createElement("div");
  const donebutton = document.createElement("button");
  const delbutton = document.createElement("button");
  const taskdata = document.createElement("p");
  const btns = document.createElement("div");

  task.classList.add("task");
  donebutton.classList.add("done");
  delbutton.classList.add("del");
  btns.classList.add("btns");
  taskdata.innerText = data;
  delbutton.innerText = "x";
  donebutton.innerText = "";

  delbutton.addEventListener("click", () => {
     task.remove();
  });

  donebutton.addEventListener("click", () => {

    if(donebutton.style.backgroundColor !== "black"){
      donebutton.style.backgroundColor = "black";
      taskdata.style.textDecoration = "line-through";
     }else{
        donebutton.style.backgroundColor = "white";
      taskdata.style.textDecoration = "none";
     }

  });


  btns.appendChild(donebutton);
  btns.appendChild(taskdata);
  task.appendChild(btns);
  task.appendChild(delbutton);
  tasks.appendChild(task);

  todo.value = "";
}

addbtn.addEventListener("click", () => {
  createtask();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && todo.value !== "") {
    createtask();
  }
});
