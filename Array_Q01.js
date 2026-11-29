// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let students = ["Jasniya", "Sohit", "Praju", "Pallavi", "Karuna"];

for (let i = 0; i < students.length; i++) {
    show(students[i]);
}
