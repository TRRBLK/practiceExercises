export function printToHTML(title, content) {
    const resultsDiv = document.getElementById("results");

    const box = document.createElement("div");
    box.classList.add("exercise-box");

    box.innerHTML = `
        <button class="exercise-btn">${title}</button>
        <div class="exercise-content">
            <pre>${content}</pre>
        </div>
    `;

    resultsDiv.appendChild(box);
}