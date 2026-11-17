const jobList = document.querySelector("#job-list");
const searchInput = document.querySelector("#job-search");
const noResults = document.querySelector("#no-results");
const jobsError = document.querySelector("#jobs-error");

document.querySelector("#current-year").textContent = new Date().getFullYear();

function renderJobs(jobs, query = "") {
  const searchTerm = query.trim().toLocaleLowerCase();
  const matchingJobs = jobs.filter((job) =>
    `${job.job_title} ${job.job_description}`.toLocaleLowerCase().includes(searchTerm),
  );

  jobList.replaceChildren();
  noResults.hidden = matchingJobs.length > 0;

  matchingJobs.forEach((job) => {
    const row = document.createElement("article");
    row.className = "job-row";

    const details = document.createElement("div");
    const title = document.createElement("h3");
    const titleLink = document.createElement("a");
    titleLink.href = `job.html?id=${encodeURIComponent(job.job_id)}`;
    titleLink.textContent = job.job_title;
    title.append(titleLink);
    const description = document.createElement("p");
    description.textContent = job.job_description;
    details.append(title, description);

    const applyLink = document.createElement("a");
    applyLink.className = "job-link";
    applyLink.href = `job.html?id=${encodeURIComponent(job.job_id)}`;
    applyLink.setAttribute("aria-label", `Xem chi tiết vị trí ${job.job_title}`);
    applyLink.textContent = "↗";

    row.append(details, applyLink);
    jobList.append(row);
  });
}

async function loadJobs() {
  try {
    const response = await fetch("jobs.json");
    if (!response.ok) {
      throw new Error(`Could not load jobs.json (${response.status})`);
    }

    const jobs = await response.json();
    if (!Array.isArray(jobs) || !jobs.every((job) =>
      job && typeof job.job_id === "string" &&
      typeof job.job_title === "string" && typeof job.job_description === "string",
    )) {
      throw new Error("jobs.json must be an array of jobs with an ID, title, and description");
    }

    searchInput.addEventListener("input", () => renderJobs(jobs, searchInput.value));
    renderJobs(jobs);
  } catch (error) {
    console.error("Unable to display open roles:", error);
    jobList.replaceChildren();
    jobsError.hidden = false;
  }
}

loadJobs();
