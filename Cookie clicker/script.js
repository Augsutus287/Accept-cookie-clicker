const clickTarget = document.querySelector("#click-target");
const scoreElement = document.querySelector("#score");
const pointsPerClickElement = document.querySelector("#points-per-click");
const upgradeButton = document.querySelector("#upgrade-button");
const upgradeCostElement = document.querySelector("#upgrade-cost");
const messageElement = document.querySelector("#message-area");
const autoClickerButton = document.querySelector("#auto-clicker-button");
const autoClickerCostElement = document.querySelector("#auto-clicker-cost");
let score = 0;
let pointsPerClick = 1;
let upgradeCost = 10;
let autoClickerCost = 50;
let autoClickers = 0;

function formatNumber(number) {
  return Number.isInteger(number) ? number : number.toFixed(1);
}

function updateDisplay() {
  scoreElement.textContent = formatNumber(score);
  pointsPerClickElement.textContent = formatNumber(pointsPerClick);
  upgradeCostElement.textContent = formatNumber(upgradeCost);
  autoClickerCostElement.textContent = formatNumber(autoClickerCost);
  document.querySelector("#auto-clickers").textContent = formatNumber(autoClickers);
}

clickTarget.addEventListener("click", () => {
  score += pointsPerClick;
  updateDisplay();
});

upgradeButton.addEventListener("click", () => {
  if (score < upgradeCost) {
    messageElement.textContent = `Du behöver ${formatNumber(upgradeCost)} kakor för uppgraderingen.`;
    return;
  }

  score -= upgradeCost;
  pointsPerClick += 1;
  upgradeCost *= 1.5;
  updateDisplay();
  messageElement.textContent = "Uppgradering köpt!";
});

autoClickerButton.addEventListener("click", () => {
  if (score < autoClickerCost) {
    messageElement.textContent = `Du behöver ${formatNumber(autoClickerCost)} kakor för automatisk klickare.`;
    return;
  }

  score -= autoClickerCost;
  autoClickers += 1;
  autoClickerCost *= 1.5;
  updateDisplay();
  messageElement.textContent = "Automatisk klickare köpt!";
});

setInterval(() => {
  score += autoClickers;
  updateDisplay();
}, 1000);
