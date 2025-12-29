const apiKey = "339539a21ff94918ac67e5f00bd9999e"; // 🔑 Replace with your NewsAPI.org key
const newsContainer = document.getElementById("newsContainer");
const searchInput = document.getElementById("searchInput");

// Fetch news based on query
async function fetchNews(query = "technology") {
  const url = `https://newsapi.org/v2/everything?q=${query}&language=en&pageSize=9&apiKey=${apiKey}`;
  try {
    const res = await fetch(url);
    const data = await res.json();

    newsContainer.innerHTML = "";

    if (data.articles.length === 0) {
      newsContainer.innerHTML = "<h2>No news found 😕</h2>";
      return;
    }

    data.articles.forEach((article) => {
      const card = document.createElement("div");
      card.classList.add("news-card");
      card.innerHTML = `
        <img src="${article.urlToImage || 'https://via.placeholder.com/400x200'}" alt="news-image">
        <div class="news-content">
          <h2>${article.title}</h2>
          <p>${article.description || "No description available."}</p>
          <a href="${article.url}" target="_blank">Read Full Article</a>
        </div>
      `;
      newsContainer.appendChild(card);
    });
  } catch (error) {
    newsContainer.innerHTML = `<h2>Error loading news. Please try again later.</h2>`;
  }
}

// Search event
searchInput.addEventListener("input", (e) => {
  if (searchInput.value.trim() !== "") {
    fetchNews(searchInput.value.trim());
  }
});

// Default news on load
fetchNews();
