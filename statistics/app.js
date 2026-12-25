const fields = {
  commits: "commits",
  contributors: "contributors",
  stars: "stars",
  forks: "forks",
  "open-issues": "open_issues",
  "closed-issues": "closed_issues",
  "open-prs": "open_pull_requests",
  "closed-prs": "closed_pull_requests",
};

const number = new Intl.NumberFormat("uz-UZ");

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = number.format(Number(value) || 0);
}

async function loadStats() {
  const status = document.getElementById("status");
  const stats = document.getElementById("stats");
  try {
    const response = await fetch("../stats.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Statistika fayli topilmadi.");
    const data = await response.json();
    if (!data || typeof data !== "object" || !data.repository) {
      throw new Error("Statistika formati noto‘g‘ri.");
    }

    Object.entries(fields).forEach(([id, key]) => setText(id, data.repository[key]));
    const repositoryLink = document.getElementById("repository-link");
    if (repositoryLink && typeof data.repository.url === "string") {
      repositoryLink.href = data.repository.url;
    }
    const updated = document.getElementById("updated");
    if (updated && typeof data.updated_at === "string") {
      const date = new Date(data.updated_at);
      updated.textContent = `Yangilanish: ${Number.isNaN(date.getTime()) ? data.updated_at : date.toLocaleString("uz-UZ")}`;
    }
    status.hidden = true;
    stats.hidden = false;
  } catch (error) {
    status.textContent = error instanceof Error ? error.message : "Statistika yuklanmadi.";
  }
}

loadStats();
