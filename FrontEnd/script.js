async function askQuestion() {

    const question = document.getElementById("question").value.trim();
    const answer = document.getElementById("answer");
    const button = document.getElementById("askButton");

    if (!question) {
        answer.innerHTML = `
            <div class="empty-answer">
                <h3>Please enter a question.</h3>
            </div>
        `;
        return;
    }

    answer.innerHTML = `
        <div class="empty-answer loading">
            <div class="book">✨</div>
            <h3>Thinking...</h3>
            <p>Please wait.</p>
        </div>
    `;

    button.disabled = true;
    button.innerText = "Thinking...";

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/ask",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    question: question
                })
            }
        );

        const data = await response.json();

        answer.innerHTML = `
            <p>${data.answer}</p>
        `;

    } catch (error) {

        answer.innerHTML = `
            <div class="empty-answer">
                <h3>❌ Unable to connect</h3>
                <p>Make sure the backend is running.</p>
            </div>
        `;

        console.error(error);

    } finally {

        button.disabled = false;
        button.innerText = "➤ Ask";
    }
}