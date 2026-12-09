let currentTab = 0; // Current tab is set to be the first tab (0)
showTab(currentTab); // Display the current tab

function showTab(n) {
  // This function will display the specified tab of the form ...
  const x = document.getElementsByClassName("tab");
  x[n].style.display = "block";
  // ... and fix the Previous/Next buttons:
  if (n == 0) {
    document.getElementById("prevBtn").style.display = "none";
  } else {
    document.getElementById("prevBtn").style.display = "inline";
  }
  // If at the final step in multi-step form...
  if (n == x.length - 1) {
    document.getElementById("nextBtn").innerHTML = "Submit";
  } else {
    document.getElementById("nextBtn").innerHTML = "Next";
  }
  // ... and run a function that displays the correct step indicator:
  fixStepIndicator(n);
}

function nextPrev(n) {
  // This function will figure out which tab to display
  const x = document.getElementsByClassName("tab");
  // Exit the function if any field in the current tab is invalid:
  if (n == 1 && !validateForm()) return false;
  // Hide the current tab:
  x[currentTab].style.display = "none";
  // Increase or decrease the current tab by 1:
  currentTab = currentTab + n;
  // if you have reached the end of the form... :
  if (currentTab >= x.length) {
    //...the form gets submitted:

    document.getElementById("regForm").submit();
    return false;
  }
  // Otherwise, display the correct tab:
  showTab(currentTab);
}

function validateForm() {
  // This function deals with validation of the form fields
  let x,
    y,
    i,
    valid = true;
  x = document.getElementsByClassName("tab");

  // Code to tun if tab is on workoutpricing Tab
  if (currentTab + 1 < x.length && x[currentTab + 1].id === "workoutPricing") {
    priceWorkout();
  }

  // Run a special check for muscle groups tab.
  if (x[currentTab].id === "muscle_groupsTab") {
    y = x[currentTab].getElementsByTagName("input");

    let valid = false;
    for (let i = 0; i < y.length; i++) {
      if (y[i].checked) {
        valid = true;
        break;
      }
    }

    if (!valid) {
      console.log("non checked all should go red.");
      for (let i = 0; i < y.length; i++) {
        y[i].parentElement.parentElement.classList.add("vangInvalid");
      }
    } else {
      for (let i = 0; i < y.length; i++) {
        y[i].parentElement.parentElement.classList.remove("vangInvalid");
      }
      document.getElementsByClassName("step")[currentTab].className +=
        " finish";
    }
  }

  // Need to specially check if time is valid:
  if (x[currentTab].id === "dateTimeTab") {
    // User forced to pick a valid date, can just 'un red' if not null.
    const date = document.getElementById("date");
    console.log(date.value);
    if (date.value === "") {
      date.classList.add("invalid");
    } else {
      date.classList.remove("invalid");
    }

    const lowerLimit = "09:00";
    const upperLimit = "16:00";

    const timer = document.getElementById("time");
    const timerValue = timer.value;
    if (timerValue < lowerLimit || timerValue > upperLimit) {
      timer.classList.add("vangInvalid");
      valid = false;
    } else {
      timer.classList.remove("vangInvalid");
    }

    document.getElementsByClassName("step")[currentTab].className += " finish";
  }

  y = x[currentTab].getElementsByTagName("input");
  // A loop that checks every input field in the current tab:
  for (i = 0; i < y.length; i++) {
    // If a field is empty...
    if (y[i].value == "") {
      // add an "invalid" class to the field:
      y[i].className += " invalid";
      // and set the current valid status to false:
      valid = false;
    }
  }
  // If the valid status is true, mark the step as finished and valid:
  if (valid) {
    document.getElementsByClassName("step")[currentTab].className += " finish";
  }
  return valid; // return the valid status
}

function fixStepIndicator(n) {
  // This function removes the "active" class of all steps...
  var i,
    x = document.getElementsByClassName("step");
  for (i = 0; i < x.length; i++) {
    x[i].className = x[i].className.replace(" active", "");
  }
  //... and adds the "active" class to the current step:
  x[n].className += " active";
}

const priceWorkout = () => {
  // Get the muscle groups selected to workout by the user...
  const muscleGroups = document.querySelectorAll('input[name="muscle_groups"]');
  const selectedMuscleGroups = [];
  muscleGroups.forEach((muscleGroup) => {
    if (muscleGroup.checked) {
      selectedMuscleGroups.push(muscleGroup.value);
    }
  });
  // get the duration of workout selected by the user.
  const duration = document.getElementById("workoutDuration").value;

  const price = workoutPricer(muscleGroups, duration);

  const timerValue =  document.getElementById("time").value;
  const workoutPricePara = document.getElementById("workoutPricePara");
  workoutPricePara.textContent = `
  Your total price of the workout would be: $${price},
  and would occur on the date:
  ${document.getElementById("date").value} at ${militaryTimeToStandard(timerValue)}.
  Please submit to confirm the workout.
`;
};

document.addEventListener("DOMContentLoaded", () => {
  const dp = document.getElementById("date");
  const date = new Date();
  date.setDate(date.getDate() + 7); // Add 7 days for earliest time a user can book a workout.
  const dateFormat = date.toISOString().split("T")[0];
  dp.setAttribute("min", dateFormat);
});

/**
 * Prices a workout accordingly to the muscle groups worked and the duration.
 * @param {Array} muscleGroups Array of muscle groups being worked.
 * @param {Number} duration duration of the workout in minutes 45,60,75
 * @returns Price of a workout
 */
const workoutPricer = (muscleGroups, duration) => {
  // Every 30 minutes adds $20 to the session.
  // Each muscle group adds $10 to the session.
  const hourly = duration * 10;
  const muscleGroupsAddition = muscleGroups.length * 10;
  return hourly + muscleGroupsAddition;
};

/**
 * Converts military time to standard (24 -> 12)
 * @param {string} milTime
 */
const militaryTimeToStandard = (milTime) => {
  const parts = milTime.split(":");
  let hours = parseInt(parts[0]);
  const minutes = parts[1];

  if (hours > 12) {
    hours -= 12;
  }

  const ampm = hours < 12 ? "AM" : "PM";

  return `${hours}:${minutes} ${ampm}`;
};
