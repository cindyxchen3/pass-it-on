const listings = [
  { title: "Summer Program Assistant", organization: "Google Creative Lab", type: "Internship", deadline: "Jan 24", location: "Remote", link: "https://www.google.com/about/careers/applications/" },
  { title: "Climate Innovation Fellowship", organization: "Terra Foundation", type: "Fellowship", deadline: "Feb 2", location: "San Francisco", link: "https://www.terrafoundation.org/" },
  { title: "Undergraduate AI Research", organization: "Stanford HAI", type: "Research", deadline: "Rolling", location: "Stanford, CA", link: "https://hai.stanford.edu/" },
  { title: "Venture Scout Summer Internship", organization: "Sequoia Capital", type: "Internship", deadline: "Jan 30", location: "Menlo Park", link: "https://www.sequoiacap.com/" },
  { title: "Public Interest Tech Fellowship", organization: "Blue Ridge Labs", type: "Fellowship", deadline: "Feb 12", location: "New York", link: "https://labs.robinhood.org/" },
  { title: "Materials Science Research", organization: "SLAC National Lab", type: "Research", deadline: "Rolling", location: "Menlo Park", link: "https://slac.stanford.edu/" },
  { title: "Product Strategy Internship", organization: "Notion", type: "Internship", deadline: "Feb 5", location: "San Francisco", link: "https://www.notion.com/careers" },
  { title: "Urban Futures Fellowship", organization: "SPUR", type: "Fellowship", deadline: "Feb 18", location: "Bay Area", link: "https://www.spur.org/" },
  { title: "Robotics Research Assistant", organization: "Stanford AI Lab", type: "Research", deadline: "Rolling", location: "Stanford, CA", link: "https://ai.stanford.edu/" }
];

let activeFilter = "All";
let visibleCount = 6;
const grid = document.getElementById("listingGrid");
const searchInput = document.getElementById("searchInput");

function renderListings() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = listings.filter(item => {
    const matchesFilter = activeFilter === "All" || item.type === activeFilter;
    const matchesSearch = !query || `${item.title} ${item.organization} ${item.location}`.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });
  grid.innerHTML = filtered.slice(0, visibleCount).map((item, index) => `
    <article class="listing" data-index="${index}">
      <div class="listing-top">
        <span class="type-tag">${item.type}</span>
        <span class="deadline">Due ${item.deadline}</span>
      </div>
      <h3>${escapeHtml(item.title)}</h3>
      <div class="organization">${escapeHtml(item.organization)}</div>
      <div class="listing-bottom">
        <span class="location">◎ ${escapeHtml(item.location)}</span>
        <button class="details" type="button" data-link="${item.link}">View opportunity <span>→</span></button>
      </div>
    </article>
  `).join("");
  document.getElementById("loadMore").style.display = filtered.length > visibleCount ? "block" : "none";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[char]));
}

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest(".filter");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  activeFilter = button.dataset.filter;
  renderListings();
});

searchInput.addEventListener("input", renderListings);
document.getElementById("loadMore").addEventListener("click", () => { visibleCount += 3; renderListings(); });
grid.addEventListener("click", event => {
  const button = event.target.closest(".details");
  if (button) window.open(button.dataset.link, "_blank", "noopener,noreferrer");
});

function openModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
["openPost", "heroPost"].forEach(id => document.getElementById(id).addEventListener("click", () => openModal("postModal")));
["howItWorks", "footerHow"].forEach(id => document.getElementById(id).addEventListener("click", () => openModal("howModal")));
document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
  backdrop.addEventListener("click", event => { if (event.target === backdrop) closeModal(backdrop.id); });
});
document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => closeModal(button.dataset.close)));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") document.querySelectorAll(".modal-backdrop.open").forEach(modal => closeModal(modal.id));
});

document.getElementById("postForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  listings.unshift({
    title: data.get("title"),
    organization: data.get("organization"),
    type: data.get("type"),
    deadline: "New",
    location: "See application",
    link: data.get("link")
  });
  event.currentTarget.reset();
  closeModal("postModal");
  activeFilter = "All";
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item.dataset.filter === "All"));
  visibleCount = Math.max(visibleCount, 6);
  renderListings();
  showToast("Opportunity posted successfully");
});

document.getElementById("privacy").addEventListener("click", () => showToast("One anonymous cookie is used; no account required."));
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

renderListings();
