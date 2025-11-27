document.addEventListener("DOMContentLoaded", () => {
    const btnStartStory = document.getElementById("btnStartStory");
    const btnScrollConfession = document.getElementById("btnScrollConfession");
    const storySection = document.getElementById("story");
    const confessionSection = document.getElementById("confession");

    const btnYes = document.getElementById("btnYes");
    const btnNo = document.getElementById("btnNo");
    const loveModal = document.getElementById("loveModal");
    const btnCloseModal = document.getElementById("btnCloseModal");

    const btnSecret = document.getElementById("btnSecret");
    const secretModal = document.getElementById("secretModal");
    const btnCloseSecret = document.getElementById("btnCloseSecret");

    // Scroll ke cerita
    btnStartStory.addEventListener("click", () => {
        storySection.scrollIntoView({ behavior: "smooth" });
    });

    // Scroll ke bagian nembak
    btnScrollConfession.addEventListener("click", () => {
        confessionSection.scrollIntoView({ behavior: "smooth" });
    });

    // YES -> muncul modal cinta
    btnYes.addEventListener("click", () => {
        loveModal.style.display = "flex";
        spawnHeartsBurst();
    });

    btnCloseModal.addEventListener("click", () => {
        loveModal.style.display = "none";
    });

    // Secret button
    btnSecret.addEventListener("click", () => {
        secretModal.style.display = "flex";
    });

    btnCloseSecret.addEventListener("click", () => {
        secretModal.style.display = "none";
    });

    // Tutup modal kalau klik luar
    [loveModal, secretModal].forEach(modal => {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) modal.style.display = "none";
        });
    });

    // NO -> kabur (only on non-touch/large screens)
    if (window.innerWidth > 600 && window.matchMedia('(hover: hover)').matches) {
        btnNo.addEventListener("mouseenter", () => {
            const parent = btnNo.parentElement;
            const parentRect = parent.getBoundingClientRect();
            const btnRect = btnNo.getBoundingClientRect();

            const maxX = Math.max(0, parentRect.width - btnRect.width);
            const maxY = Math.max(0, parentRect.height - btnRect.height);

            const randX = Math.random() * maxX;
            const randY = Math.random() * maxY;

            btnNo.style.position = "absolute";
            btnNo.style.left = randX + "px";
            btnNo.style.top = randY + "px";
        });
    }

    // Animasi hati jatuh saat YES
    function spawnHeartsBurst() {
        const emojis = ["❤️","💗","💕","💓","💘","🫶"];
        const interval = setInterval(() => {
            const heart = document.createElement("div");
            heart.className = "heart";
            heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            heart.style.left = Math.random() * window.innerWidth + "px";
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 3000);
        }, 120);

        setTimeout(() => clearInterval(interval), 1800);
    }
});
