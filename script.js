function base64ToUtf8(str) {
   return decodeURIComponent(escape(atob(str)));
}

async function fetchAndDisplayRSS() {
   try {
      const response = await fetch('/RSS/rs.xml');
      const data = await response.text();

      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(data, "text/xml");
      const parseError = xmlDoc.querySelector("parsererror");
      if (parseError) {
         throw new Error("Invalid XML: " + parseError.textContent);
      }
      const source = xmlDoc.querySelector("title")?.textContent || "No Source";
      const items = xmlDoc.querySelectorAll("item");
      const feedContainer = document.getElementById("rss-feed");

      items.forEach((item) => {
         const title = item.querySelector("title")?.textContent || "No title";
         const channel = item.querySelector("channel")?.textContent || "No Sources";
         const link = item.querySelector("link")?.textContent || "#";
         const description = item.querySelector("description")?.textContent || "No description";
         const pubDate = item.querySelector("pubDate")?.textContent || "No Date Found";

         feedContainer.innerHTML += `
        <div class="feed-item">
          <p class="feed-channel">${source}<span class="feed-date">${pubDate}</span></p>
          <a class="feed-title" href="${link}">${title}</a>
          <div class="feed-description">${description}</div>
        </div>
      `;
      });
   } catch (error) {
      console.error("Error fetching RSS feed:", error);
      document.getElementById("rss-feed").innerHTML = `<p>Error loading feed: ${error.message}</p>`;
   }
}

fetchAndDisplayRSS();
