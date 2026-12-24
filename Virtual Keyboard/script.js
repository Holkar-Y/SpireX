const textInput = document.getElementById("textInput");
const keyboard = document.getElementById("keyboard");
const capsIndicator = document.getElementById("capsIndicator");
const shiftIndicator = document.getElementById("shiftIndicator");
let capsLock = false;
let shiftActive = false;

const shiftedCharacters = {
    "`": "~",
    "1": "!",
    "2": "@",
    "3": "#",
    "4": "$",
    "5": "%",
    "6": "^",
    "7": "&",
    "8": "*",
    "9": "(",
    "0": ")",
    "-": "_",
    "=": "+",
    "[": "{",
    "]": "}",
    "\\": "|",
    ";": ":",
    "'": '"',
    ",": "<",
    ".": ">",
    "/": "?"
};

function insertText(value) {
    const start = textInput.selectionStart;
    const end = textInput.selectionEnd;
    const currentText = textInput.value;

    textInput.value =
        currentText.slice(0, start) +
        value +
        currentText.slice(end);
    textInput.focus();
    const newPosition = start + value.length;
    textInput.setSelectionRange(newPosition, newPosition);
    updateStats();
}

function handleBackspace() {
    const start = textInput.selectionStart;
    const end = textInput.selectionEnd;

    if (start !== end) {
        insertText("");
        return;
    }

    if (start > 0) {
        textInput.value =
            textInput.value.slice(0, start - 1) +
            textInput.value.slice(end);

        textInput.focus();
        textInput.setSelectionRange(start - 1, start - 1);
    }
    updateStats();
}

function handleAction(action) {
    switch (action) {

        case "backspace":
            handleBackspace();
            break;

        case "space":
            insertText(" ");
            break;

        case "enter":
            insertText("\n");
            break;

        case "tab":
            insertText("    ");
            break;

        case "shift":
            shiftActive = !shiftActive;
            updateIndicators();
            break;

        case "caps":
            capsLock = !capsLock;
            updateIndicators();
            break;

        case "clear":
            textInput.value = "";
            updateStats();
            textInput.focus();
            break;

        default:
            break;
    }
}

function handleCharacter(key) {
    let output = key;

    if (key.length === 1 && /[a-z]/i.test(key)) {
        const uppercase = capsLock !== shiftActive;
        output = uppercase ? key.toUpperCase() : key.toLowerCase();
    } else if (shiftActive && shiftedCharacters[key]) {
        output = shiftedCharacters[key];
    }
    insertText(output);
    if (shiftActive) {
        shiftActive = false;
        updateIndicators();
    }
}

function updateIndicators() {
    capsIndicator.textContent =
        `CAPS LOCK: ${capsLock ? "ON" : "OFF"}`;

    shiftIndicator.textContent =
        `SHIFT: ${shiftActive ? "ON" : "OFF"}`;

    capsIndicator.classList.toggle("active", capsLock);
    shiftIndicator.classList.toggle("active", shiftActive);

    document.querySelectorAll('[data-action="caps"]').forEach(key => {
        key.classList.toggle("active", capsLock);
    });

    document.querySelectorAll('[data-action="shift"]').forEach(key => {
        key.classList.toggle("active", shiftActive);
    });
}

function updateStats() {
    const text = textInput.value;
    const characters = text.length;
    const words = text.trim() === ""
        ? 0
        : text.trim().split(/\s+/).length;

    const lines = text.split("\n").length;

    document.getElementById("charCount").textContent = characters;
    document.getElementById("wordCount").textContent = words;
    document.getElementById("lineCount").textContent = lines;
    document.getElementById("typingStatus").textContent =
        characters > 0 ? "Typing in progress..." : "Ready to type";
}

keyboard.addEventListener("click", event => {
    const keyButton = event.target.closest(".key");
    if (!keyButton) return;

    const key = keyButton.dataset.key;
    const action = keyButton.dataset.action;
    keyButton.classList.add("pressed");

    setTimeout(() => {
        keyButton.classList.remove("pressed");
    }, 120);

    if (action) {
        handleAction(action);
    } else if (key !== undefined) {
        handleCharacter(key);
    }
});

document.getElementById("clearBtn").addEventListener("click", () => {
    handleAction("clear");
});

document.addEventListener("keydown", event => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }
    if (event.key === "Shift") {
        shiftActive = true;
        updateIndicators();
        return;
    }
    if (event.key === "CapsLock") {
        capsLock = event.getModifierState("CapsLock");
        updateIndicators();
        return;
    }
    if (event.key === "Backspace") {
        event.preventDefault();
        handleBackspace();
        return;
    }
    if (event.key === "Enter") {
        event.preventDefault();
        insertText("\n");
        return;
    }
    if (event.key === "Tab") {
        event.preventDefault();
        insertText("    ");
        return;
    }
});

document.addEventListener("keyup", event => {
    if (event.key === "Shift") {
        shiftActive = false;
        updateIndicators();
    }
});
textInput.addEventListener("input", updateStats);
updateStats();
updateIndicators();