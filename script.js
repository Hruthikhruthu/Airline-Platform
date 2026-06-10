const flights = [
    {
        number: "UD 101",
        from: "Delhi",
        to: "Dubai",
        time: "09:00 AM",
        duration: "3h 45m",
        cabin: "Business Class",
        price: "Rs. 42,900"
    },
    {
        number: "UD 204",
        from: "Bengaluru",
        to: "Tokyo",
        time: "11:30 AM",
        duration: "8h 20m",
        cabin: "Signature Suite",
        price: "Rs. 88,500"
    },
    {
        number: "UD 318",
        from: "Mumbai",
        to: "Singapore",
        time: "06:40 PM",
        duration: "5h 35m",
        cabin: "First Class",
        price: "Rs. 61,700"
    },
    {
        number: "UD 427",
        from: "Delhi",
        to: "London",
        time: "01:15 AM",
        duration: "9h 50m",
        cabin: "Business Class",
        price: "Rs. 96,200"
    }
];

function showToast(message) {
    let toast = document.getElementById("toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        toast.className = "toast";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 3200);
}

function setDefaultDates() {
    document.querySelectorAll('input[type="date"]').forEach((dateInput) => {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);
        dateInput.min = today.toISOString().split("T")[0];
        if (!dateInput.value) {
            dateInput.value = tomorrow.toISOString().split("T")[0];
        }
    });
}

function initBookingPanel() {
    const tabs = document.querySelectorAll(".tab-button");
    const heading = document.getElementById("panelHeading");
    const note = document.getElementById("bookingNote");
    const form = document.getElementById("flightForm");

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            tabs.forEach((item) => item.classList.remove("active"));
            tab.classList.add("active");
            if (heading) {
                heading.textContent = tab.dataset.tab;
            }
            if (note) {
                note.textContent = "";
            }
            if (tab.dataset.tab !== "Search Flight") {
                showToast(tab.dataset.tab + " is ready in the priority travel desk.");
            }
        });
    });

    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const from = document.getElementById("from")?.value.trim() || "your city";
            const to = document.getElementById("to")?.value.trim() || "your destination";
            const cabin = document.getElementById("cabin")?.value || "Premium Economy";
            const guests = document.getElementById("passengers")?.value || "1";

            if (note) {
                note.textContent = "Curated " + cabin + " options from " + from + " to " + to + " are being prepared.";
            }
            showToast("Luxury flight search created for " + guests + " passenger(s).");
        });
    }
}

function initRouteButtons() {
    document.querySelectorAll(".route-button").forEach((button) => {
        button.addEventListener("click", () => {
            const fromInput = document.getElementById("from");
            const toInput = document.getElementById("to");
            if (fromInput && toInput) {
                fromInput.value = fromInput.value || button.dataset.from || "Delhi";
                toInput.value = button.dataset.to || toInput.value;
                document.querySelector(".tab-button")?.click();
                document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "center" });
            }
            showToast("Route selected: " + (button.dataset.from || "Delhi") + " to " + (button.dataset.to || "your destination") + ".");
        });
    });
}

function renderFlights(list) {
    const container = document.getElementById("flightResults");
    if (!container) {
        return;
    }

    if (!list.length) {
        container.innerHTML = '<article class="flight-card"><div><strong>No matching flights found</strong><span>Try UD 101, Dubai, Tokyo, Delhi, or Business Class.</span></div></article>';
        return;
    }

    container.innerHTML = list.map((flight) => `
        <article class="flight-card">
            <div>
                <strong>${flight.number} - ${flight.from} to ${flight.to}</strong>
                <span>${flight.time} - ${flight.duration} - ${flight.cabin}</span>
            </div>
            <div class="price">${flight.price}</div>
        </article>
    `).join("");
}

function initFlightSearch() {
    const searchInput = document.getElementById("flightSearch");
    const searchForm = document.getElementById("flightSearchForm");
    if (!searchInput || !searchForm) {
        return;
    }

    renderFlights(flights);

    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const query = searchInput.value.trim().toLowerCase();
        const filtered = flights.filter((flight) => {
            return Object.values(flight).some((value) => String(value).toLowerCase().includes(query));
        });
        renderFlights(query ? filtered : flights);
        showToast(query ? "Flight board filtered for " + searchInput.value + "." : "Showing all premium flights.");
    });
}

function initAccordions() {
    document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
        trigger.addEventListener("click", () => {
            const item = trigger.closest(".accordion-item");
            const isOpen = item.classList.contains("open");
            document.querySelectorAll(".accordion-item").forEach((accordionItem) => accordionItem.classList.remove("open"));
            if (!isOpen) {
                item.classList.add("open");
            }
        });
    });
}

function initContactForm() {
    const form = document.getElementById("contactForm");
    const note = document.getElementById("contactNote");
    if (!form) {
        return;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = document.getElementById("contactName")?.value.trim() || "Guest";
        if (note) {
            note.textContent = "Thank you, " + name + ". Udan Concierge will contact you shortly.";
        }
        showToast("Message received by Udan Concierge.");
        form.reset();
    });
}

function initGallery() {
    const slides = Array.from(document.querySelectorAll(".gallery-slide"));
    if (!slides.length) {
        return;
    }

    let index = 0;
    const showSlide = (nextIndex) => {
        index = (nextIndex + slides.length) % slides.length;
        slides.forEach((slide, slideIndex) => {
            slide.classList.toggle("active", slideIndex === index);
        });
    };

    document.querySelector("[data-gallery-prev]")?.addEventListener("click", () => showSlide(index - 1));
    document.querySelector("[data-gallery-next]")?.addEventListener("click", () => showSlide(index + 1));
    showSlide(0);
    window.setInterval(() => showSlide(index + 1), 5000);
}

document.addEventListener("DOMContentLoaded", () => {
    setDefaultDates();
    initBookingPanel();
    initRouteButtons();
    initFlightSearch();
    initAccordions();
    initContactForm();
    initGallery();
});
