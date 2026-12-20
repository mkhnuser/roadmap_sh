interface Task {
  createdAt: Date
  content: string
  isCrossedOut: boolean
}
type TaskArray = Task[]

function createTaskListItem(task: Task): HTMLLIElement {
  const taskListItem = document.createElement("li")
  taskListItem.classList.add("task-list-item")

  const taskCheckbox = document.createElement("input")
  taskCheckbox.setAttribute("type", "checkbox")
  taskCheckbox.id = "task-checkbox"
  taskCheckbox.classList.add("task-checkbox")
  taskCheckbox.setAttribute("name", "task-checkbox")

  const taskTextSpan = document.createElement("span")
  taskTextSpan.innerText = task.content

  const taskDeleteButton = document.createElement("button")
  taskDeleteButton.setAttribute("type", "submit")
  taskDeleteButton.classList.add("task-delete-button")

  const deleteIconSpan = document.createElement("span")
  deleteIconSpan.innerText = "delete"
  taskDeleteButton.classList.add("material-symbols-outlined")
  taskDeleteButton.classList.add("delete-icon")

  taskListItem.appendChild(taskCheckbox)
  taskListItem.appendChild(taskTextSpan)
  taskListItem.appendChild(taskDeleteButton)
  taskDeleteButton.appendChild(deleteIconSpan)

  return taskListItem
}

function updateTasks(taskArray: TaskArray, taskContent: string): void {
  taskArray.push({
    createdAt: new Date(),
    content: taskContent,
    isCrossedOut: false,
  })
}

function renderTasks(taskArray: TaskArray, taskDisplayList: HTMLOListElement): void {
  // Delete all children.
  taskDisplayList.replaceChildren()

  // Populate a task display list.
  for (const task of taskArray) {
    taskDisplayList.appendChild(createTaskListItem(task))
  }
}

function clearForm(taskInputInput: HTMLInputElement): void {
  taskInputInput.value = "";
}

function handleFormSubmitEvent(
  e: SubmitEvent,
  taskArray: TaskArray,
  taskDisplayList: HTMLOListElement,
  taskInputInput: HTMLInputElement,
): void {
  e.preventDefault()

  const taskInputForm = e.currentTarget
  if (!(taskInputForm instanceof HTMLFormElement)) {
    throw new Error("Expected an HTML form element!")
  }

  const formData = new FormData(taskInputForm)

  let taskContent = formData.get("task-input")
  if (!(typeof taskContent === "string")) {
    throw new Error("Expected to have a valid task content!")
  }
  taskContent = taskContent.trim()
  if (!taskContent) {
    return
  }

  updateTasks(taskArray, taskContent)
  renderTasks(taskArray, taskDisplayList)
  clearForm(taskInputInput)
}

async function main(): Promise<void> {
  console.debug("Application is about to begin its work.")

  const taskInputForm = document.querySelector<HTMLFormElement>(".task-input-form")
  if (!(taskInputForm instanceof HTMLFormElement)) {
    throw new Error("Expected an HTML form element!")
  }

  const taskArray: TaskArray = []
  const taskDisplayList = document.querySelector<HTMLOListElement>(".task-display-list")
  if (!(taskDisplayList instanceof HTMLOListElement)) {
    throw new Error("Expected an HTML form element!")
  }
  const taskInputInput = document.querySelector<HTMLInputElement>(".task-input")
  if (!(taskInputInput instanceof HTMLInputElement)) {
    throw new Error("Expected an HTML input element!")
  }

  taskInputForm.addEventListener(
    "submit",
    (e: SubmitEvent): void => {
      handleFormSubmitEvent(
        e,
        taskArray,
        taskDisplayList,
        taskInputInput,
      );
    },
  )
}

(async (): Promise<void> => {
  await main()
})()
