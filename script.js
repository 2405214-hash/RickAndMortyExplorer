// Reusable Toast Notification Function
function showToast(message, type = "success") {
    const toastContainer = document.getElementById("toast-container");

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("hide");

        toast.addEventListener("animationend", () => {
            toast.remove();
        }, { once: true });

    }, 3000);
}


// Fetch Characters
async function getCharacters() {
    const container = document.getElementById("character-container");
    const loading = document.getElementById("loading");

    container.innerHTML = "";

    loading.classList.remove("hidden");
    loading.textContent = "Loading characters...";

    try {
        const response = await fetch(
            "https://rickandmortyapi.com/api/character"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch characters");
        }

        const data = await response.json();

        data.results.forEach(character => {
            const card = document.createElement("div");

            card.innerHTML = `
                <img src="${character.image}" alt="${character.name}">
                <h2>${character.name}</h2>
                <p>Status: ${character.status}</p>
                <p>Species: ${character.species}</p>
            `;

            container.appendChild(card);
        });

        loading.classList.add("hidden");

        showToast("Characters loaded successfully!", "success");

    } catch (error) {
        loading.textContent = "Unable to load characters.";
        loading.classList.remove("hidden");

        showToast("Failed to load characters. Please try again.", "error");

        console.error("Error:", error);
    }
}

// Initial API Call
getCharacters();

// Refresh Button Interaction
document.getElementById("refresh-btn").addEventListener("click", () => {
    getCharacters();
});