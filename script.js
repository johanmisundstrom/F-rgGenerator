const generateBtn = document.getElementById("generate-btn");
const paletteContainer = document.querySelector(".palette-container");

generateBtn.addEventListener("click", generatePalette);

paletteContainer.addEventListener("click", function(e) {
    if (e.target.classList.contains("copy-btn")) {
        const hexValue = e.target.previousElementSibling.textContent;

        navigator.clipboard.writeText(hexValue)
            .then(() => {
                const btn = e.target;
                btn.classList.remove("far", "fa-copy");
                btn.classList.add("fas", "fa-check");
                btn.style.color = "#48bb78";

                setTimeout(() => {
                    btn.classList.remove("fas", "fa-check");
                    btn.classList.add("far", "fa-copy");
                    btn.style.color = "";
                }, 1000);
            })
            .catch(err => console.log(err));
    }
});

function generatePalette() {
    const colors = [];
    for (let i = 0; i < 5; i++) {
        colors.push(generateRandomColor());
    }
    updatePaletteDisplay(colors);
}

function generateRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function updatePaletteDisplay(colors) {
    const colorBoxes = document.querySelectorAll(".color-box");
    colorBoxes.forEach((box, index) => {
        const color = colors[index];
        const colorDiv = box.querySelector(".color");
        const hexValue = box.querySelector(".hex-value");
        colorDiv.style.backgroundColor = color;
        hexValue.textContent = color;
    });
}

generatePalette();
