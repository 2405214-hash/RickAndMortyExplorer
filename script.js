
// Our API project starts here!



async function getCharacters() {

    const container = document.getElementById(
        "character-container"
    );

    const loading = document.getElementById("loading");

    container.innerHTML = "";
    loading.style.display = "block";
    loading.textContent = "Loading characters...";

    try {

        const response = await fetch(
            "https://rickandmortyapi.com/api/character"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch characters");
        }

        const data = await response.json();

        const characters = data.results;

        characters.forEach(character => {

            const card = document.createElement("div");

            card.innerHTML = `
                <img src="${character.image}" alt="${character.name}">
                <h2>${character.name}</h2>
                <p>Status: ${character.status}</p>
                <p>Species: ${character.species}</p>
            `;

            container.appendChild(card);

        });

        loading.style.display = "none";

    } catch (error) {

        loading.textContent = "Something went wrong! Please try again.";

        console.error("Error:", error);

    }
}

getCharacters();

