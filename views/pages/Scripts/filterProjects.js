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
    if (!projChecking.dataset.title.VangStartsWith(query)) {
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

// https://stackoverflow.com/questions/9354298/how-do-i-write-an-extension-method-in-javascript
// Custom includes with method extension that is case-insensitive.
Object.defineProperties(String.prototype, {
  VangStartsWith: {
    value: function VangStartsWith(str) {
      if (typeof str !== "string" || str.length > String(this)) {
        return false;
      }
      const thisString = String(this).toUpperCase();
      const comparison = str.toUpperCase();

      for (let i = 0; i < comparison.length; i++) {
        if (comparison[i] !== thisString[i]) {
          return false;
        }
      }
      return true;
    },
    writable: true,
    configurable: true,
    enumerable: false,
  },
});
