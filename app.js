const AGENTS = [
  "ASTRA",
  "BREACH",
  "BRIMSTONE",
  "CHAMBER",
  "CLOVE",
  "CYPHER",
  "DEADLOCK",
  "FADE",
  "GEKKO",
  "HARBOR",
  "ISO",
  "JETT",
  "KAY/O",
  "KILLJOY",
  "NEON",
  "OMEN",
  "PHOENIX",
  "RAZE",
  "REYNA",
  "SAGE",
  "SKYE",
  "SOVA",
  "VIPER",
  "VYSE",
  "YORU",
  "VETO",
  "TEJO",
];

const ROLE_AGENTS = {
  Controller: ["ASTRA", "BRIMSTONE", "CLOVE", "HARBOR", "OMEN", "VIPER"],
  Duelist: ["ISO", "JETT", "NEON", "PHOENIX", "RAZE", "REYNA", "YORU"],
  Initiator: ["BREACH", "FADE", "GEKKO", "KAY/O", "SKYE", "SOVA", "TEJO"],
  Sentinel: ["CHAMBER", "CYPHER", "DEADLOCK", "KILLJOY", "SAGE", "VETO", "VYSE"],
};

const roleAgentSet = new Set(Object.values(ROLE_AGENTS).flat());
const flexAgents = AGENTS.filter((agent) => !roleAgentSet.has(agent));

const generateBtn = document.getElementById("generateBtn");
const teamList = document.getElementById("teamList");

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const generateTeam = () => {
  const available = new Set(AGENTS);
  const picks = {};

  Object.entries(ROLE_AGENTS).forEach(([role, roster]) => {
    const candidates = roster.filter((agent) => available.has(agent));
    if (candidates.length === 0) {
      return;
    }
    const pick = pickRandom(candidates);
    available.delete(pick);
    picks[role] = pick;
  });

  const flexPool = flexAgents.filter((agent) => available.has(agent));
  const flexPick = flexPool.length
    ? pickRandom(flexPool)
    : pickRandom(Array.from(available));

  if (flexPick) {
    available.delete(flexPick);
    picks.Flex = flexPick;
  }

  return picks;
};

const ROLE_ORDER = ["Controller", "Duelist", "Initiator", "Sentinel", "Flex"];

const renderTeam = (team) => {
  teamList.innerHTML = "";
  if (!Object.keys(team).length) {
    const li = document.createElement("li");
    li.className = "placeholder";
    li.textContent = "No agents available.";
    teamList.appendChild(li);
    return;
  }

  ROLE_ORDER.forEach((role) => {
    const agent = team[role];
    if (!agent) {
      return;
    }
    const li = document.createElement("li");
    const roleSpan = document.createElement("span");
    roleSpan.className = "role";
    roleSpan.textContent = role;
    const agentSpan = document.createElement("span");
    agentSpan.textContent = agent;
    li.append(roleSpan, agentSpan);
    teamList.appendChild(li);
  });
};

generateBtn.addEventListener("click", () => {
  renderTeam(generateTeam());
});

renderTeam(generateTeam());
