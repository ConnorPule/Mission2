// PLAYER DATA
// GETS DATA FROM LOCAL STORAGE OR SETS DEFAULT VALUES

let level =
    Number(localStorage.getItem("level")) || 1;

let xp =
    Number(localStorage.getItem("xp")) || 0;

let maxXp =
    Number(localStorage.getItem("maxXp")) || 100;

let gold =
    Number(localStorage.getItem("gold")) || 0;

let rank =
    localStorage.getItem("rank") || "E-Class";

let statPoints =
    Number(localStorage.getItem("statPoints")) || 0;

// STATS
// GETS STATS FROM LOCAL STORAGE OR SETS DEFAULT VALUES

let stats = {

    strength:
        Number(localStorage.getItem("strength")) || 5,

    agility:
        Number(localStorage.getItem("agility")) || 5,

    vitality:
        Number(localStorage.getItem("vitality")) || 5,

    intelligence:
        Number(localStorage.getItem("intelligence")) || 5,

    sense:
        Number(localStorage.getItem("sense")) || 5
};

// INVENTORY
// GETS INVENTORY FROM LOCAL STORAGE OR SETS DEFAULT VALUE

let inventory =
    JSON.parse(localStorage.getItem("inventory")) || [];


// SAVE PLAYER DATA
// SAVES ALL PLAYER DATA TO LOCAL STORAGE (BROWSERS HAVE A STORAGE)

function savePlayerData() {

    localStorage.setItem("level", level);

    localStorage.setItem("xp", xp);

    localStorage.setItem("maxXp", maxXp);

    localStorage.setItem("gold", gold);

    localStorage.setItem("rank", rank);

    localStorage.setItem("statPoints", statPoints);

    localStorage.setItem(
        "strength",
        stats.strength
    );

    localStorage.setItem(
        "agility",
        stats.agility
    );

    localStorage.setItem(
        "vitality",
        stats.vitality
    );

    localStorage.setItem(
        "intelligence",
        stats.intelligence
    );

    localStorage.setItem(
        "sense",
        stats.sense
    );

    localStorage.setItem(
        "inventory",
        JSON.stringify(inventory)
    );
}


// UPDATE UI
// UPDATES ALL UI ELEMENTS WITH CURRENT PLAYER DATA

function updateUI() {

    document.getElementById("level").textContent =
        level;

    document.getElementById("xp").textContent =
        xp;

    document.getElementById("maxXp").textContent =
        maxXp;

    document.getElementById("gold").textContent =
        gold;

    document.getElementById("rank").textContent =
        rank;

    document.getElementById("statPoints").textContent =
        statPoints;

    document.getElementById("strength").textContent =
        stats.strength;

    document.getElementById("agility").textContent =
        stats.agility;

    document.getElementById("vitality").textContent =
        stats.vitality;

    document.getElementById("intelligence").textContent =
        stats.intelligence;

    document.getElementById("sense").textContent =
        stats.sense;
}


// LEVEL SYSTEM
// CHECKS IF PLAYER HAS ENOUGH XP TO LEVEL UP AND HANDLES LEVELING UP

function levelUpCheck() {

    while (xp >= maxXp) {

        xp -= maxXp;

        level++;

        statPoints += 5;

        maxXp += 50;
// PAGE ALERT FOR LEVEL UP
        alert(
            "Level Up! You are now level " +
            level +
            "!"
        );

        rankCheck();

        savePlayerData();
    }
}


// RANK SYSTEM
// CHECKS PLAYER LEVEL AND UPDATES RANK ACCORDINGLY

function rankCheck() {

    if (level >= 20) {

        rank = "S-Class";

    } else if (level >= 15) {

        rank = "A-Class";

    } else if (level >= 10) {

        rank = "B-Class";

    } else if (level >= 5) {

        rank = "C-Class";
    }
}


// QUESTS
// HANDLES QUEST COMPLETION, REWARDS, AND STARTS COOLDOWN

function completeQuest(xpReward, goldReward, button) {

    if (button.disabled) {
        return;
    }

    xp += xpReward;

    gold += goldReward;

    levelUpCheck();

    updateUI();

    savePlayerData();

    startQuestCooldown(button);
}


// QUEST COOLDOWN
// DISABLES QUEST BUTTON AND SHOWS COOLDOWN PROGRESS, THEN RE-ENABLES BUTTON AFTER COOLDOWN

function startQuestCooldown(button) {

    const cooldownTime = 20;

    const fill =
        button.querySelector(".questFill");

    const startTime = Date.now();

    const endTime =
        startTime + cooldownTime * 1000;

    button.disabled = true;

    button.classList.add("questCooldown");

    let interval = setInterval(function () {

        const now = Date.now();

        const remaining = endTime - now;

        const progress =
            ((cooldownTime * 1000 - remaining) /
            (cooldownTime * 1000)) * 100;

        fill.style.width =
            progress + "%";

        if (remaining <= 0) {

            clearInterval(interval);

            button.disabled = false;

            button.classList.remove(
                "questCooldown"
            );

            fill.style.width = "0%";
        }

    }, 100);
}


// TOGGLE QUEST MENUS
// SHOWS OR HIDES QUEST MENUS WHEN CALLED

function toggleMenu(menuId) {

    let menu =
        document.getElementById(menuId);

    if (menu.style.display === "none") {

        menu.style.display = "block";

    } else {

        menu.style.display = "none";
    }
}


// STAT SYSTEM
// HANDLES INCREASING AND DECREASING STATS, CONFIRMING CHANGES, AND RESETTING STATS

function increaseStat(stat) {

    if (statPoints <= 0) {
        return;
    }

    stats[stat]++;

    statPoints--;

    document.getElementById(
        "confirmBtn"
    ).style.display = "block";

    updateUI();

    savePlayerData();
}

// DECREASES STAT AND REFUNDS STAT POINT, BUT NOT BELOW BASE VALUE OF 5
function decreaseStat(stat) {

    if (stats[stat] <= 5) {
        return;
    }

    stats[stat]--;

    statPoints++;

    document.getElementById(
        "confirmBtn"
    ).style.display = "block";

    updateUI();

    savePlayerData();
}

// CONFIRM STAT CHANGES
function confirmStats() {

    document.getElementById(
        "confirmBtn"
    ).style.display = "none";

    alert("Stats confirmed!");

    savePlayerData();
}


// RESET STATS
// RESETS ALL STATS TO BASE VALUES AND REFUNDS ALL SPENT STAT POINTS, COSTS 500 GOLD
function resetStats() {

    if (gold < 500) {

        alert("Not enough gold!");

        return;
    }

    gold -= 500;

    statPoints = 0;

    stats.strength = 5;

    stats.agility = 5;

    stats.vitality = 5;

    stats.intelligence = 5;

    stats.sense = 5;

    updateUI();

    savePlayerData();
}


// SHOP SYSTEM
// HANDLES BUYING ITEMS, CHECKING GOLD, AND UPDATING INVENTORYH
function buyItem(itemName, price) {

    if (gold < price) {

        alert("Not enough gold!");

        return;
    }

    gold -= price;

    inventory.push(itemName);

    updateInventory();

    updateUI();

    savePlayerData();
}


// INVENTORY SYSTEM
// UPDATES INVENTORY DISPLAY WITH CURRENT ITEMS IN INVENTORY
function updateInventory() {

    let inventoryList =
        document.getElementById("inventory");

    inventoryList.innerHTML = "";

    for (let i = 0; i < inventory.length; i++) {

        let li =
            document.createElement("li");

        li.textContent = inventory[i];

        inventoryList.appendChild(li);
    }
}

// RESET ENTIRE GAME
// CLEARS ALL PROGRESS AND RELOADS PAGE, WITH CONFIRMATION PROMPT
function resetGame() {

    let confirmReset =
        confirm(
            "Are you sure you want to reset all progress?"
        );

    if (!confirmReset) {
        return;
    }

    // CLEAR SAVE DATA
    localStorage.clear();

    // RELOAD PAGE
    location.reload();
}


// START GAME
// UPDATES UI AND INVENTORY ON PAGE LOAD
updateInventory();

updateUI();