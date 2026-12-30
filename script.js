document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. ELEMENTOS DE LA PÁGINA
    // =====================================

    const cover = document.getElementById("cover");
    const envelope = document.getElementById("envelope");
    const openLetter = document.getElementById("openLetter");
    const letterSection = document.getElementById("letterSection");
    const backToCover = document.getElementById("backToCover");

    const stars = document.getElementById("stars");
    const sparkles = document.getElementById("sparkles");

    let letterOpened = false;


    // =====================================
    // 2. CREAR ESTRELLITAS
    // =====================================

    function createStars() {

        if (!stars || !sparkles) return;

        stars.innerHTML = "";
        sparkles.innerHTML = "";

        for (let i = 0; i < 45; i++) {

            const star = document.createElement("span");

            star.textContent = Math.random() > 0.5 ? "✧" : "·";

            star.style.position = "absolute";
            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 100 + "%";

            star.style.color = "#f1dba9";
            star.style.fontSize = (Math.random() * 12 + 5) + "px";

            star.style.opacity = Math.random() * 0.7 + 0.2;

            star.style.animation = `twinkle ${
                Math.random() * 3 + 2
            }s ease-in-out infinite alternate`;

            stars.appendChild(star);
        }


        for (let i = 0; i < 18; i++) {

            const sparkle = document.createElement("span");

            sparkle.textContent = "✦";

            sparkle.style.position = "absolute";
            sparkle.style.left = Math.random() * 100 + "%";
            sparkle.style.top = Math.random() * 100 + "%";

            sparkle.style.color = "#fff0c9";
            sparkle.style.fontSize = "12px";
            sparkle.style.opacity = "0.7";

            sparkle.style.animation = `twinkle ${
                Math.random() * 4 + 2
            }s ease-in-out infinite alternate`;

            sparkles.appendChild(sparkle);
        }

    }


    // =====================================
    // 3. ANIMACIÓN DE ESTRELLAS
    // =====================================

    const style = document.createElement("style");

    style.textContent = `
        @keyframes twinkle {
            from {
                opacity: 0.2;
                transform: scale(0.7);
            }

            to {
                opacity: 1;
                transform: scale(1.2);
            }
        }
    `;

    document.head.appendChild(style);


    // =====================================
    // 4. ABRIR LA CARTA
    // =====================================

    function showLetter() {

        if (letterOpened) return;

        letterOpened = true;

        envelope.classList.add("opened");

        openLetter.disabled = true;

        openLetter.textContent = "Abriendo tu carta... ♡";

        setTimeout(() => {

            cover.style.opacity = "0";
            cover.style.transform = "scale(0.95)";

        }, 700);


        setTimeout(() => {

            cover.classList.add("hidden");

            letterSection.classList.remove("hidden");

            letterSection.removeAttribute("inert");
            letterSection.setAttribute("aria-hidden", "false");

            letterSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            letterOpened = false;

        }, 1400);

    }


    // =====================================
    // 5. BOTÓN ABRIR CARTA
    // =====================================

    openLetter.addEventListener("click", showLetter);


    // =====================================
    // 6. TOCAR EL SOBRE
    // =====================================

    envelope.addEventListener("click", showLetter);

    envelope.addEventListener("keydown", (event) => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            showLetter();

        }

    });


    // =====================================
    // 7. VOLVER A LA PORTADA
    // =====================================

    backToCover.addEventListener("click", () => {

        letterSection.classList.add("hidden");

        letterSection.setAttribute("inert", "");
        letterSection.setAttribute("aria-hidden", "true");

        cover.classList.remove("hidden");

        cover.style.opacity = "1";
        cover.style.transform = "scale(1)";

        envelope.classList.remove("opened");

        openLetter.disabled = false;
        openLetter.innerHTML = 'Abrir mi carta <span>♡</span>';

        letterOpened = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // =====================================
    // 8. INICIAR EFECTOS
    // =====================================

    createStars();


});
