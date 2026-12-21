"use strict";
function deleteTask(e, task, taskArray) {
    const taskIdToDelete = task.taskId;
    for (let i = 0; i < taskArray.length; i++) {
        const t = taskArray[i];
        if (t.taskId === taskIdToDelete) {
            taskArray.splice(i, 1);
            return;
        }
    }
    throw new Error("Expected to actually delete a task!");
}
function crossOutTask(e, task) {
    if (!(e.currentTarget instanceof HTMLInputElement)) {
        throw new Error("Expected current target to be an input element!");
    }
    if (e.currentTarget.checked) {
        task.isCrossedOut = true;
    }
    else {
        task.isCrossedOut = false;
    }
}
function createTaskListItem(task, taskArray, taskDisplayList) {
    const taskListItem = document.createElement("li");
    taskListItem.setAttribute("id", task.taskId);
    taskListItem.classList.add("task-list-item");
    const taskCheckbox = document.createElement("input");
    taskCheckbox.setAttribute("type", "checkbox");
    taskCheckbox.id = "task-checkbox";
    taskCheckbox.classList.add("task-checkbox");
    taskCheckbox.setAttribute("name", "task-checkbox");
    if (task.isCrossedOut) {
        taskCheckbox.setAttribute("checked", String(true));
    }
    taskCheckbox.addEventListener("change", (e) => {
        crossOutTask(e, task);
        renderTasks(taskArray, taskDisplayList);
    });
    const taskTextSpan = document.createElement("span");
    taskTextSpan.innerText = task.content;
    if (task.isCrossedOut) {
        taskTextSpan.classList.add("crossed-out-text");
    }
    const taskDeleteButton = document.createElement("button");
    taskDeleteButton.setAttribute("type", "submit");
    taskDeleteButton.classList.add("task-delete-button");
    taskDeleteButton.addEventListener("click", (e) => {
        deleteTask(e, task, taskArray);
        renderTasks(taskArray, taskDisplayList);
    });
    const deleteIconSpan = document.createElement("span");
    deleteIconSpan.innerText = "delete";
    taskDeleteButton.classList.add("material-symbols-outlined");
    taskDeleteButton.classList.add("delete-icon");
    taskListItem.appendChild(taskCheckbox);
    taskListItem.appendChild(taskTextSpan);
    taskListItem.appendChild(taskDeleteButton);
    taskDeleteButton.appendChild(deleteIconSpan);
    return taskListItem;
}
function addTask(taskArray, taskContent) {
    taskArray.push({
        createdAt: new Date(),
        taskId: crypto.randomUUID(),
        content: taskContent,
        isCrossedOut: false,
    });
}
function renderTasks(taskArray, taskDisplayList) {
    // Delete all children.
    taskDisplayList.replaceChildren();
    // Populate a task display list.
    for (const task of taskArray) {
        taskDisplayList.appendChild(createTaskListItem(task, taskArray, taskDisplayList));
    }
}
function clearForm(taskInputInput) {
    taskInputInput.value = "";
}
function handleFormSubmitEvent(e, taskArray, taskDisplayList, taskInputInput) {
    e.preventDefault();
    const taskInputForm = e.currentTarget;
    if (!(taskInputForm instanceof HTMLFormElement)) {
        throw new Error("Expected an HTML form element!");
    }
    const formData = new FormData(taskInputForm);
    let taskContent = formData.get("task-input");
    if (!(typeof taskContent === "string")) {
        throw new Error("Expected to have a valid task content!");
    }
    taskContent = taskContent.trim();
    if (!taskContent) {
        return;
    }
    addTask(taskArray, taskContent);
    renderTasks(taskArray, taskDisplayList);
    clearForm(taskInputInput);
}
async function main() {
    console.debug("Application is about to begin its work.");
    const taskInputForm = document.querySelector(".task-input-form");
    if (!(taskInputForm instanceof HTMLFormElement)) {
        throw new Error("Expected an HTML form element!");
    }
    const taskArray = [];
    const taskDisplayList = document.querySelector(".task-display-list");
    if (!(taskDisplayList instanceof HTMLOListElement)) {
        throw new Error("Expected an HTML form element!");
    }
    const taskInputInput = document.querySelector(".task-input");
    if (!(taskInputInput instanceof HTMLInputElement)) {
        throw new Error("Expected an HTML input element!");
    }
    taskInputForm.addEventListener("submit", (e) => {
        handleFormSubmitEvent(e, taskArray, taskDisplayList, taskInputInput);
    });
}
(async () => {
    await main();
})();
//# sourceMappingURL=main.js.map