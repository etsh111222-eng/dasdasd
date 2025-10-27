let teams = JSON.parse(localStorage.getItem("teams")) || [
  { name: "فريق A", points: 10 },
  { name: "فريق B", points: 8 },
  { name: "فريق C", points: 6 }
];

let players = JSON.parse(localStorage.getItem("players")) || [
  { name: "محمد", goals: 3 },
  { name: "أحمد", goals: 2 }
];

let matches = JSON.parse(localStorage.getItem("matches")) || [
  { teamA: "فريق A", teamB: "فريق B", score: "2-1" }
];

function renderTeams() {
  const teamList = document.getElementById("teamList");
  teamList.innerHTML = "";
  teams.forEach((team, index) => {
    const li = document.createElement("li");
    const input = document.createElement("input");
    input.type = "number";
    input.value = team.points;
    input.onchange = () => teams[index].points = parseInt(input.value);
    li.textContent = `${team.name}: `;
    li.appendChild(input);
    li.append(" نقطة");
    teamList.appendChild(li);
  });
}

function renderPlayers() {
  const playerList = document.getElementById("playerList");
  playerList.innerHTML = "";
  players.forEach((player, index) => {
    const li = document.createElement("li");
    const input = document.createElement("input");
    input.type = "number";
    input.value = player.goals;
    input.onchange = () => players[index].goals = parseInt(input.value);
    li.textContent = `${player.name}: `;
    li.appendChild(input);
    li.append(" هدف");
    playerList.appendChild(li);
  });
}

function renderMatches() {
  const matchList = document.getElementById("matchList");
  matchList.innerHTML = "";
  matches.forEach(match => {
    const li = document.createElement("li");
    li.textContent = `${match.teamA} ضد ${match.teamB} – النتيجة: ${match.score}`;
    matchList.appendChild(li);
  });
}

function addTeam() {
  const name = document.getElementById("newTeamName").value.trim();
  const points = parseInt(document.getElementById("newTeamPoints").value);
  if (name && !isNaN(points)) {
    teams.push({ name, points });
    renderTeams();
    document.getElementById("newTeamName").value = "";
    document.getElementById("newTeamPoints").value = "";
  }
}

function addPlayer() {
  const name = document.getElementById("newPlayerName").value.trim();
  const goals = parseInt(document.getElementById("newPlayerGoals").value);
  if (name && !isNaN(goals)) {
    players.push({ name, goals });
    renderPlayers();
    document.getElementById("newPlayerName").value = "";
    document.getElementById("newPlayerGoals").value = "";
  }
}

function saveData() {
  localStorage.setItem("teams", JSON.stringify(teams));
  localStorage.setItem("players", JSON.stringify(players));
  localStorage.setItem("matches", JSON.stringify(matches));
  alert("✅ تم حفظ التعديلات!");
}

// أول تحميل
renderTeams();
renderPlayers();
renderMatches();