/* 1. Page load */
/* ------------------------------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {

    /* 2. Live search (#searchInput) */
    /* ------------------------------------------------------------------------------------------------- */
    const places = [
        { name: "Home", page: "index.html" },
        { name: "Castle Smolenice", page: "smolenice.html" },
        { name: "Red stone castle", page: "kamen.html" },
        { name: "Dolná Krupá Manor House", page: "krupa.html" },
        { name: "Domov", page: "index.html" },
        { name: "Zámok Smolenice", page: "smolenice.html" },
        { name: "Červený Kameň", page: "kamen.html" },
        { name: "Kaštieľ Dolná Krupá", page: "krupa.html" },
        { name: "Hjem", page: "index.html" },
        { name: "Smolenice Slot", page: "smolenice.html" },
        { name: "Rødsten Slot", page: "kamen.html" },
        { name: "Dolná Krupá Herregård", page: "krupa.html" }
    ];

    const inputEl = document.querySelector("#searchInput");
    const clearBtn = document.querySelector("#searchClear");
    const resultsEl = document.querySelector("#results");

    function showResults() {
        if (!inputEl || !resultsEl) {
            return;
        }

        const typed = inputEl.value.trim().toLowerCase();
        resultsEl.innerHTML = "";

        if (clearBtn) {
            if (typed !== "") {
                clearBtn.classList.add("show");
            } else {
                clearBtn.classList.remove("show");
            }
        }

        if (typed === "") {
            return;
        }

        for (const place of places) {
            if (place.name.toLowerCase().includes(typed)) {
                const link = document.createElement("a");
                link.href = place.page;
                link.className = "result";
                link.textContent = place.name;
                resultsEl.appendChild(link);
            }
        }

        if (resultsEl.children.length === 0) {
            const msg = document.createElement("p");
            msg.className = "result";
            msg.textContent = "Nothing found";
            resultsEl.appendChild(msg);
        }
    }

    if (inputEl) {
        inputEl.addEventListener("input", showResults);
    }

    if (clearBtn) {
        clearBtn.addEventListener("click", function () {
            inputEl.value = "";
            showResults();
        });
    }


    /* 3. Language switcher (SK / EN / DA) */
    /* ------------------------------------------------------------------------------------------------- */
    const buttons = document.querySelectorAll(".btn");
    const searchBox = document.querySelector("#searchInput");

    function changeLang(lang) {
        const items = document.querySelectorAll("[data-" + lang + "]");
        for (const el of items) {
            el.textContent = el.getAttribute("data-" + lang);
        }

        const ph = searchBox ? searchBox.getAttribute("data-" + lang + "-placeholder") : "";
        if (searchBox && ph) {
            searchBox.placeholder = ph;
        }

        for (const btn of buttons) {
            if (btn.getAttribute("data-lang") === lang) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        }
    }

    for (const btn of buttons) {
        btn.addEventListener("click", function () {
            changeLang(btn.getAttribute("data-lang"));
        });
    }


    /* 4. Event category filter (kamen.html) */
    /* ------------------------------------------------------------------------------------------------- */
    const filterButtons = document.querySelectorAll(".filter");
    const eventCards = document.querySelectorAll(".event");

    for (const button of filterButtons) {
        button.addEventListener("click", function () {
            const chosenCategory = button.getAttribute("data-filter");

            for (const btn of filterButtons) {
                btn.classList.remove("active");
            }
            button.classList.add("active");

            for (const card of eventCards) {
                if (card.getAttribute("data-category") === chosenCategory) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            }
        });
    }

});