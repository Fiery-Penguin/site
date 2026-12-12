const links = [
  ["index.html", "Home"],
  ["projects.html", "Projects"],
  ["https://fierypenguin.bandcamp.com/", "Music"],
  ["blog.html", "Blog"],
  ["cookbook.html", "Cookbook"],
];

const current = location.pathname.split("/").pop() || "index.html";

let html = "";

for (const [href, label] of links) {
  const active = href === current ? ' class="active"' : "";
  html += `<a href="${href}"${active}>${label}</a>`;
}

document.querySelector(".topnav").innerHTML = html;
