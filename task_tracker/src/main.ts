function handleSubmitTaskEvent(e: SubmitEvent): void {
  e.preventDefault()
  console.log("The form has been submitted!")
}

async function main(): Promise<void> {
  console.debug("Application is about to begin its work.")
  const taskInputForm = document.querySelector<HTMLFormElement>(".task-input-form")
  if (!(taskInputForm instanceof HTMLFormElement)) {
    throw new Error("Expected an HTML form element!")
  }
  taskInputForm.addEventListener("submit", handleSubmitTaskEvent)
}

(async (): Promise<void> => {
  await main()
})()
