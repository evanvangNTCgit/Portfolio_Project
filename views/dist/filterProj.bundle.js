/******/ (() => { // webpackBootstrap
// Buttons used on page.
const reloadButton = document.getElementById("reloadProjects");
const filterButton = document.getElementById("projectFilterButton");

// Input section
const searchQueryInput = document.getElementById("projectFilterInput");

filterButton.addEventListener("click", () => {
  if (searchQueryInput.value === "") return;

  const query = searchQueryInput.value;

  // Grab all of the projects.
  // Than hide the ones whos title does not match query.
  const projects = document.getElementsByClassName("projectListItem");
  for (let i = 0; i < projects.length; i++) {
    const projChecking = projects[i];
    if (!projChecking.id.includes(query)) {
      projChecking.classList.add("hidden");
    } else {
      projChecking.classList.remove("hidden");
    }
  }
});

reloadButton.addEventListener("click", () => {
  const projects = document.getElementsByClassName("projectListItem");
  for (let i = 0; i < projects.length; i++) {
    projects[i].classList.remove("hidden");
  }

  searchQueryInput.value = "";
});

/******/ })()
;