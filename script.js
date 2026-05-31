const pages = document.querySelectorAll(".page");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let current = 0;

function setupPages() {

    pages.forEach((page, index) => {

        page.style.zIndex = pages.length - index;

    });

    updateButtons();
}

setupPages();

function updateButtons() {

    prevBtn.style.display =
        current === 0 ? "none" : "flex";

    nextBtn.style.display =
        current === pages.length ? "none" : "flex";
}

function nextPage() {

    // Stop on End page
    if (current >= pages.length - 1) return;

    pages[current].classList.add("flipped");

    current++;

    updateButtons();
}

function previousPage() {

    if (current <= 0) return;

    current--;

    pages[current].classList.remove("flipped");

    updateButtons();
}

nextBtn.addEventListener("click", (e) => {

    e.stopPropagation();

    nextPage();
});

prevBtn.addEventListener("click", (e) => {

    e.stopPropagation();

    previousPage();
});

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowRight") {

        nextPage();
    }

    if (e.key === "ArrowLeft") {

        previousPage();
    }
});

let touchStartX = 0;

document.addEventListener("touchstart", (e) => {

    touchStartX = e.touches[0].clientX;

}, { passive: true });

document.addEventListener("touchend", (e) => {

    const touchEndX = e.changedTouches[0].clientX;

    const diff = touchStartX - touchEndX;

    if (diff > 50) {

        nextPage();
    }

    if (diff < -50) {

        previousPage();
    }

}, { passive: true });

pages.forEach((page, index) => {

    page.addEventListener("click", (e) => {

        const rect = page.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const corner =
            x > rect.width * 0.8 &&
            y > rect.height * 0.8;

        if (!corner) return;

        if (index === current) {

            nextPage();
        }
    });
});

function goToPage(pageIndex) {

    pages.forEach(page => {

        page.classList.remove("flipped");
    });

    current = 0;

    for (let i = 0; i < pageIndex; i++) {

        pages[i].classList.add("flipped");

        current++;
    }

    updateButtons();
}

function goHome() {

    pages.forEach(page => {

        page.classList.remove("flipped");
    });

    current = 0;

    updateButtons();
}