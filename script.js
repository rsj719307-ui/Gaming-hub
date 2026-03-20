let teams = [];

function openForm() {
  document.getElementById("formBox").style.display = "block";
}

function closeForm() {
  document.getElementById("formBox").style.display = "none";
}

function registerTeam() {
  let teamName = document.getElementById("teamName").value;
  let players = document.getElementById("players").value;

  if (!teamName || !players) {
    alert("Fill all fields!");
    return;
  }

  teams.push(teamName);

  updateList();
  closeForm();
}

function updateList() {
  let list = document.getElementById("teamList");
  list.innerHTML = "";

  teams.forEach((team, index) => {
    let li = document.createElement("li");
    li.textContent = (index + 1) + ". TEAM " + team;
    list.appendChild(li);
  });
}