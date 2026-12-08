document.addEventListener("DOMContentLoaded", function () {
    // Track currently selected filter and sort options
    let selectedRam = "all";
    let selectedStorage = "all";
    let selectedGpu = "all";
    let selectedSort = "default";

    // Select DOM elements
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const navAnchors = document.querySelectorAll(".nav-link");

    const laptopGrid = document.getElementById("laptop-grid");
    const initialCards = document.querySelectorAll(".laptop-card");
    const resultsCount = document.getElementById("results-count");
    const noResults = document.getElementById("no-results");

    const ramButtons = document.querySelectorAll("#ram-filters .filter-btn");
    const storageButtons = document.querySelectorAll("#storage-filters .filter-btn");
    const gpuButtons = document.querySelectorAll("#gpu-filters .filter-btn");
    const sortButtons = document.querySelectorAll("#sort-buttons .filter-btn");
    const resetButton = document.getElementById("reset-filters");

    const enquireButtons = document.querySelectorAll(".enquire-btn");
    const modelInput = document.getElementById("customer-model");
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    // Store cards inside a normal array so we can sort them with loops
    const cardList = [];
    for (let i = 0; i < initialCards.length; i++) {
        cardList.push(initialCards[i]);
    }

    // Mobile navbar toggle
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
        const isOpen = navLinks.classList.contains("open");
        if (isOpen) {
            menuToggle.setAttribute("aria-expanded", "true");
        } else {
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });

    // Close mobile menu and highlight active nav link when clicked
    for (let i = 0; i < navAnchors.length; i++) {
        navAnchors[i].addEventListener("click", function (e) {
            for (let j = 0; j < navAnchors.length; j++) {
                navAnchors[j].classList.remove("active");
            }
            e.currentTarget.classList.add("active");
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    }

    // Helper function to update which button looks active in a group
    function setActiveButton(buttonGroup, clickedButton) {
        for (let i = 0; i < buttonGroup.length; i++) {
            buttonGroup[i].classList.remove("active");
        }
        clickedButton.classList.add("active");
    }

    // Sort cardList using a simple loop and re-append cards in the new order
    function sortCards() {
        for (let i = 0; i < cardList.length - 1; i++) {
            for (let j = i + 1; j < cardList.length; j++) {
                const priceA = parseInt(cardList[i].getAttribute("data-price"), 10);
                const priceB = parseInt(cardList[j].getAttribute("data-price"), 10);
                const orderA = parseInt(cardList[i].getAttribute("data-order"), 10);
                const orderB = parseInt(cardList[j].getAttribute("data-order"), 10);

                let shouldSwap = false;

                if (selectedSort === "low-high" && priceA > priceB) {
                    shouldSwap = true;
                } else if (selectedSort === "high-low" && priceA < priceB) {
                    shouldSwap = true;
                } else if (selectedSort === "default" && orderA > orderB) {
                    shouldSwap = true;
                }

                if (shouldSwap) {
                    const temp = cardList[i];
                    cardList[i] = cardList[j];
                    cardList[j] = temp;
                }
            }
        }

        for (let i = 0; i < cardList.length; i++) {
            laptopGrid.appendChild(cardList[i]);
        }
    }

    // Filter cards by RAM, Storage, and GPU and update count text
    function updateCatalog() {
        sortCards();

        let visibleCount = 0;

        for (let i = 0; i < cardList.length; i++) {
            const card = cardList[i];
            const cardRam = card.getAttribute("data-ram");
            const cardStorage = card.getAttribute("data-storage");
            const cardGpu = card.getAttribute("data-gpu");

            const ramMatch = selectedRam === "all" || cardRam === selectedRam;
            const storageMatch = selectedStorage === "all" || cardStorage === selectedStorage;
            const gpuMatch = selectedGpu === "all" || cardGpu === selectedGpu;

            if (ramMatch && storageMatch && gpuMatch) {
                card.classList.remove("hidden");
                visibleCount++;
            } else {
                card.classList.add("hidden");
            }
        }

        resultsCount.textContent = "Showing " + visibleCount + " of " + cardList.length + " laptops";

        if (visibleCount === 0) {
            noResults.classList.remove("hidden");
        } else {
            noResults.classList.add("hidden");
        }
    }

    // Attach click listeners for RAM filter buttons
    for (let i = 0; i < ramButtons.length; i++) {
        ramButtons[i].addEventListener("click", function (e) {
            selectedRam = e.currentTarget.getAttribute("data-ram");
            setActiveButton(ramButtons, e.currentTarget);
            updateCatalog();
        });
    }

    // Attach click listeners for Storage filter buttons
    for (let i = 0; i < storageButtons.length; i++) {
        storageButtons[i].addEventListener("click", function (e) {
            selectedStorage = e.currentTarget.getAttribute("data-storage");
            setActiveButton(storageButtons, e.currentTarget);
            updateCatalog();
        });
    }

    // Attach click listeners for GPU filter buttons
    for (let i = 0; i < gpuButtons.length; i++) {
        gpuButtons[i].addEventListener("click", function (e) {
            selectedGpu = e.currentTarget.getAttribute("data-gpu");
            setActiveButton(gpuButtons, e.currentTarget);
            updateCatalog();
        });
    }

    // Attach click listeners for Sort buttons
    for (let i = 0; i < sortButtons.length; i++) {
        sortButtons[i].addEventListener("click", function (e) {
            selectedSort = e.currentTarget.getAttribute("data-sort");
            setActiveButton(sortButtons, e.currentTarget);
            updateCatalog();
        });
    }

    // Reset all filters and sorting back to default
    resetButton.addEventListener("click", function () {
        selectedRam = "all";
        selectedStorage = "all";
        selectedGpu = "all";
        selectedSort = "default";

        setActiveButton(ramButtons, ramButtons[0]);
        setActiveButton(storageButtons, storageButtons[0]);
        setActiveButton(gpuButtons, gpuButtons[0]);
        setActiveButton(sortButtons, sortButtons[0]);

        updateCatalog();
    });

    // Pre-fill the contact form when a user clicks "Enquire" on a laptop card
    for (let i = 0; i < enquireButtons.length; i++) {
        enquireButtons[i].addEventListener("click", function (e) {
            const chosenModel = e.currentTarget.getAttribute("data-model");
            modelInput.value = chosenModel;
            formStatus.textContent = "Selected: " + chosenModel + ". Complete your details below to send your inquiry.";
        });
    }

    // Show confirmation note when the inquiry form submits
    contactForm.addEventListener("submit", function () {
        const customerName = document.getElementById("customer-name").value.trim();
        formStatus.textContent = "Thank you, " + customerName + "! Opening your email app to send this inquiry.";
    });
});
