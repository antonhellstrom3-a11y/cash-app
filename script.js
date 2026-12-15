const tasks = [
    {
        title: "Enkäter",
        description: "Svara på undersökningar och dela dina åsikter.",
        reward: 20
    },
    {
        title: "Testa appar",
        description: "Testa nya appar och ge feedback.",
        reward: 50
    },
    {
        title: "Spela spel",
        description: "Spela spel och klara olika utmaningar.",
        reward: 35
    }
];



const taskContainer = document.querySelector(".task-container");
const pointsDisplay = document.querySelector("#points");
const earnBtn = document.querySelector("#earnPoints");



function createTaskCard(task) {
    const card = document.createElement("div");
    card.classList.add("task-card");
    const title = document.createElement("h4");
    title.textContent = task.title;
    card.appendChild(title);
    const descriptions = document.createElement("p");
    descriptions.textContent = task.description;
    card.appendChild(descriptions);
    const span = document.createElement("span");
    span.textContent = `${task.reward} kr`;
    card.appendChild(span);
    return card;

}

tasks.forEach(task => {
    taskContainer.appendChild(createTaskCard(task));
})





