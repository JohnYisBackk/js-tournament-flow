"use strict";

/* ========================================== */
/* SELECT ELEMENTS */
/* ========================================== */

// Header
const header = document.querySelector(".header");
const themeBtn = document.querySelector("#themeBtn");
const resetBtn = document.querySelector("#resetBtn");
const newTournamentBtn = document.querySelector("#newTournamentBtn");

// Tournament stats
const tournamentNameValue = document.querySelector("#tournamentNameValue");
const tournamentStatus = document.querySelector("#tournamentStatus");
const tournamentStatusValue = document.querySelector("#tournamentStatusValue");
const teamsCountValue = document.querySelector("#teamsCountValue");
const matchesCountValue = document.querySelector("#matchesCountValue");
const progressBar = document.querySelector("#progressBar");
const progressFill = document.querySelector("#progressFill");

// Teams panel
const addTeamForm = document.querySelector("#addTeamForm");
const teamNameInput = document.querySelector("#teamNameInput");
const teamsPanelCount = document.querySelector("#teamsPanelCount");
const teamsList = document.querySelector("#teamsList");
const shuffleTeamsBtn = document.querySelector("#shuffleTeamsBtn");
const generateBracketBtn = document.querySelector("#generateBracketBtn");

// Tournament bracket
const bracketContainer = document.querySelector("#bracketContainer");
const quarterfinalsContainer = document.querySelector(
  "#quarterfinalsContainer",
);
const semifinalsContainer = document.querySelector("#semifinalsContainer");
const finalContainer = document.querySelector("#finalContainer");
const resetBracketBtn = document.querySelector("#resetBracketBtn");

// Tournament winner
const tournamentWinner = document.querySelector("#tournamentWinner");
const winnerName = document.querySelector("#winnerName");

// Match results
const matchSelect = document.querySelector("#matchSelect");
const matchResultForm = document.querySelector("#matchResultForm");

const resultTeamOneName = document.querySelector("#resultTeamOneName");
const resultTeamTwoName = document.querySelector("#resultTeamTwoName");
const resultTeamAvatars = document.querySelectorAll(".result-team-avatar");

const teamOneScore = document.querySelector("#teamOneScore");
const teamTwoScore = document.querySelector("#teamTwoScore");

const saveResultBtn = document.querySelector("#saveResultBtn");
const resultMessage = document.querySelector("#resultMessage");

// New tournament modal
const tournamentModal = document.querySelector("#tournamentModal");
const closeTournamentModalBtn = document.querySelector(
  "#closeTournamentModalBtn",
);
const cancelTournamentBtn = document.querySelector("#cancelTournamentBtn");
const newTournamentForm = document.querySelector("#newTournamentForm");
const tournamentNameInput = document.querySelector("#tournamentNameInput");

// Toast notification
const toastNotification = document.querySelector("#toastNotification");
const toastIcon = document.querySelector("#toastIcon");
const toastTitle = document.querySelector("#toastTitle");
const toastMessage = document.querySelector("#toastMessage");
const closeToastBtn = document.querySelector("#closeToastBtn");

/* ========================================== */
/* DATA / STATE */
/* ========================================== */

const STORAGE_KEY = "tournamentFlow";

const DEFAULT_TOURNAMENT_NAME = "Winter Cup";

const MAX_TEAMS = 8;
const TOTAL_MATCHES = MAX_TEAMS - 1;

const TEAM_ICONS = [
  "zap",
  "wind",
  "flame",
  "shield",
  "wifi",
  "bird",
  "orbit",
  "swords",
];

const TEAM_COLORS = [
  "#8b5cf6",
  "#22d3ee",
  "#f97316",
  "#38bdf8",
  "#34d399",
  "#f43f5e",
  "#a78bfa",
  "#fbbf24",
];

const MATCH_STRUCTURE = [
  { id: 1, round: "quarterfinals", nextMatchId: 5, nextSlot: "teamOneId" },
  { id: 2, round: "quarterfinals", nextMatchId: 5, nextSlot: "teamTwoId" },
  { id: 3, round: "quarterfinals", nextMatchId: 6, nextSlot: "teamOneId" },
  { id: 4, round: "quarterfinals", nextMatchId: 6, nextSlot: "teamTwoId" },
  { id: 5, round: "semifinals", nextMatchId: 7, nextSlot: "teamOneId" },
  { id: 6, round: "semifinals", nextMatchId: 7, nextSlot: "teamTwoId" },
  { id: 7, round: "final", nextMatchId: null, nextSlot: null },
];

let currentTheme = "dark";

let tournamentName = DEFAULT_TOURNAMENT_NAME;

let teams = [];
let matches = [];

let selectedMatchId = null;

let toastTimeout = null;

/* ========================================== */
/* SAVE / LOAD DATA */
/* ========================================== */

function saveData() {
  const data = {
    currentTheme,
    tournamentName,
    teams,
    matches,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadData() {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    if (!storedData) return;

    const parsedData = JSON.parse(storedData);

    currentTheme = parsedData.currentTheme || "dark";
    tournamentName = parsedData.tournamentName || DEFAULT_TOURNAMENT_NAME;
    teams = parsedData.teams || [];
    matches = parsedData.matches || [];
  } catch (error) {
    console.error("Failed to load data", error);
  }
}

/* ========================================== */
/* THEME */
/* ========================================== */

function updateTheme() {
  currentTheme = currentTheme === "dark" ? "light" : "dark";

  document.body.classList.toggle("light-mode", currentTheme === "light");

  saveData();
}

/* ========================================== */
/* STICKY HEADER */
/* ========================================== */

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 50);
}

/* ========================================== */
/* ADD TEAM */
/* ========================================== */

function addTeam(event) {
  event.preventDefault();

  const name = teamNameInput.value.trim();

  if (!name || teams.length >= MAX_TEAMS) return;

  if (matches.length > 0) return;

  const exists = teams.some(
    (team) => team.name.toLowerCase() === name.toLowerCase(),
  );

  if (exists) return;

  const index = TEAM_ICONS.findIndex(
    (icon) => !teams.some((team) => team.icon === icon),
  );

  const newTeam = {
    id: Date.now(),
    name,
    icon: TEAM_ICONS[index],
    color: TEAM_COLORS[index],
  };

  teams.push(newTeam);

  showToast("Team added", `${name} has been registered.`);

  addTeamForm.reset();

  saveData();

  updateTournament();
}

/* ========================================== */
/* REMOVE TEAM */
/* ========================================== */

function removeTeam(id) {
  if (matches.length > 0) return;

  teams = teams.filter((team) => team.id !== id);

  showToast("Team removed", "The team has been removed.");

  saveData();

  updateTournament();
}

/* ========================================== */
/* CREATE TEAM ITEM */
/* ========================================== */

function createTeamItem(team, index) {
  const item = document.createElement("div");
  item.className = "team-item";
  item.dataset.id = team.id;

  item.innerHTML = `
   <div class="team-avatar" style="color: ${team.color}">
      <i data-lucide="${team.icon}"></i>
    </div>

    <div class="team-info">
      <h3 class="team-name"></h3>
      <span class="team-seed">Seed #${index + 1}</span>
    </div>
    <button
      type="button"
      class="remove-team-btn"
      aria-label="Remove team"
      ${matches.length > 0 ? "disabled" : ""}
    >
      <i data-lucide="trash-2"></i>
    </button>
  `;

  item.querySelector(".team-name").textContent = team.name;

  return item;
}

/* ========================================== */
/* RENDER TEAMS */
/* ========================================== */

function renderTeams(list) {
  teamsList.innerHTML = "";

  list.forEach((team, index) => {
    const item = createTeamItem(team, index);

    teamsList.appendChild(item);
  });

  teamsCountValue.textContent = `${list.length} Teams`;
  teamsPanelCount.textContent = `${list.length} / ${MAX_TEAMS}`;

  lucide.createIcons();
}

/* ========================================== */
/* SHUFFLE TEAMS */
/* ========================================== */

function shuffleTeams() {
  if (teams.length < 2) return;

  if (matches.length > 0) return;

  for (let i = teams.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [teams[i], teams[j]] = [teams[j], teams[i]];
  }

  showToast("Teams shuffled", "Team order has been randomized.");

  saveData();

  updateTournament();
}

/* ========================================== */
/* GENERATE BRACKET */
/* ========================================== */

function generateBracket() {
  if (teams.length !== MAX_TEAMS) {
    showToast(
      "Not enough teams",
      `You need ${MAX_TEAMS} teams to generate the bracket.`,
      "warning",
    );

    return;
  }

  if (matches.length > 0) return;

  matches = MATCH_STRUCTURE.map((match, index) => {
    const isQuarterfinal = match.round === "quarterfinals";

    return {
      ...match,

      teamOneId: isQuarterfinal ? teams[index * 2].id : null,
      teamTwoId: isQuarterfinal ? teams[index * 2 + 1].id : null,

      teamOneScore: null,
      teamTwoScore: null,

      winnerId: null,
    };
  });

  showToast("Bracket generated", "Your tournament is ready.");

  selectedMatchId = null;

  saveData();

  updateTournament();
}

/* ========================================== */
/* CREATE MATCH CARD */
/* ========================================== */

function createMatchCard(match) {
  const card = document.createElement("article");
  card.className = "match-card";
  card.dataset.id = match.id;

  const teamOne = teams.find((team) => team.id === match.teamOneId);
  const teamTwo = teams.find((team) => team.id === match.teamTwoId);

  const isCompleted = match.winnerId !== null;

  const teamOneWinner = isCompleted && match.winnerId === match.teamOneId;
  const teamTwoWinner = isCompleted && match.winnerId === match.teamTwoId;

  card.classList.add(isCompleted ? "completed" : "pending");

  card.classList.toggle("active", selectedMatchId === match.id);

  card.innerHTML = `
  <div class="match-header">
      <span>${match.round === "final" ? "Grand Final" : `Match ${match.id}`}</span>
      <i data-lucide="${isCompleted ? "circle-check" : "clock"}"></i>
    </div>

    <div class="match-team ${teamOneWinner ? "winner" : ""}">
      <div class="match-team-avatar" 
           style="color: ${teamOneWinner ? "var(--success)" : teamOne?.color || "var(--text-muted)"}">
        <i data-lucide="${teamOne?.icon || "user-round"}"></i>
      </div>

      <span class="match-team-name"></span>
      <strong class="match-score">${match.teamOneScore ?? "—"}</strong>
    </div>

    <div class="match-team ${teamTwoWinner ? "winner" : ""}">
      <div class="match-team-avatar"
           style="color: ${teamTwoWinner ? "var(--success)" : teamTwo?.color || "var(--text-muted)"}">
        <i data-lucide="${teamTwo?.icon || "user-round"}"></i>
      </div>

      <span class="match-team-name"></span>
      <strong class="match-score">${match.teamTwoScore ?? "—"}</strong>
    </div>   
  `;

  const teamNames = card.querySelectorAll(".match-team-name");

  teamNames[0].textContent = teamOne?.name || "TBD";
  teamNames[1].textContent = teamTwo?.name || "TBD";

  return card;
}

/* ========================================== */
/* RENDER BRACKET */
/* ========================================== */

function renderBracket(list) {
  quarterfinalsContainer.innerHTML = "";
  semifinalsContainer.innerHTML = "";
  finalContainer.innerHTML = "";

  list.forEach((match) => {
    const card = createMatchCard(match);

    if (match.round === "quarterfinals") {
      quarterfinalsContainer.appendChild(card);
    } else if (match.round === "semifinals") {
      semifinalsContainer.appendChild(card);
    } else if (match.round === "final") {
      finalContainer.appendChild(card);
    }
  });

  lucide.createIcons();
}

/* ========================================== */
/* RENDER MATCH OPTIONS */
/* ========================================== */

function renderMatchOptions() {
  matchSelect.innerHTML = `
    <option value="" selected disabled>Select a match</option>
  `;

  const availableMatches = matches.filter((match) => {
    return (
      match.teamOneId !== null &&
      match.teamTwoId !== null &&
      match.winnerId === null
    );
  });

  availableMatches.forEach((match) => {
    const teamOne = teams.find((team) => team.id === match.teamOneId);
    const teamTwo = teams.find((team) => team.id === match.teamTwoId);

    if (!teamOne || !teamTwo) return;

    const option = document.createElement("option");

    option.value = match.id;
    option.textContent = `Match ${match.id} — ${teamOne.name} vs ${teamTwo.name}`;

    matchSelect.appendChild(option);
  });

  matchSelect.disabled = availableMatches.length === 0;
}

/* ========================================== */
/* SELECT MATCH */
/* ========================================== */

function selectMatch(id) {
  const match = matches.find(
    (match) =>
      match.id === id &&
      match.teamOneId !== null &&
      match.teamTwoId !== null &&
      match.winnerId === null,
  );

  const teamOne = teams.find((team) => team.id === match?.teamOneId);
  const teamTwo = teams.find((team) => team.id === match?.teamTwoId);

  if (id !== null && (!teamOne || !teamTwo)) return;

  selectedMatchId = match ? match.id : null;

  matchSelect.value = match ? String(match.id) : "";

  resultTeamOneName.textContent = teamOne?.name || "TBD";
  resultTeamTwoName.textContent = teamTwo?.name || "TBD";

  resultTeamAvatars[0].innerHTML = `
    <i data-lucide="${teamOne?.icon || "user-round"}"></i>
  `;

  resultTeamAvatars[1].innerHTML = `
    <i data-lucide="${teamTwo?.icon || "user-round"}"></i>
  `;

  resultTeamAvatars[0].style.color = teamOne?.color || "var(--text-muted)";
  resultTeamAvatars[1].style.color = teamTwo?.color || "var(--text-muted)";

  teamOneScore.value = match?.teamOneScore ?? "";
  teamTwoScore.value = match?.teamTwoScore ?? "";

  teamOneScore.disabled = !match;
  teamTwoScore.disabled = !match;
  saveResultBtn.disabled = !match;

  resultMessage.textContent = "";
  resultMessage.classList.remove("success");

  renderBracket(matches);
}

/* ========================================== */
/* SAVE MATCH RESULT */
/* ========================================== */

function saveMatchResult(event) {
  event.preventDefault();

  const match = matches.find((match) => match.id === selectedMatchId);

  if (!match || match.winnerId !== null) return;

  if (match.teamOneId === null || match.teamTwoId === null) return;

  const scoreOne = teamOneScore.valueAsNumber;
  const scoreTwo = teamTwoScore.valueAsNumber;

  resultMessage.classList.remove("success");

  if (
    !Number.isInteger(scoreOne) ||
    !Number.isInteger(scoreTwo) ||
    scoreOne < 0 ||
    scoreTwo < 0
  ) {
    resultMessage.textContent = "Please enter valid scores.";
    return;
  }

  if (scoreOne === scoreTwo) {
    resultMessage.textContent = "A match cannot end in a draw.";
    return;
  }

  match.teamOneScore = scoreOne;
  match.teamTwoScore = scoreTwo;

  match.winnerId = scoreOne > scoreTwo ? match.teamOneId : match.teamTwoId;

  showToast("Result saved", "Match result has been updated.");

  advanceWinner(match);

  selectedMatchId = null;

  saveData();

  updateTournament();

  resultMessage.textContent = "Match result saved successfully.";
  resultMessage.classList.add("success");
}

/* ========================================== */
/* ADVANCE WINNER */
/* ========================================== */

function advanceWinner(match) {
  if (match.nextMatchId === null) return;

  const nextMatch = matches.find((item) => item.id === match.nextMatchId);

  if (!nextMatch) return;

  nextMatch[match.nextSlot] = match.winnerId;
}

/* ========================================== */
/* UPDATE TOURNAMENT STATUS */
/* ========================================== */

function updateTournamentStatus() {
  const isStarted = matches.length > 0;

  const isCompleted =
    matches.length === TOTAL_MATCHES &&
    matches.every((match) => match.winnerId !== null);

  if (isCompleted) {
    tournamentStatusValue.textContent = "Completed";
  } else if (isStarted) {
    tournamentStatusValue.textContent = "In progress";
  } else {
    tournamentStatusValue.textContent = "Not started";
  }

  tournamentStatus.classList.toggle("not-started", !isStarted);
}

/* ========================================== */
/* UPDATE PROGRESS */
/* ========================================== */

function updateProgress() {
  const completedMatches = matches.filter(
    (match) => match.winnerId !== null,
  ).length;

  const progress = Math.round((completedMatches / TOTAL_MATCHES) * 100);

  matchesCountValue.textContent = completedMatches;

  progressFill.style.width = `${progress}%`;

  progressBar.setAttribute("aria-valuenow", progress);
}

/* ========================================== */
/* RENDER TOURNAMENT WINNER */
/* ========================================== */

function renderTournamentWinner() {
  const finalMatch = matches.find((match) => match.round === "final");

  const winner = teams.find((team) => team.id === finalMatch?.winnerId);

  tournamentWinner.hidden = !winner;

  winnerName.textContent = winner?.name || "—";
}

/* ========================================== */
/* UPDATE TOURNAMENT */
/* ========================================== */

function updateTournament() {
  tournamentNameValue.textContent = tournamentName;

  renderTeams(teams);
  renderMatchOptions();
  selectMatch(selectedMatchId);

  updateTournamentStatus();
  updateProgress();
  renderTournamentWinner();
}

/* ========================================== */
/* RESET BRACKET */
/* ========================================== */

function resetBracket() {
  if (matches.length === 0) return;

  if (!confirm("Are you sure you want to reset the bracket?")) return;

  matches = [];
  selectedMatchId = null;

  saveData();

  updateTournament();
}

/* ========================================== */
/* OPEN TOURNAMENT MODAL */
/* ========================================== */

function openTournamentModal() {
  newTournamentForm.reset();

  tournamentModal.hidden = false;

  document.body.classList.add("no-scroll");

  tournamentNameInput.focus();
}

/* ========================================== */
/* CLOSE TOURNAMENT MODAL */
/* ========================================== */

function closeTournamentModal() {
  if (tournamentModal.hidden) return;

  tournamentModal.hidden = true;

  document.body.classList.remove("no-scroll");

  newTournamentBtn.focus();
}

/* ========================================== */
/* CREATE TOURNAMENT */
/* ========================================== */

function createTournament(event) {
  event.preventDefault();

  const name = tournamentNameInput.value.trim();

  if (!name) {
    showToast("Missing name", "Enter a tournament name.", "warning");
    return;
  }

  tournamentName = name;

  teams = [];
  matches = [];
  selectedMatchId = null;

  addTeamForm.reset();

  saveData();

  updateTournament();

  closeTournamentModal();

  showToast("Tournament created", `${tournamentName} is ready!`);
}

/* ========================================== */
/* SHOW TOAST */
/* ========================================== */

function showToast(title, message, type = "success") {
  clearTimeout(toastTimeout);

  const icons = {
    success: "circle-check",
    error: "circle-alert",
    warning: "triangle-alert",
    info: "info",
  };

  toastNotification.classList.remove("success", "error", "warning", "info");
  toastNotification.classList.add(type);

  toastTitle.textContent = title;
  toastMessage.textContent = message;

  toastIcon.innerHTML = `
    <i data-lucide="${icons[type] || "info"}"></i>
  `;

  toastNotification.hidden = false;

  lucide.createIcons();

  toastTimeout = setTimeout(hideToast, 3500);
}

/* ========================================== */
/* HIDE TOAST */
/* ========================================== */

function hideToast() {
  clearTimeout(toastTimeout);

  toastNotification.hidden = true;
  toastTimeout = null;
}

/* ========================================== */
/* RESET TOURNAMENT */
/* ========================================== */

function resetTournament() {
  if (!confirm("Are you sure you want to reset the tournament?")) return;

  tournamentName = DEFAULT_TOURNAMENT_NAME;

  teams = [];
  matches = [];
  selectedMatchId = null;

  addTeamForm.reset();

  saveData();

  updateTournament();
}

/* ========================================== */
/* EVENT LISTENERS */
/* ========================================== */

themeBtn.addEventListener("click", updateTheme);

window.addEventListener("scroll", updateHeader);

addTeamForm.addEventListener("submit", addTeam);

teamsList.addEventListener("click", (event) => {
  const removeBtn = event.target.closest(".remove-team-btn");

  if (!removeBtn) return;

  const item = removeBtn.closest(".team-item");
  const id = Number(item.dataset.id);

  removeTeam(id);
});

shuffleTeamsBtn.addEventListener("click", shuffleTeams);

generateBracketBtn.addEventListener("click", generateBracket);

matchSelect.addEventListener("change", () => {
  selectMatch(Number(matchSelect.value));
});

bracketContainer.addEventListener("click", (event) => {
  const card = event.target.closest(".match-card");

  if (!card) return;

  const id = Number(card.dataset.id);

  selectMatch(id);
});

matchResultForm.addEventListener("submit", saveMatchResult);

resetBracketBtn.addEventListener("click", resetBracket);

resetBtn.addEventListener("click", resetTournament);

newTournamentBtn.addEventListener("click", openTournamentModal);

closeTournamentModalBtn.addEventListener("click", closeTournamentModal);

cancelTournamentBtn.addEventListener("click", closeTournamentModal);

newTournamentForm.addEventListener("submit", createTournament);

closeToastBtn.addEventListener("click", hideToast);

tournamentModal.addEventListener("click", (event) => {
  if (event.target === tournamentModal) {
    closeTournamentModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !tournamentModal.hidden) {
    closeTournamentModal();
  }
});

/* ========================================== */
/* INITIALIZE APP */
/* ========================================== */

function initApp() {
  loadData();

  document.body.classList.toggle("light-mode", currentTheme === "light");

  updateTournament();
  updateHeader();
}

initApp();
