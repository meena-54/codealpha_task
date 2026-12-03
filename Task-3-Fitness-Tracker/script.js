
// Get HTML elements
const fitnessForm = document.getElementById("fitness-form");

const activityType = document.getElementById("activity-type");
const stepsInput = document.getElementById("steps");
const durationInput = document.getElementById("duration");
const caloriesInput = document.getElementById("calories");

const totalSteps = document.getElementById("total-steps");
const totalCalories = document.getElementById("total-calories");
const totalTime = document.getElementById("total-time");

const stepsProgress = document.getElementById("steps-progress");
const caloriesProgress = document.getElementById("calories-progress");
const timeProgress = document.getElementById("time-progress");

const activityList = document.getElementById("activity-list");
const weeklyChart = document.getElementById("weekly-chart");

// Load saved activities
let activities = JSON.parse(localStorage.getItem("fitnessActivities")) || [];

// Get today's date
function getToday() {
    return new Date().toLocaleDateString("en-CA");
}

// Save activities in LocalStorage
function saveActivities() {
    localStorage.setItem(
        "fitnessActivities",
        JSON.stringify(activities)
    );
}

// Calculate daily totals
function updateDashboard() {
    const today = getToday();

    const todayActivities = activities.filter(
        activity => activity.date === today
    );

    const steps = todayActivities.reduce(
        (sum, activity) => sum + activity.steps, 0
    );

    const calories = todayActivities.reduce(
        (sum, activity) => sum + activity.calories, 0
    );

    const duration = todayActivities.reduce(
        (sum, activity) => sum + activity.duration, 0
    );

    totalSteps.textContent = steps.toLocaleString();
    totalCalories.textContent = calories;
    totalTime.textContent = duration + " min";

    // Update progress bars
    stepsProgress.style.width =
        Math.min((steps / 10000) * 100, 100) + "%";

    caloriesProgress.style.width =
        Math.min((calories / 500) * 100, 100) + "%";

    timeProgress.style.width =
        Math.min((duration / 60) * 100, 100) + "%";

    displayActivities();
    displayWeeklyChart();
}

// Add new activity
fitnessForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const type = activityType.value;
    const steps = Number(stepsInput.value) || 0;
    const duration = Number(durationInput.value);
    const calories = Number(caloriesInput.value) || 0;

    if (!type || duration <= 0 ||
        !Number.isFinite(duration) ||
        steps < 0 || calories < 0) {
        alert("Please enter valid activity details.");
        return;
    }

    const newActivity = {
        id: Date.now(),
        type: type,
        steps: steps,
        duration: duration,
        calories: calories,
        date: getToday()
    };

    activities.push(newActivity);

    saveActivities();
    fitnessForm.reset();
    updateDashboard();

    alert("Activity added successfully!");
});

// Display activity history
function displayActivities() {
    activityList.innerHTML = "";

    const todayActivities = activities.filter(
        activity => activity.date === getToday()
    );

    if (todayActivities.length === 0) {
        activityList.innerHTML =
            "<p>No activities recorded yet.</p>";
        return;
    }

    todayActivities.slice().reverse().forEach(activity => {
        const item = document.createElement("div");
        item.className = "activity-item";

        const details = document.createElement("div");

        const heading = document.createElement("strong");
        heading.textContent = activity.type;

        const description = document.createElement("p");
        description.textContent =
            `${activity.steps} steps | ${activity.duration} minutes | ${activity.calories} calories`;

        details.appendChild(heading);
        details.appendChild(description);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteActivity(activity.id);
        });

        item.appendChild(details);
        item.appendChild(deleteButton);

        activityList.appendChild(item);
    });
}

// Delete an activity
function deleteActivity(id) {
    if (confirm("Are you sure you want to delete this activity?")) {
        activities = activities.filter(
            activity => activity.id !== id
        );

        saveActivities();
        updateDashboard();
    }
}

// Display weekly progress
function displayWeeklyChart() {
    weeklyChart.innerHTML = "";

    const today = new Date();

    // Display the last seven days
    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);

        const dateString = date.toLocaleDateString("en-CA");

        const dayActivities = activities.filter(
            activity => activity.date === dateString
        );

        const dailySteps = dayActivities.reduce(
            (sum, activity) => sum + activity.steps, 0
        );

        const bar = document.createElement("div");
        bar.className = "chart-day";

        const value = document.createElement("span");
        value.textContent = dailySteps.toLocaleString();

        const chartBar = document.createElement("div");
        chartBar.className = "chart-bar";
        chartBar.style.height =
            Math.max(Math.min((dailySteps / 10000) * 100, 100), 2) + "%";

        const dayLabel = document.createElement("span");
        dayLabel.textContent = date.toLocaleDateString("en-US", {
            weekday: "short"
        });

        bar.appendChild(value);
        bar.appendChild(chartBar);
        bar.appendChild(dayLabel);

        weeklyChart.appendChild(bar);
    }
}

// Load dashboard when the app opens
updateDashboard();
