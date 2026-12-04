let missions = [
    { title: "Squat Start", exercises: "Squats: 2 x 10\nLunges: 2 x 8", xp: 30 },
    { title: "Wide Stance", exercises: "Wide Squats: 2 x 10\nCalf Raises: 2 x 12", xp: 30 },
    { title: "Narrow Focus", exercises: "Narrow Squats: 2 x 10\nGlute Bridges: 2 x 12", xp: 30 },
    { title: "Wall Power", exercises: "Squats: 2 x 12\nWall Sit: 2 x 20 seconds", xp: 30 },
    { title: "Lunge Day", exercises: "Wide Squats: 2 x 12\nLunges: 2 x 10", xp: 30 },
    { title: "Strong Finish", exercises: "Narrow Squats: 2 x 12\nCalf Raises: 2 x 15", xp: 30 },
    { title: "Rest Day", exercises: "Gentle walk and stretch", xp: 10 }
];

let day = Number(localStorage.getItem("squatDay"));
let xp = Number(localStorage.getItem("squatXP"));

const dayElement = document.getElementById("day-el");
const missionElement = document.getElementById("mission-el");
const messageElement = document.getElementById("message-el");
const progressElement = document.getElementById("progress-el");
const progressText = document.getElementById("progress-text");
const xpElement = document.getElementById("xp-el");
const levelElement = document.getElementById("level-el");

function showGame() {
    if (day < missions.length) {
        let mission = missions[day];
        dayElement.innerText = "Day " + (day + 1);
        missionElement.innerText = mission.title + "\n" + mission.exercises;
    } else {
        dayElement.innerText = "Challenge Complete!";
        missionElement.innerText = "You finished!";
    }

    xpElement.innerText = xp;
    levelElement.innerText = Math.floor(xp / 100) + 1;
    progressElement.style.width = (day / missions.length) * 100 + "%";
    progressText.innerText = day + " / " + missions.length + " Days Completed";
    localStorage.setItem("squatDay", day);
    localStorage.setItem("squatXP", xp);
}

function completeMission() {
    if (day === missions.length) return;
    let reward = missions[day].xp; // get XP before moving to the next day
    xp = xp + reward;
    day = day + 1;

    messageElement.innerText = "Workout Complete! +" + reward + " XP";
    showGame();
}

function reset() {
    day = 0;
    xp = 0;
    messageElement.innerText = "";
    showGame();
}

showGame();