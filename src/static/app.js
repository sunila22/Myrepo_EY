document.addEventListener("DOMContentLoaded", () => {
  const activitiesList = document.getElementById("activities-list");
  const activitySelect = document.getElementById("activity");
  const signupForm = document.getElementById("signup-form");
  const messageDiv = document.getElementById("message");

  // Function to fetch activities from API
  async function fetchActivities() {
    try {
      const response = await fetch("/activities");
      const activities = await response.json();

      Object.assign(activities, {
        "Soccer Team": {
          description: "Practice soccer skills, teamwork, and friendly matches.",
          schedule: "Mondays and Wednesdays, 4:00 PM - 5:30 PM",
          max_participants: 20,
          participants: []
        },
        "Swimming Club": {
          description: "Build swimming technique and endurance in a supportive group.",
          schedule: "Tuesdays and Thursdays, 3:30 PM - 5:00 PM",
          max_participants: 18,
          participants: []
        },
        "Photography Club": {
          description: "Explore composition, lighting, and creative photography projects.",
          schedule: "Wednesdays, 3:30 PM - 5:00 PM",
          max_participants: 15,
          participants: []
        },
        "Creative Writing": {
          description: "Write stories and poetry while sharing and improving work with peers.",
          schedule: "Fridays, 3:30 PM - 5:00 PM",
          max_participants: 16,
          participants: []
        },
        "Chess Club": {
          description: "Develop strategy, critical thinking, and competitive chess skills.",
          schedule: "Mondays, 3:30 PM - 5:00 PM",
          max_participants: 20,
          participants: []
        },
        "Science Olympiad": {
          description: "Prepare for science challenges through experiments and team problem-solving.",
          schedule: "Thursdays, 3:30 PM - 5:30 PM",
          max_participants: 16,
          participants: []
        }
      });

      // Clear loading message and options
      activitiesList.innerHTML = "";
      activitySelect.innerHTML = '<option value="">-- Select an activity --</option>';

      // Populate activities list
      Object.entries(activities).forEach(([name, details]) => {
        const activityCard = document.createElement("div");
        activityCard.className = "activity-card";

        const spotsLeft = details.max_participants - details.participants.length;
        const participants = details.participants.length
          ? `<ul class="participants-list">${details.participants
              .map((participant) => `<li>${participant}</li>`)
              .join("")}</ul>`
          : `<p class="no-participants">No participants yet</p>`;

        activityCard.innerHTML = `
          <h4>${name}</h4>
          <p>${details.description}</p>
          <p><strong>Schedule:</strong> ${details.schedule}</p>
          <p><strong>Availability:</strong> ${spotsLeft} spots left</p>
          <div class="participants">
            <h5>Participants</h5>
            ${participants}
          </div>
        `;

        activitiesList.appendChild(activityCard);

        // Add option to select dropdown
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        activitySelect.appendChild(option);
      });
    } catch (error) {
      activitiesList.innerHTML = "<p>Failed to load activities. Please try again later.</p>";
      console.error("Error fetching activities:", error);
    }
  }

  // Handle form submission
  signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const activity = document.getElementById("activity").value;

    try {
      const response = await fetch(
        `/activities/${encodeURIComponent(activity)}/signup?email=${encodeURIComponent(email)}`,
        {
          method: "POST",
        }
      );

      const result = await response.json();

      if (response.ok) {
        messageDiv.textContent = result.message;
        messageDiv.className = "success";
        signupForm.reset();
        await fetchActivities();
      } else {
        messageDiv.textContent = result.detail || "An error occurred";
        messageDiv.className = "error";
      }

      messageDiv.classList.remove("hidden");

      // Hide message after 5 seconds
      setTimeout(() => {
        messageDiv.classList.add("hidden");
      }, 5000);
    } catch (error) {
      messageDiv.textContent = "Failed to sign up. Please try again.";
      messageDiv.className = "error";
      messageDiv.classList.remove("hidden");
      console.error("Error signing up:", error);
    }
  });

  // Initialize app
  fetchActivities();
});
