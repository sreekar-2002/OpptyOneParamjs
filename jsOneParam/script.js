const slider = document.getElementById("slider");
const volumeText = document.getElementById("volumeText");
const bars = document.querySelectorAll(".bar");
const muteBtn = document.getElementById("muteBtn");

let isMuted = false;
let lastVolume = slider.value;

// Update UI
function updateUI(volume) {
    volumeText.textContent = "Volume: " + volume + "%";

    // Update bars
    let activeBars = Math.round(volume / 20); // 5 bars

    bars.forEach((bar, index) => {
        if (index < activeBars) {
            bar.classList.add("active");
            bar.style.height = (10 + index * 10) + "px";
        } else {
            bar.classList.remove("active");
            bar.style.height = "10px";
        }
    });
}

// Slider change
slider.addEventListener("input", () => {
    let value = slider.value;
    updateUI(value);

    if (value > 0) {
        isMuted = false;
        muteBtn.textContent = "Mute";
    }
});

// Mute toggle
muteBtn.addEventListener("click", () => {
    if (!isMuted) {
        lastVolume = slider.value;
        slider.value = 0;
        updateUI(0);
        muteBtn.textContent = "Unmute";
        isMuted = true;
    } else {
        slider.value = lastVolume;
        updateUI(lastVolume);
        muteBtn.textContent = "Mute";
        isMuted = false;
    }
});

// Initial load
updateUI(slider.value);




const presetButtons = document.querySelectorAll(".preset-buttons button");

// Hover → preview change
presetButtons.forEach(btn => {
    btn.addEventListener("mouseenter", () => {
        let level = btn.getAttribute("data-level");

        slider.value = level;
        updateUI(level);
    });
});

// Optional: when leaving buttons → go back to slider value
document.querySelector(".preset-buttons").addEventListener("mouseleave", () => {
    updateUI(slider.value);
});