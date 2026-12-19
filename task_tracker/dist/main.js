"use strict";
function handleSubmitTaskEvent(e) {
    e.preventDefault();
    console.log("The form has been submitted!");
}
async function main() {
    console.debug("Application is about to begin its work.");
    const taskInputForm = document.querySelector(".task-input-form");
    if (!(taskInputForm instanceof HTMLFormElement)) {
        throw new Error("Expected an HTML form element!");
    }
    taskInputForm.addEventListener("submit", handleSubmitTaskEvent);
}
(async () => {
    await main();
})();
//# sourceMappingURL=main.js.map