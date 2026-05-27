// LOAD PLAYER DATA
// LOADS ALL PLAYER DATA FROM LOCAL STORAGE OR SETS DEFAULT VALUES
let level =
    Number(localStorage.getItem("level"));

let gold =
    Number(localStorage.getItem("gold"));

let stats = {

    strength:
        Number(localStorage.getItem("strength")),

    agility:
        Number(localStorage.getItem("agility")),

    vitality:
        Number(localStorage.getItem("vitality")),

    intelligence:
        Number(localStorage.getItem("intelligence")),

    sense:
        Number(localStorage.getItem("sense"))
};

// PLAYER STATS
// CALCULATES MAX HP AND MANA BASED ON VITALITY AND INTELLIGENCE, AND SETS CURRENT HP AND MANA TO MAX VALUES
let maxHp = 100;

let playerHp = maxHp;

let maxMana = 100;

let playerMana = maxMana;

// MONSTER

let monsterName = "Goblin";

let monsterHp = 50;

// UPDATE UI
// UPDATES ALL UI ELEMENTS WITH CURRENT PLAYER AND MONSTER DATA
document.getElementById("playerHp").textContent =
    playerHp;

document.getElementById("playerMana").textContent =
    playerMana;

document.getElementById("playerGold").textContent =
    gold;

document.getElementById("monsterName").textContent =
    monsterName;

document.getElementById("monsterHp").textContent =
    monsterHp;

// BATTLE LOG
// ADDS MESSAGE TO BATTLE LOG AND SCROLLS TO BOTTOM
function addBattleLog(message) {

    let battleLog =
        document.getElementById("battleLog");

    battleLog.innerHTML +=
        "<br>" + message;

    battleLog.scrollTop =
        battleLog.scrollHeight;
}

// ATTACK BUTTON
// CALCULATES DAMAGE, UPDATES MONSTER HP, CHECKS FOR DEFEAT, AND TRIGGERS MONSTER ATTACK
document.getElementById("attackBtn")
.addEventListener("click", function () {

    // PLAYER DAMAGE
    let damage =
        Math.floor(Math.random() * 10) + 5;

    monsterHp -= damage;

    if (monsterHp < 0) {

        monsterHp = 0;
    }

    document.getElementById("monsterHp")
        .textContent = monsterHp;

    addBattleLog(
        "You dealt " +
        damage +
        " damage."
    );

    // MONSTER DEAD
    if (monsterHp <= 0) {

        addBattleLog(
            monsterName +
            " defeated!"
        );

        xpReward();

        return;
    }

    // MONSTER ATTACK
    monsterAttack();
});

// HEAL BUTTON
// CHECKS FOR POTION IN INVENTORY, HEALS PLAYER, UPDATES HP, AND TRIGGERS MONSTER ATTACK
document.getElementById("healBtn")
.addEventListener("click", function () {

    // LOAD INVENTORY
    let inventory =
        JSON.parse(
            localStorage.getItem("inventory")
        ) || [];

    // CHECK FOR POTION
    let potionIndex =
        inventory.indexOf("Potion");

    if (potionIndex === -1) {

        alert("No Potions Left!");

        return;
    }

    // REMOVE ONE POTION FROM INVENTORY
    inventory.splice(potionIndex, 1);

    // SAVE INVENTORY (UPDATES LOCAL STORAGE WITH NEW INVENTORY AFTER USING POTION)
    localStorage.setItem(
        "inventory",
        JSON.stringify(inventory)
    );

    // HEAL PLAYER
    let healAmount =
        Math.floor(Math.random() * 10) + 10;

    playerHp += healAmount;

    if (playerHp > maxHp) {

        playerHp = maxHp;
    }

    document.getElementById("playerHp")
        .textContent = playerHp;

    addBattleLog(
        "Used Potion and healed for " +
        healAmount +
        " HP."
    );

    monsterAttack();
});

// MONSTER ATTACK
// CALCULATES DAMAGE, UPDATES PLAYER HP, CHECKS FOR DEFEAT, AND UPDATES HP DISPLAY

function monsterAttack() {

    let damage =
        Math.floor(Math.random() * 8) + 3;

    playerHp -= damage;

    if (playerHp < 0) {

        playerHp = 0;
    }

    document.getElementById("playerHp")
        .textContent = playerHp;

    addBattleLog(
        monsterName +
        " dealt " +
        damage +
        " damage."
    );

    // PLAYER DEAD
    // CHECKS IF PLAYER HP IS 0 OR LESS, ADDS DEFEAT MESSAGE TO BATTLE LOG, AND DISABLES ATTACK AND HEAL BUTTONS
    if (playerHp <= 0) {

        addBattleLog(
            "You were defeated!"
        );

        document.getElementById("attackBtn")
            .disabled = true;

        document.getElementById("healBtn")
            .disabled = true;
    }
}

// REWARDS
// CALCULATES AND AWARDS GOLD AND XP, UPDATES GOLD DISPLAY, ADDS BATTLE LOG ENTRY, AND DISABLES ATTACK AND HEAL BUTTONS

function xpReward() {

    let gainedGold = 50;

    let gainedXp = 25;

    gold += gainedGold;

    // SAVE GOLD
    localStorage.setItem("gold", gold);

    addBattleLog(
        "You gained " +
        gainedGold +
        " gold and " +
        gainedXp +
        " XP."
    );

    document.getElementById("playerGold")
        .textContent = gold;

    // DISABLE BUTTONS
    document.getElementById("attackBtn")
        .disabled = true;

    document.getElementById("healBtn")
        .disabled = true;
}