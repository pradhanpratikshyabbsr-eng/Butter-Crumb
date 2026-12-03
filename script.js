"use strict";
const filters = document.querySelectorAll("[data-filter]");
filters.forEach((button) =>
    button.addEventListener("click", () => {
        filters.forEach((item) =>
            item.setAttribute("aria-pressed", String(item === button)),
        );
        let count = 0;
        document.querySelectorAll("[data-category]").forEach((card) => {
            card.hidden =
                button.dataset.filter !== "all" &&
                card.dataset.category !== button.dataset.filter;
            if (!card.hidden) count++;
        });
        document.getElementById("result-count").textContent =
            `Showing ${count} sample ${count === 1 ? "bake" : "bakes"}`;
    }),
);
const form = document.getElementById("inquiry-form");
if (form) {
    const interest = document.getElementById("interest");
    const requested = new URLSearchParams(window.location.search).get(
        "interest",
    );
    if ([...interest.options].some((option) => option.value === requested))
        interest.value = requested;
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const date = data.get("date")
            ? ` Preferred date: ${data.get("date")}.`
            : "";
        document.getElementById("preview-text").textContent =
            `${data.get("name")} (${data.get("email")}) is interested in ${data.get("interest").toLowerCase()}.${date} Message: ${data.get("message")}`;
        const status = document.getElementById("inquiry-status");
        status.hidden = false;
        status.tabIndex = -1;
        status.focus();
    });
    document.getElementById("edit-inquiry").addEventListener("click", () => {
        document.getElementById("inquiry-status").hidden = true;
        document.getElementById("name").focus();
    });
}
