
document.getElementById("button").onclick = async function () {
    const query = document.getElementById("searchbar").value.trim();
    if (!query || query=="") return;
   

    const api = `https://api.github.com/search/users?q=${query}`;
    const response = await fetch(api);
    const data = await response.json();

    const results = document.getElementById("results");
    results.innerHTML = "";

    data.items.forEach(user => {
        results.innerHTML += `
            <div>
                <img src="${user.avatar_url}" width="100">
                <p>${user.login}</p>
                <a href="${user.html_url}" target="_blank">Profile</a>
            </div>
        `;
    });
};

