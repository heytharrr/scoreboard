let theScores = document.getElementById("total-score");
let theScoresAway = document.getElementById("total-score-away");

let homeCount = 0;
let awayCount = 0;

// Update functions
function updateScore() {
    theScores.textContent = homeCount;
}
function updateScoreAway() {
    theScoresAway.textContent = awayCount;
}

// Home team functions
function addOneHome() {
    homeCount += 1;
    updateScore();
}
function addTwoHome() {
    homeCount += 2;
    updateScore();
}
function addThreeHome() {
    homeCount += 3;
    updateScore();
}

// Away team functions
function addOneAway() {
    awayCount += 1;
    updateScoreAway();
}
function addTwoAway() {
    awayCount += 2;
    updateScoreAway();
}
function addThreeAway() {
    awayCount += 3;
    updateScoreAway();
}

function resetGame() {
    document.getElementById("total-score").textContent = 0;
    document.getElementById("total-score-away").textContent = 0;
}