let taskdata = {};

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");

const columns = [todo, progress, done];

let dragele = null;


function enabledrag(task) {
    task.draggable = true;

    task.addEventListener("dragstart", function () {
        dragele = task;
    });
}

function updatecount() {
    columns.forEach(function (col) {
        const count = col.querySelector(".right");
        const tasks = col.querySelectorAll(".task");

        count.innerText = `Count ${tasks.length}`;
    });
}

function savetasks() {

    taskdata = {};

    columns.forEach(function (col) {

        taskdata[col.parentelement.id] = [];

        const tasks = col.querySelectorAll(".task");

        tasks.forEach(function (task) {

            taskdata[col.parentelement.id].push({
                title: task.querySelector("h2").innerText,
                desc: task.querySelector("p").innerText
            });

        });

    });

    localstorage.setItem("tasks", JSON.stringify(taskdata));
}

function createtask(titleText, descText) {

    const task = document.createElement("div");
    task.classList.add("task");
    task.setAttribute("draggable", "true");

    enabledrag(task);

    const title = document.createElement("h2");
    title.textContent = titleText;

    const desc = document.createElement("p");
    desc.textContent = descText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {

        task.remove();
        savetasks();
        updatecount();

    });

    task.appendChild(title);
    task.appendChild(desc);
    task.appendChild(deleteBtn);

    return task;
}


if (localstorage.getItem("tasks")) {

    const data = JSON.parse(localstorage.getItem("tasks"));

    for (const col in data) {

        const column = document.querySelector(`#${col}`);

        data[col].forEach(function (task) {

            const taskElement = createtask(task.title, task.desc);

            column.appendChild(taskElement);

        });

    }

}

updatecount();


function drop(column) {

    column.addEventListener("dragenter", function (evt) {
        evt.preventDefault();
        column.classList.add("hover-over");
    });

    column.addEventListener("dragleave", function () {
        column.classList.remove("hover-over");
    });

    column.addEventListener("dragover", function (evt) {
        evt.preventDefault();
    });

    column.addEventListener("drop", function (evt) {

        evt.preventDefault();

        if (!dragele) return;

        column.appendChild(dragele);

        column.classList.remove("hover-over");

        savetasks();
        updatecount();

    });

}

drop(todo);
drop(progress);
drop(done);


const toggletaskbtn = document.querySelector("#toggletaskbtn");
const modal = document.querySelector(".modal");
const modalbg = document.querySelector(".bg");
const addtaskbtn = document.querySelector("#addtaskbtn");

toggletaskbtn.addEventListener("click", function () {
    modal.classList.add("action");
});

modalbg.addEventListener("click", function () {
    modal.classList.remove("action");
});


addtaskbtn.addEventListener("click", function () {

    const titleinput = document.querySelector("#titleinput");
    const descinput = document.querySelector("#descinput");

    const title = titleinput.value.trim();
    const desc = descinput.value.trim();

    if (title === "") {
        alert("Enter task title");
        return;
    }

    if (desc === "") {
        alert("Enter task description");
        return;
    }

    const task = createtask(title, desc);

    todo.appendChild(task);

    savetasks();
    updatecount();

    titleinput.value = "";
    descinput.value = "";

    modal.classList.remove("action");

});