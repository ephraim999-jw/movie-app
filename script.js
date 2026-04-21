const movies = [
    {
        title: "Avengers",
        year: 2012,
        description: "Superheroes save the world"
    },
    {
        title: "Titanic",
        year: 1997,
        description: "Love story on a sinking ship"
    },
    {
        title: "Avatar",
        year: 2009,
        description: "Humans vs aliens on Pandora"
    }
];

function searchMovie() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const resultDiv = document.getElementById("result");

    let found = false;

    for (let i = 0; i < movies.length; i++) {
        if (movies[i].title.toLowerCase() === input) {
            resultDiv.innerHTML = `
                <h2>${movies[i].title}</h2>
                <p>Year: ${movies[i].year}</p>
                <p>${movies[i].description}</p>
            `;
            found = true;
            break;
        }
    }

    if (!found) {
        resultDiv.innerHTML = "<p>❌ Movie not found</p>";
    }
}