const paletteGrid = document.getElementById("paletteGrid");
const generateBtn = document.getElementById("generateBtn");
const copyAllBtn = document.getElementById("copyAllBtn");
const toast = document.getElementById("toast");

const TOTAL_COLORS = 5;
let palette = [];
let toastTimeout;

function generateRandomColor() {
    const characters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += characters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function hexToRgb(hex) {
    const red = parseInt(hex.slice(1, 3), 16);
    const green = parseInt(hex.slice(3, 5), 16);
    const blue = parseInt(hex.slice(5, 7), 16);

    return `rgb(${red}, ${green}, ${blue})`;
}

function generatePalette() {
    palette = palette.map((color) => {
        if (color.locked) {
            return color;
        }

        return {
            hex: generateRandomColor(),
            locked: false
        };
    });
    renderPalette();
}

function renderPalette() {
    paletteGrid.innerHTML = "";

    palette.forEach((color, index) => {
        const rgb = hexToRgb(color.hex);

        const card = document.createElement("div");
        card.className = "color-card";

        card.innerHTML = `
            <div class="color-preview" style="background: ${color.hex}">
                <button class="lock-btn ${color.locked ? "locked" : ""}"
                    data-index="${index}"
                    aria-label="${color.locked ? "Unlock" : "Lock"} colour ${index + 1}"
                    title="${color.locked ? "Unlock colour" : "Lock colour"}">
                    ${color.locked ? "🔒" : "🔓"}
                </button>
            </div>

            <div class="color-details">
                <div class="color-number">COLOUR 0${index + 1}</div>

                <div class="color-code">
                    <span>${color.hex}</span>
                    <button class="copy-btn"
                        data-copy="${color.hex}"
                        title="Copy HEX code">▣</button>
                </div>

                <div class="rgb-code">${rgb}</div>

                <button class="rgb-copy" data-copy="${rgb}">
                    COPY RGB
                </button>
            </div>
        `;

        paletteGrid.appendChild(card);
    });
}

paletteGrid.addEventListener("click", (event) => {
    const lockButton = event.target.closest(".lock-btn");

    if (!lockButton) return;

    const index = Number(lockButton.dataset.index);

    palette[index].locked = !palette[index].locked;
    renderPalette();
});

paletteGrid.addEventListener("click", async (event) => {
    const copyButton = event.target.closest("[data-copy]");

    if (!copyButton) return;

    await copyToClipboard(copyButton.dataset.copy);
});

copyAllBtn.addEventListener("click", async () => {
    const allColors = palette.map(color => color.hex).join(", ");

    await copyToClipboard(allColors, "Palette copied!");
});

async function copyToClipboard(value, message = "Colour copied!") {
    try {
        await navigator.clipboard.writeText(value);
        showToast(message);
    } catch (error) {
        showToast("Unable to copy. Check browser permissions.");
    }
}
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

generateBtn.addEventListener("click", generatePalette);

document.addEventListener("keydown", (event) => {
    if (event.code === "Space" && event.target.tagName !== "INPUT" &&
        event.target.tagName !== "TEXTAREA" && !event.repeat) {
        event.preventDefault();
        generatePalette();
    }
});

function initializePalette() {
    palette = Array.from({ length: TOTAL_COLORS }, () => ({
        hex: generateRandomColor(),
        locked: false
    }));
    renderPalette();
}
initializePalette();