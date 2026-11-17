const jobTitle = document.querySelector("#job-title");
const jobDescription = document.querySelector("#job-description");
const jobSections = {
  job_responsibilities: document.querySelector("#job-responsibilities"),
  job_requirements: document.querySelector("#job-requirements"),
  job_qualities: document.querySelector("#job-qualities"),
  job_benefits: document.querySelector("#job-benefits"),
};
const jobError = document.querySelector("#job-error");
const jobContent = document.querySelector("#job-content");
const applyLink = document.querySelector("#apply-link");
const applyDialog = document.querySelector("#apply-dialog");
const applyDialogClose = document.querySelector("#apply-dialog-close");

document.querySelector("#current-year").textContent = new Date().getFullYear();

applyLink.addEventListener("click", () => applyDialog.showModal());
applyDialogClose.addEventListener("click", () => applyDialog.close());
applyDialog.addEventListener("close", () => applyLink.focus());

function renderList(list, items) {
  list.replaceChildren(...items.map((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    return listItem;
  }));
}

async function loadJob() {
  const jobId = new URLSearchParams(window.location.search).get("id");
  if (!jobId) {
    jobContent.hidden = true;
    jobError.hidden = false;
    return;
  }

  try {
    const response = await fetch("jobs.json");
    if (!response.ok) {
      throw new Error(`Could not load jobs.json (${response.status})`);
    }

    const jobs = await response.json();
    const job = jobs.find((item) => item.job_id === jobId);
    if (!job) {
      jobContent.hidden = true;
      jobError.hidden = false;
      return;
    }
    if (typeof job.job_salary !== "string" || typeof job.job_schedule !== "string") {
      throw new Error(`Job "${jobId}" has invalid summary data`);
    }

    jobTitle.textContent = job.job_title;
    jobDescription.textContent = job.job_description;
    document.querySelector("#job-salary").textContent = job.job_salary;
    document.querySelector("#job-schedule").textContent = job.job_schedule;
    document.title = `${job.job_title} — Mitsutogia`;
    Object.entries(jobSections).forEach(([key, list]) => {
      const items = job[key];
      if (!Array.isArray(items) || !items.every((item) => typeof item === "string")) {
        throw new Error(`Job "${jobId}" has invalid ${key} data`);
      }
      renderList(list, items);
    });

    jobContent.hidden = false;
  } catch (error) {
    console.error("Unable to display job details:", error);
    jobContent.hidden = true;
    jobError.textContent = "Không thể tải thông tin tuyển dụng lúc này. Vui lòng thử lại sau.";
    jobError.hidden = false;
  }
}

loadJob();
