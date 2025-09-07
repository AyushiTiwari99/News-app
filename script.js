const apiKey = '730ee82c0433b45fa66df64167f386d9';
const url = `https://api.mediastack.com/v1/news?access_key=${apiKey}&languages=en`;

fetch(url)
  .then(res => res.json())
  .then(data => {
    console.log(data);
    const articles = data.data;
    const newsContainer = document.getElementById("news");

     if (!articles || articles.length === 0) {
      newsContainer.innerHTML = "<p>No news available right now.</p>";
      return;
    }

    newsContainer.innerHTML = ""; // clear before rendering

    articles.forEach(article => {
      // Create a card for each article
      const card = document.createElement("div");
      card.classList.add("news-card");

      card.innerHTML = `
        <img src="${article.image || 'https://via.placeholder.com/150'}" alt="News Image" />
        <h3>${article.title}</h3>
        <p>${article.description || ""}</p>
        <a href="${article.url}" target="_blank">Read more</a>
      `;

      newsContainer.appendChild(card);
    });
  })
  .catch(err => {
    console.error("Error fetching news:", err);
  });
