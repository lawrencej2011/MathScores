"use strict";

// Calculate average score
function getAverage(scores) {
    let total = 0;

    for (let score of scores) {
        total += score;
    }

    return (total / scores.length).toFixed(1);
}

// Display score information
function displayScores() {
    const input = prompt("Enter test scores separated by commas:");

    if (input === null || input.trim() === "") {
        document.getElementById("output").innerHTML =
            "No scores were entered.";
        return;
    }

    // Convert input string to array of numbers
    const scores = input.split(",").map(score => Number(score.trim()));

    const lowScore = Math.min(...scores);
    const highScore = Math.max(...scores);
    const averageScore = getAverage(scores);

    document.getElementById("output").innerHTML =
        `<strong>Scores:</strong> ${scores.join(", ")}<br>
         <strong>Low Score:</strong> ${lowScore}<br>
         <strong>High Score:</strong> ${highScore}<br>
         <strong>Average Score:</strong> ${averageScore}`;
}

// Event handler
document.getElementById("displayScores").addEventListener("click", displayScores);