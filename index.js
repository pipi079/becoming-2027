
document.addEventListener("DOMContentLoaded", function () {

  console.log("BECOMING 2027 is ready!");

  // =========================================
  // STORAGE KEYS
  // KEEP THESE ORIGINAL KEYS
  // =========================================

  const STORAGE_KEY = "becomingResolutions";
  const ACHIEVEMENTS_KEY = "becomingAchievements";
  const LITTLE_WINS_KEY = "becomingLittleWins";
  const REFLECTIONS_KEY = "becomingMonthlyReflections";
  const JOURNAL_KEY = "becomingDailyJournal";
const PROFILE_KEY = "becomingUserProfile";

  // =========================================
  // IN-PAGE NOTIFICATIONS
  // =========================================

  function showToast(message) {

    let toast = document.getElementById("app-toast");

    if (!toast) {

      toast = document.createElement("div");

      toast.id = "app-toast";
      toast.className = "app-toast";

      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");

      document.body.appendChild(toast);

    }

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(window.becomingToastTimer);

    window.becomingToastTimer = setTimeout(function () {

      toast.classList.remove("show");

    }, 3000);

  }


  // =========================================
  // MONTHS
  // =========================================

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];


  // =========================================
  // LOAD DATA
  // =========================================

  function loadData(key) {

    try {

      const savedData = localStorage.getItem(key);

      if (savedData === null) {
        return [];
      }

      const parsedData = JSON.parse(savedData);

      return Array.isArray(parsedData) ? parsedData : [];

    } catch (error) {

      console.error("Could not load " + key, error);

      return [];

    }

  }


  let resolutions = loadData(STORAGE_KEY);

  let achievements = loadData(ACHIEVEMENTS_KEY);

  let littleWins = loadData(LITTLE_WINS_KEY);

  let reflections = loadData(REFLECTIONS_KEY);

  let journalEntries = loadData(JOURNAL_KEY);


  // =========================================
  // SAVE DATA
  // =========================================

  function saveResolutions() {

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(resolutions)
    );

  }


  function saveAchievements() {

    localStorage.setItem(
      ACHIEVEMENTS_KEY,
      JSON.stringify(achievements)
    );

  }


  function saveLittleWins() {

    localStorage.setItem(
      LITTLE_WINS_KEY,
      JSON.stringify(littleWins)
    );

  }


  function saveReflections() {

    localStorage.setItem(
      REFLECTIONS_KEY,
      JSON.stringify(reflections)
    );

  }


  function saveJournalEntries() {

    localStorage.setItem(
      JOURNAL_KEY,
      JSON.stringify(journalEntries)
    );

  }


  // =========================================
  // HTML ELEMENTS
  // =========================================

  const resolutionForm = document.getElementById("resolution-form");
  const resolutionList = document.getElementById("resolution-list");

  const checkinForm = document.getElementById("checkin-form");
  const checkinList = document.getElementById("checkin-list");

  const achievementList = document.getElementById("achievement-list");

  const littleWinForm = document.getElementById("little-win-form");
  const littleWinsList = document.getElementById("little-wins-list");

  const reflectionForm = document.getElementById("reflection-form");
  const reflectionList = document.getElementById("reflection-list");

  const checkinResolution = document.getElementById("checkin-resolution");

  const checkinMonth = document.getElementById("checkin-month");

  const reflectionMonth = document.getElementById("reflection-month");

  const resolutionSearch = document.getElementById("resolution-search");

  const categoryFilter = document.getElementById("category-filter");

  const clearFilters = document.getElementById("clear-filters");

  const filterCount = document.getElementById("filter-count");
// =========================================
// PERSONAL PROFILE
// =========================================

const profileSetup = document.getElementById("profile-setup");
const profileForm = document.getElementById("profile-form");
const profileNameInput = document.getElementById("profile-name");
const editProfileButton = document.getElementById("edit-profile");

// GET SAVED USER NAME

function getUserName() {
  try {
    const profile = JSON.parse(localStorage.getItem(PROFILE_KEY));

    return profile && typeof profile.name === "string"
      ? profile.name.trim()
      : "";

  } catch (error) {
    return "";
  }
}

// OPEN PROFILE WINDOW

function openProfileSetup() {
  if (!profileSetup || !profileNameInput) return;

  profileNameInput.value = getUserName();
  profileSetup.hidden = false;
  profileNameInput.focus();
}

// CLOSE PROFILE WINDOW

function closeProfileSetup() {
  if (profileSetup) {
    profileSetup.hidden = true;
  }
}

// SAVE USER NAME

function saveUserProfile(event) {
  event.preventDefault();

  const name = profileNameInput.value.trim();

  if (!name) {
    showToast("Please enter your preferred name.");
    return;
  }

  localStorage.setItem(
    PROFILE_KEY,
    JSON.stringify({ name: name })
  );

  closeProfileSetup();
  updateWelcome();

  showToast("Your profile has been updated!");
}

// PROFILE FORM EVENT

if (profileForm) {
  profileForm.addEventListener("submit", saveUserProfile);
}

// EDIT NAME BUTTON

if (editProfileButton) {
  editProfileButton.addEventListener("click", openProfileSetup);
}

// FIRST-TIME PROFILE SETUP

function initialiseProfile() {
  if (!getUserName()) {
    openProfileSetup();
  }
}

  // =========================================
  // ESCAPE HTML
  // =========================================

  function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, function (character) {

      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      };

      return entities[character];

    });

  }


  // =========================================
  // MONTH OPTIONS
  // =========================================

  function populateMonths() {

    if (checkinMonth) {

      checkinMonth.innerHTML =
        '<option value="">Select a month</option>';

    }

    if (reflectionMonth) {

      reflectionMonth.innerHTML =
        '<option value="">Choose a month</option>';

    }

    months.forEach(function (month) {

      if (checkinMonth) {

        const option1 = document.createElement("option");

        option1.value = month;
        option1.textContent = month;

        checkinMonth.appendChild(option1);

      }

      if (reflectionMonth) {

        const option2 = document.createElement("option");

        option2.value = month;
        option2.textContent = month;

        reflectionMonth.appendChild(option2);

      }

    });

  }


  // =========================================
  // UPDATE DASHBOARD
  // =========================================

  function updateDashboard() {

    const total = resolutions.length;

    const completed = resolutions.filter(function (resolution) {

      return resolution.status === "Done";

    }).length;


    const onTrack = resolutions.filter(function (resolution) {

      return resolution.status === "On Track";

    }).length;


    const offTrack = resolutions.filter(function (resolution) {

      return resolution.status === "Off Track";

    }).length;


    const progress = total > 0
      ? Math.round((completed / total) * 100)
      : 0;


    const totalElement =
      document.getElementById("total-resolutions");

    const resolutionCount =
      document.getElementById("resolution-count");

    const completedElement =
      document.getElementById("completed");

    const onTrackElement =
      document.getElementById("on-track");

    const offTrackElement =
      document.getElementById("off-track");

    const overallProgress =
      document.getElementById("overall-progress");

    const progressBar =
      document.getElementById("progress-fill");


    if (totalElement) {

      totalElement.textContent = total;

    }

    if (resolutionCount) {

      resolutionCount.textContent =
        total + (total === 1 ? " resolution" : " resolutions");

    }

    if (completedElement) {

      completedElement.textContent = completed;

    }

    if (onTrackElement) {

      onTrackElement.textContent = onTrack;

    }

    if (offTrackElement) {

      offTrackElement.textContent = offTrack;

    }

    if (overallProgress) {

      overallProgress.textContent = progress + "%";

    }

    if (progressBar) {

      progressBar.style.width = progress + "%";

    }

  }


  // =========================================
  // RESOLUTION DROPDOWN
  // =========================================

  function updateResolutionDropdown() {

    if (!checkinResolution) return;

    checkinResolution.innerHTML =
      '<option value="">Select a resolution</option>';

    resolutions.forEach(function (resolution) {

      const option = document.createElement("option");

      option.value = resolution.id;

      option.textContent = resolution.title;

      checkinResolution.appendChild(option);

    });

  }


  // =========================================
  // DISPLAY RESOLUTIONS
  // =========================================

  function displayResolutions() {

    if (!resolutionList) return;

    resolutionList.innerHTML = "";

    const searchTerm = resolutionSearch
      ? resolutionSearch.value.trim().toLowerCase()
      : "";

    const selectedCategory = categoryFilter
      ? categoryFilter.value
      : "";


    const filteredResolutions = resolutions.filter(function (resolution) {

      const title = String(resolution.title || "").toLowerCase();

      const category = String(resolution.category || "").toLowerCase();

      const why = String(resolution.why || "").toLowerCase();

      const status = String(resolution.status || "").toLowerCase();


      const matchesSearch =
        title.includes(searchTerm) ||
        category.includes(searchTerm) ||
        why.includes(searchTerm) ||
        status.includes(searchTerm);


      const matchesCategory =
        selectedCategory === "" ||
        selectedCategory === "All" ||
        resolution.category === selectedCategory;


      return matchesSearch && matchesCategory;

    });


    if (filterCount) {

      filterCount.textContent =
        "Showing " + filteredResolutions.length +
        " of " + resolutions.length + " resolutions";

    }


    if (filteredResolutions.length === 0) {

      resolutionList.innerHTML =
        resolutions.length === 0

          ? '<p class="empty-message">Your journey starts with one small step. Add your first resolution above.</p>'

          : '<p class="empty-message">No resolutions found. Try another search or category.</p>';

      return;

    }


    filteredResolutions.forEach(function (resolution) {

      const card = document.createElement("div");

      card.className = "resolution-card";


      const statusClass =
        resolution.status === "Done"

          ? "done"

          : resolution.status === "Off Track"

            ? "off-track"

            : "";


      card.innerHTML = `

        <span class="category">
          ${escapeHTML(resolution.category)}
        </span>

        <span class="status ${statusClass}">
          ${escapeHTML(resolution.status || "On Track")}
        </span>

        <h3>${escapeHTML(resolution.title)}</h3>

        <p>${escapeHTML(resolution.why || "")}</p>

        <div class="card-actions">

          <button type="button" class="secondary-button edit-button">
            Edit
          </button>

          <button type="button" class="delete-button delete-resolution">
            Delete
          </button>

        </div>

      `;


      card.querySelector(".edit-button").addEventListener("click", function () {

        editResolution(resolution.id);

      });


      card.querySelector(".delete-resolution").addEventListener("click", function () {

        deleteResolution(resolution.id);

      });


      resolutionList.appendChild(card);

    });

  }


  // =========================================
  // SEARCH AND FILTER
  // =========================================

  if (resolutionSearch) {

    resolutionSearch.addEventListener("input", displayResolutions);

  }


  if (categoryFilter) {

    categoryFilter.addEventListener("change", displayResolutions);

  }


  if (clearFilters) {

    clearFilters.addEventListener("click", function () {

      if (resolutionSearch) {
        resolutionSearch.value = "";
      }

      if (categoryFilter) {
        categoryFilter.value = "";
      }

      displayResolutions();

    });

  }


  // =========================================
  // ADD RESOLUTION
  // =========================================

  if (resolutionForm) {

    resolutionForm.addEventListener("submit", function (event) {

      event.preventDefault();


      const title =
        document.getElementById("resolution-title").value.trim();

      const category =
        document.getElementById("resolution-category").value;

      const why =
        document.getElementById("resolution-why").value.trim();


      if (!title || !category || !why) {

        showToast("Please complete all fields.");

        return;

      }


      const newResolution = {

        id: Date.now(),

        title: title,

        category: category,

        why: why,

        status: "On Track",

        checkIns: []

      };


      resolutions.push(newResolution);

      saveResolutions();

      resolutionForm.reset();

      refreshApp();

      showToast("Your resolution has been added!");

    });

  }


  // =========================================
  // EDIT RESOLUTION
  // =========================================

  function editResolution(id) {

    const resolution = resolutions.find(function (item) {

      return item.id === id;

    });


    if (!resolution) return;


    const newTitle = prompt(
      "Edit your resolution:",
      resolution.title
    );


    if (newTitle === null) return;


    if (!newTitle.trim()) {

      showToast("Your resolution needs a title.");

      return;

    }


    const newWhy = prompt(
      "Why does this matter to you?",
      resolution.why || ""
    );


    if (newWhy === null) return;


    resolution.title = newTitle.trim();

    resolution.why = newWhy.trim();


    // Update the achievement title if one exists

    achievements.forEach(function (achievement) {

      if (achievement.resolutionId === resolution.id) {

        achievement.title = resolution.title;

        achievement.why = resolution.why;

      }

    });


    saveResolutions();

    saveAchievements();

    refreshApp();

    showToast("Your resolution has been updated!");

  }


  // =========================================
  // DELETE RESOLUTION
  // =========================================

  function deleteResolution(id) {

    const confirmed = confirm(
      "Are you sure you want to delete this resolution?"
    );


    if (!confirmed) return;


    resolutions = resolutions.filter(function (resolution) {

      return resolution.id !== id;

    });


    saveResolutions();

    refreshApp();

    showToast("Resolution deleted.");

  }


  // =========================================
  // MONTHLY CHECK-IN
  // =========================================

  if (checkinForm) {

    checkinForm.addEventListener("submit", function (event) {

      event.preventDefault();


      const resolutionId = Number(checkinResolution.value);

      const month = checkinMonth.value;

      const status =
        document.getElementById("checkin-status").value;

      const note =
        document.getElementById("checkin-note").value.trim();


      const resolution = resolutions.find(function (item) {

        return item.id === resolutionId;

      });


      if (!resolution || !month || !status) {

        showToast("Please complete the check-in details.");

        return;

      }


      if (!Array.isArray(resolution.checkIns)) {

        resolution.checkIns = [];

      }


      const existingCheckin = resolution.checkIns.find(function (item) {

        return item.month === month;

      });


      const checkin = {

        id: existingCheckin ? existingCheckin.id : Date.now(),

        month: month,

        status: status,

        note: note,

        date: new Date().toISOString()

      };


      if (existingCheckin) {

        Object.assign(existingCheckin, checkin);

      } else {

        resolution.checkIns.push(checkin);

      }


      resolution.status = status;


      // CREATE ACHIEVEMENT WHEN COMPLETED

      if (status === "Done") {

        const alreadyExists = achievements.some(function (achievement) {

          return achievement.resolutionId === resolution.id;

        });


        if (!alreadyExists) {

          achievements.push({

            id: Date.now(),

            resolutionId: resolution.id,

            title: resolution.title,

            category: resolution.category,

            why: resolution.why,

            completedDate: new Date().toISOString()

          });

          saveAchievements();

        }

      }


      saveResolutions();

      checkinForm.reset();

      refreshApp();

      showToast("Your monthly check-in has been saved!");

    });

  }


  // =========================================
  // DISPLAY CHECK-INS
  // =========================================

  function displayCheckins() {

    if (!checkinList) return;

    checkinList.innerHTML = "";

    let allCheckins = [];


    resolutions.forEach(function (resolution) {

      if (!Array.isArray(resolution.checkIns)) return;


      resolution.checkIns.forEach(function (checkin) {

        allCheckins.push({

          ...checkin,

          resolutionTitle: resolution.title

        });

      });

    });


    if (allCheckins.length === 0) {

      checkinList.innerHTML =
        '<p class="empty-message">Your monthly check-ins will appear here.</p>';

      return;

    }


    allCheckins.sort(function (a, b) {

      return new Date(b.date || 0) - new Date(a.date || 0);

    });


    allCheckins.forEach(function (checkin) {

      const card = document.createElement("div");

      card.className = "checkin-card";


      const statusClass =
        checkin.status === "Done"

          ? "done"

          : checkin.status === "Off Track"

            ? "off-track"

            : "";


      card.innerHTML = `

        <p class="month">${escapeHTML(checkin.month)} 2027</p>

        <h3>${escapeHTML(checkin.resolutionTitle)}</h3>

        <span class="status ${statusClass}">
          ${escapeHTML(checkin.status)}
        </span>

        <p>${escapeHTML(checkin.note || "No reflection added.")}</p>

      `;


      checkinList.appendChild(card);

    });

  }

// =========================================
// DASHBOARD MONTHLY JOURNEY
// =========================================

function displayDashboardMonths() {

  const container = document.getElementById("dashboard-months");

  if (!container) return;

  container.innerHTML = "";

  months.forEach(function (month, index) {

    let monthlyCheckins = [];

    resolutions.forEach(function (resolution) {

      if (!Array.isArray(resolution.checkIns)) return;

      resolution.checkIns.forEach(function (checkin) {

        if (checkin.month === month) {
          monthlyCheckins.push(checkin);
        }

      });

    });

    let monthStatus = "Not Started";
    let statusClass = "not-started";

    if (monthlyCheckins.length > 0) {

      const statuses = monthlyCheckins.map(function (checkin) {
        return checkin.status;
      });

      if (statuses.every(function (status) {
        return status === "Done";
      })) {

        monthStatus = "Completed";
        statusClass = "done";

      } else if (
        statuses.includes("Done") &&
        statuses.includes("On Track")
      ) {

        monthStatus = "Mixed Progress";
        statusClass = "mixed";

      } else if (statuses.includes("Off Track")) {

        monthStatus = "Off Track";
        statusClass = "off-track";

      } else {

        monthStatus = "On Track";
        statusClass = "on-track";

      }

    }

    const card = document.createElement("a");

    card.href = "#checkins";
    card.className = "journey-month " + statusClass;

    card.innerHTML = `

      <span class="journey-month-number">
        ${String(index + 1).padStart(2, "0")}
      </span>

      <span class="journey-month-name">
        ${escapeHTML(month.slice(0, 3))}
      </span>

      <span class="journey-month-indicator"></span>

      <span class="journey-month-status">
        ${escapeHTML(monthStatus)}
      </span>

    `;

    container.appendChild(card);

  });

}
  // =========================================
  // YEAR OVERVIEW
  // =========================================

  function displayYear() {

    const yearGrid = document.getElementById("year-grid");

    if (!yearGrid) return;

    yearGrid.innerHTML = "";


    months.forEach(function (month, index) {

      let monthlyCheckins = [];


      resolutions.forEach(function (resolution) {

        if (!Array.isArray(resolution.checkIns)) return;


        resolution.checkIns.forEach(function (checkin) {

          if (checkin.month === month) {

            monthlyCheckins.push({

              ...checkin,

              resolutionTitle: resolution.title

            });

          }

        });

      });


      let monthStatus = "Not Started";

      let statusClass = "";


      if (monthlyCheckins.length > 0) {

        const statuses = monthlyCheckins.map(function (checkin) {

          return checkin.status;

        });


        if (statuses.every(function (status) {

          return status === "Done";

        })) {

          monthStatus = "Done";

          statusClass = "done";

        } else if (statuses.some(function (status) {

          return status === "Off Track";

        })) {

          monthStatus = "Off Track";

          statusClass = "off-track";

        } else if (statuses.some(function (status) {

          return status === "On Track";

        })) {

          monthStatus = "On Track";

          statusClass = "on-track";

        }


        if (
          statuses.includes("Done") &&
          statuses.includes("On Track")
        ) {

          monthStatus = "Mixed Progress";

          statusClass = "has-mixed";

        }

      }


      const card = document.createElement("div");

      card.className = "month-card " + statusClass;


      let detailsHTML = "";


      if (monthlyCheckins.length === 0) {

        detailsHTML = `

          <p>No check-ins recorded for this month yet.</p>

          <p>Visit Monthly Check-ins to record your progress.</p>

        `;

      } else {

        monthlyCheckins.forEach(function (checkin) {

          const checkinStatusClass =
            checkin.status === "Done"

              ? "done"

              : checkin.status === "Off Track"

                ? "off-track"

                : "";


          detailsHTML += `

            <p>
              <strong>${escapeHTML(checkin.resolutionTitle)}</strong>
            </p>

            <span class="status ${checkinStatusClass}">
              ${escapeHTML(checkin.status)}
            </span>

            <p>${escapeHTML(checkin.note || "No reflection added.")}</p>

          `;

        });

      }


      card.innerHTML = `

        <span>${String(index + 1).padStart(2, "0")}</span>

        <h3>${month}</h3>

        <span class="month-status">
          ${monthStatus}
        </span>

        <span class="month-hint">
          View monthly details ↓
        </span>

        <div class="month-details">
          ${detailsHTML}
        </div>

      `;


      card.addEventListener("click", function () {

        card.classList.toggle("expanded");

        const hint = card.querySelector(".month-hint");

        if (hint) {

          hint.textContent = card.classList.contains("expanded")

            ? "Close details ↑"

            : "View monthly details ↓";

        }

      });


      yearGrid.appendChild(card);

    });

  }


  // =========================================
  // ACHIEVEMENTS
  // =========================================

  function displayAchievements() {

    if (!achievementList) return;

    achievementList.innerHTML = "";


    if (achievements.length === 0) {

      achievementList.innerHTML = `

        <p class="empty-message">
          Your achievements will appear here as you complete your resolutions.
        </p>

      `;

      return;

    }


    achievements.forEach(function (achievement) {

      const card = document.createElement("div");

      card.className = "achievement-card";


      const date = achievement.completedDate

        ? new Date(achievement.completedDate).toLocaleDateString()

        : "Date not available";


      card.innerHTML = `

        <p class="eyebrow">COMPLETED GOAL</p>

        <h3>${escapeHTML(achievement.title)}</h3>

        <p>${escapeHTML(achievement.category)}</p>

        <p>${escapeHTML(achievement.why || "")}</p>

        <p class="achievement-date">
          Completed: ${escapeHTML(date)}
        </p>

      `;


      achievementList.appendChild(card);

    });

  }


  // =========================================
  // ADD LITTLE WIN
  // =========================================

  if (littleWinForm) {

    littleWinForm.addEventListener("submit", function (event) {

      event.preventDefault();


      const title =
        document.getElementById("win-title").value.trim();

      const category =
        document.getElementById("win-category").value;

      const note =
        document.getElementById("win-note").value.trim();


      if (!title || !category) {

        showToast("Please add your little win and choose a category.");

        return;

      }


      const newWin = {

        id: Date.now(),

        title: title,

        category: category,

        note: note,

        date: new Date().toISOString()

      };


      littleWins.unshift(newWin);

      saveLittleWins();

      littleWinForm.reset();

      refreshApp();

      showToast("Your little win has been saved!");

    });

  }


  // =========================================
  // DISPLAY LITTLE WINS
  // =========================================

  function displayLittleWins() {

    if (!littleWinsList) return;

    littleWinsList.innerHTML = "";


    if (littleWins.length === 0) {

      littleWinsList.innerHTML = `

        <p class="empty-message">
          Your little wins will appear here. Every step counts.
        </p>

      `;

      return;

    }


    littleWins.forEach(function (win) {

      const card = document.createElement("div");

      card.className = "achievement-card";


      const date = win.date

        ? new Date(win.date).toLocaleDateString()

        : "Date not available";


      card.innerHTML = `

        <p class="eyebrow">A MOMENT WORTH CELEBRATING</p>

        <span class="category">
          ${escapeHTML(win.category)}
        </span>

        <h3>${escapeHTML(win.title)}</h3>

        <p>${escapeHTML(win.note || "A moment worth remembering.")}</p>

        <p class="little-win-date">
          Recorded: ${escapeHTML(date)}
        </p>

        <div class="card-actions">

          <button type="button" class="delete-button delete-win">
            Delete
          </button>

        </div>

      `;


      card.querySelector(".delete-win").addEventListener("click", function () {

        deleteLittleWin(win.id);

      });


      littleWinsList.appendChild(card);

    });

  }


  // =========================================
  // DELETE LITTLE WIN
  // =========================================

  function deleteLittleWin(id) {

    const confirmed = confirm(
      "Would you like to delete this little win?"
    );


    if (!confirmed) return;


    littleWins = littleWins.filter(function (win) {

      return win.id !== id;

    });


    saveLittleWins();

    refreshApp();

    showToast("Little win deleted.");

  }


  // =========================================
  // SAVE REFLECTION
  // =========================================

  if (reflectionForm) {

    reflectionForm.addEventListener("submit", function (event) {

      event.preventDefault();


      const month = reflectionMonth.value;

      const wentWell =
        document.getElementById("reflection-went-well").value.trim();

      const challenges =
        document.getElementById("reflection-challenges").value.trim();

      const learned =
        document.getElementById("reflection-learned").value.trim();

      const grateful =
        document.getElementById("reflection-grateful").value.trim();

      const improve =
        document.getElementById("reflection-improve").value.trim();


      if (!month || !wentWell) {

        showToast("Please choose a month and tell us what went well.");

        return;

      }


      const existingReflection = reflections.find(function (reflection) {

        return reflection.month === month;

      });


      const reflection = {

        id: existingReflection ? existingReflection.id : Date.now(),

        month: month,

        wentWell: wentWell,

        challenges: challenges,

        learned: learned,

        grateful: grateful,

        improve: improve,

        date: new Date().toISOString()

      };


      if (existingReflection) {

        Object.assign(existingReflection, reflection);

      } else {

        reflections.unshift(reflection);

      }


      saveReflections();

      reflectionForm.reset();

      refreshApp();

      showToast("Your monthly reflection has been saved!");

    });

  }


  // =========================================
  // DISPLAY REFLECTIONS
  // =========================================

  function displayReflections() {

    if (!reflectionList) return;

    reflectionList.innerHTML = "";


    if (reflections.length === 0) {

      reflectionList.innerHTML = `

        <p class="empty-message">
          Your monthly reflections will appear here.
        </p>

      `;

      return;

    }


    const sortedReflections = [...reflections].sort(function (a, b) {

      return months.indexOf(a.month) - months.indexOf(b.month);

    });


    sortedReflections.forEach(function (reflection) {

      const card = document.createElement("div");

      card.className = "reflection-card";


      const date = reflection.date

        ? new Date(reflection.date).toLocaleDateString()

        : "Date not available";


      card.innerHTML = `

        <p class="reflection-month">
          ${escapeHTML(reflection.month)} 2027
        </p>

        <h3>A month of growth</h3>

        <h4>What went well?</h4>
        <p>${escapeHTML(reflection.wentWell)}</p>

        <h4>What challenged me?</h4>
        <p>${escapeHTML(reflection.challenges || "Not recorded.")}</p>

        <h4>What did I learn?</h4>
        <p>${escapeHTML(reflection.learned || "Not recorded.")}</p>

        <h4>What am I grateful for?</h4>
        <p>${escapeHTML(reflection.grateful || "Not recorded.")}</p>

        <h4>What will I improve?</h4>
        <p>${escapeHTML(reflection.improve || "Not recorded.")}</p>

        <p class="reflection-date">
          Saved: ${escapeHTML(date)}
        </p>

        <div class="card-actions">

          <button type="button" class="secondary-button edit-reflection">
            Edit
          </button>

          <button type="button" class="delete-button delete-reflection">
            Delete
          </button>

        </div>

      `;


      card.querySelector(".edit-reflection").addEventListener("click", function () {

        editReflection(reflection.id);

      });


      card.querySelector(".delete-reflection").addEventListener("click", function () {

        deleteReflection(reflection.id);

      });


      reflectionList.appendChild(card);

    });

  }


  // =========================================
  // EDIT REFLECTION
  // =========================================

  function editReflection(id) {

    const reflection = reflections.find(function (item) {

      return item.id === id;

    });


    if (!reflection) return;


    reflectionMonth.value = reflection.month;


    document.getElementById("reflection-went-well").value =
      reflection.wentWell || "";

    document.getElementById("reflection-challenges").value =
      reflection.challenges || "";

    document.getElementById("reflection-learned").value =
      reflection.learned || "";

    document.getElementById("reflection-grateful").value =
      reflection.grateful || "";

    document.getElementById("reflection-improve").value =
      reflection.improve || "";


    const reflectionsSection = document.getElementById("reflections");

    if (reflectionsSection) {

      reflectionsSection.scrollIntoView({
        behavior: "smooth"
      });

    }


    showToast("You can now edit your reflection.");

  }


  // =========================================
  // DELETE REFLECTION
  // =========================================

  function deleteReflection(id) {

    const confirmed = confirm(
      "Are you sure you want to delete this monthly reflection?"
    );


    if (!confirmed) return;


    reflections = reflections.filter(function (reflection) {

      return reflection.id !== id;

    });


    saveReflections();

    refreshApp();

    showToast("Reflection deleted.");

  }


  // =========================================
  // PERSONAL DASHBOARD
  // =========================================

  function updateWelcome() {

    const now = new Date();

    const hour = now.getHours();


    const greeting =
      hour < 12

        ? "Good morning"

        : hour < 17

          ? "Good afternoon"

          : "Good evening";


    const greetingElement =
      document.getElementById("welcome-greeting");

    const dateElement =
      document.getElementById("welcome-date");

    const journalDate =
      document.getElementById("journal-date-label");


    if (greetingElement) {

      const userName = getUserName() || "there";

greetingElement.textContent =
  greeting + ", " + userName + ".";

    }


    if (dateElement) {

      dateElement.textContent = now.toLocaleDateString(undefined, {

        weekday: "long",

        month: "long",

        day: "numeric"

      }).toUpperCase();

    }


    if (journalDate) {

      journalDate.textContent = now.toLocaleDateString(undefined, {

        weekday: "long",

        year: "numeric",

        month: "long",

        day: "numeric"

      });

    }

  }


  // =========================================
  // JOURNAL ELEMENTS
  // =========================================

  const journalForm = document.getElementById("journal-form");

  const journalEntryInput = document.getElementById("journal-entry");

  const journalPromptInput = document.getElementById("journal-prompt");

  const journalEntryList = document.getElementById("journal-entry-list");

  const globalSearch = document.getElementById("global-search");

  const globalSearchResults = document.getElementById("global-search-results");


  // =========================================
  // SAVE JOURNAL ENTRY
  // =========================================

  function saveJournalEntry(event) {

    event.preventDefault();


    const content = journalEntryInput.value.trim();

    const prompt = journalPromptInput.value;


    if (!content) {

      showToast("Write a little something before saving your entry.");

      return;

    }


    journalEntries.unshift({

      id: Date.now(),

      prompt: prompt,

      content: content,

      date: new Date().toISOString()

    });


    saveJournalEntries();

    journalForm.reset();

    displayJournalEntries();

    displayRecentActivity();

    showToast("Your journal entry has been saved.");

  }


  // =========================================
  // DISPLAY JOURNAL ENTRIES
  // =========================================

  function displayJournalEntries() {

    if (!journalEntryList) return;

    journalEntryList.innerHTML = "";


    const count = document.getElementById("journal-entry-count");


    if (count) {

      count.textContent = journalEntries.length;

    }


    if (journalEntries.length === 0) {

      journalEntryList.innerHTML =

        '<p class="empty-message">Your journal entries will find a home here. Start with one honest sentence.</p>';

      return;

    }


    [...journalEntries]

      .sort(function (a, b) {

        return new Date(b.date) - new Date(a.date);

      })

      .forEach(function (entry) {

        const card = document.createElement("article");

        card.className = "journal-entry-card";


        const date = entry.date

          ? new Date(entry.date).toLocaleDateString(undefined, {

              day: "numeric",

              month: "long",

              year: "numeric"

            })

          : "Date not available";


        card.innerHTML = `

          <p class="eyebrow">${escapeHTML(date)}</p>

          <h3>${escapeHTML(entry.prompt || "A personal reflection")}</h3>

          <p class="journal-entry-content">
            ${escapeHTML(entry.content).replace(/\n/g, "<br>")}
          </p>

          <div class="card-actions">

            <button type="button" class="delete-button delete-journal-entry">
              Delete entry
            </button>

          </div>

        `;


        card.querySelector(".delete-journal-entry").addEventListener("click", function () {

          if (!confirm("Delete this journal entry?")) return;


          journalEntries = journalEntries.filter(function (item) {

            return item.id !== entry.id;

          });


          saveJournalEntries();

          displayJournalEntries();

          displayRecentActivity();

          showToast("Journal entry deleted.");

        });


        journalEntryList.appendChild(card);

      });

  }


  // =========================================
  // GLOBAL SEARCH
  // =========================================

  function collectSearchItems() {

    const items = [];


    // RESOLUTIONS

    resolutions.forEach(function (item) {

      items.push({

        section: "My Resolutions",

        target: "resolutions",

        title: item.title,

        detail: [

          item.category,

          item.status,

          item.why

        ].filter(Boolean).join(" · ")

      });

    });


    // ACHIEVEMENTS

    achievements.forEach(function (item) {

      items.push({

        section: "My Achievements",

        target: "achievements",

        title: item.title,

        detail: [

          item.category,

          item.why

        ].filter(Boolean).join(" · ")

      });

    });


    // LITTLE WINS

    littleWins.forEach(function (item) {

      items.push({

        section: "My Little Wins",

        target: "little-wins",

        title: item.title,

        detail: [

          item.category,

          item.note

        ].filter(Boolean).join(" · ")

      });

    });


    // MONTHLY REFLECTIONS

    reflections.forEach(function (item) {

      items.push({

        section: "Monthly Reflections",

        target: "reflections",

        title: item.month + " reflection",

        detail: [

          item.wentWell,

          item.challenges,

          item.learned,

          item.grateful,

          item.improve

        ].filter(Boolean).join(" · ")

      });

    });


    // MONTHLY CHECK-INS

    resolutions.forEach(function (resolution) {

      (resolution.checkIns || []).forEach(function (checkin) {

        items.push({

          section: "Monthly Check-ins",

          target: "checkins",

          title: resolution.title + " — " + checkin.month,

          detail: [

            checkin.status,

            checkin.note

          ].filter(Boolean).join(" · ")

        });

      });

    });


    // JOURNAL ENTRIES

    journalEntries.forEach(function (item) {

      items.push({

        section: "My Journal",

        target: "journal",

        title: item.prompt || "Journal entry",

        detail: item.content

      });

    });


    return items;

  }


  function runGlobalSearch() {

    if (!globalSearchResults || !globalSearch) return;


    const query = globalSearch.value.trim().toLowerCase();

    globalSearchResults.innerHTML = "";


    if (!query) return;


    const matches = collectSearchItems()

      .filter(function (item) {

        return (

          item.title + " " +

          item.detail + " " +

          item.section

        ).toLowerCase().includes(query);

      })

      .slice(0, 12);


    if (matches.length === 0) {

      globalSearchResults.innerHTML =

        '<p class="search-empty">No matches yet. Try another word.</p>';

      return;

    }


    matches.forEach(function (item) {

      const result = document.createElement("a");

      result.className = "global-search-result";

      result.href = "#" + item.target;


      result.innerHTML = `

        <span>

          <strong>${escapeHTML(item.title)}</strong>

          <small>${escapeHTML(item.detail.slice(0, 150))}</small>

        </span>

        <em>${escapeHTML(item.section)}</em>

      `;


      result.addEventListener("click", function () {

        globalSearch.value = "";

        globalSearchResults.innerHTML = "";


        document.querySelectorAll(".nav-link").forEach(function (link) {

          link.classList.toggle(

            "active",

            link.getAttribute("href") === "#" + item.target

          );

        });

      });


      globalSearchResults.appendChild(result);

    });

  }


  // =========================================
  // RECENT ACTIVITY
  // =========================================

  function displayRecentActivity() {

    const container =
      document.getElementById("recent-activity-list");


    if (!container) return;


    const activity = [];


    // JOURNAL

    journalEntries.forEach(function (item) {

      activity.push({

        title: item.prompt || "Journal entry",

        section: "My Journal",

        date: item.date,

        target: "journal"

      });

    });


    // LITTLE WINS

    littleWins.forEach(function (item) {

      activity.push({

        title: item.title,

        section: "Little Wins",

        date: item.date,

        target: "little-wins"

      });

    });


    // REFLECTIONS

    reflections.forEach(function (item) {

      activity.push({

        title: item.month + " reflection",

        section: "Monthly Reflections",

        date: item.date,

        target: "reflections"

      });

    });


    // CHECK-INS

    resolutions.forEach(function (item) {

      (item.checkIns || []).forEach(function (checkin) {

        activity.push({

          title: item.title + " · " + checkin.month,

          section: "Monthly Check-in",

          date: checkin.date,

          target: "checkins"

        });

      });

    });


    activity.sort(function (a, b) {

      return new Date(b.date || 0) - new Date(a.date || 0);

    });


    const recent = activity.slice(0, 5);


    if (recent.length === 0) {

      container.innerHTML =

        '<p class="empty-message">Your recent activity will appear here as you add to your journey.</p>';

      return;

    }


    container.innerHTML = recent.map(function (item) {

      return `

        <a class="recent-activity-item" href="#${item.target}">

          <span class="activity-marker"></span>

          <span>

            <strong>${escapeHTML(item.title)}</strong>

            <small>${escapeHTML(item.section)}</small>

          </span>

          <time>

            ${item.date

              ? escapeHTML(new Date(item.date).toLocaleDateString())

              : ""

            }

          </time>

        </a>

      `;

    }).join("");

  }


  // =========================================
  // EVENT LISTENERS
  // =========================================

  if (journalForm) {

    journalForm.addEventListener("submit", saveJournalEntry);

  }


  if (globalSearch) {

    globalSearch.addEventListener("input", runGlobalSearch);

  }


  // =========================================
  // COUNTDOWN
  // =========================================

  function updateCountdown() {

    const newYear = new Date(2027, 0, 1, 0, 0, 0).getTime();

    const now = new Date().getTime();

    const difference = newYear - now;


    if (difference <= 0) {

      const countdownHeading =
        document.querySelector(".countdown-message h3");

      const countdownEyebrow =
        document.querySelector(".countdown-message .eyebrow");


      if (countdownHeading) {

        countdownHeading.textContent =
          "Your year of becoming is underway. Keep showing up.";

      }


      if (countdownEyebrow) {

        countdownEyebrow.textContent = "THE JOURNEY IS HERE";

      }


      const countdownIds = [
        "days",
        "hours",
        "minutes",
        "seconds"
      ];


      countdownIds.forEach(function (id) {

        const element = document.getElementById(id);

        if (element) {

          element.textContent = "0";

        }

      });


      return;

    }


    const days = Math.floor(
      difference / (1000 * 60 * 60 * 24)
    );


    const hours = Math.floor(
      (difference % (1000 * 60 * 60 * 24)) /
      (1000 * 60 * 60)
    );


    const minutes = Math.floor(
      (difference % (1000 * 60 * 60)) /
      (1000 * 60)
    );


    const seconds = Math.floor(
      (difference % (1000 * 60)) / 1000
    );


    const countdownValues = {

      days: days,

      hours: hours,

      minutes: minutes,

      seconds: seconds

    };


    Object.keys(countdownValues).forEach(function (id) {

      const element = document.getElementById(id);

      if (element) {

        element.textContent = countdownValues[id];

      }

    });

  }


  // =========================================
  // NAVIGATION ACTIVE STATE
  // =========================================

  document.querySelectorAll(".nav-link").forEach(function (link) {

    link.addEventListener("click", function () {

      document.querySelectorAll(".nav-link").forEach(function (item) {

        item.classList.remove("active");

      });


      link.classList.add("active");

    });

  });


  // =========================================
  // REFRESH APP
  // =========================================

  function refreshApp() {

    updateDashboard();
    displayDashboardMonths();

    displayResolutions();

    updateResolutionDropdown();

    displayCheckins();

    displayYear();

    displayAchievements();

    displayLittleWins();

    displayReflections();

    displayJournalEntries();

    displayRecentActivity();

    updateWelcome();

  }


  // =========================================
  // START APP
  // =========================================

populateMonths();
refreshApp();
initialiseProfile();
updateCountdown();
setInterval(updateCountdown, 1000);
});
  


