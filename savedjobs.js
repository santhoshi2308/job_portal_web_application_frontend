let message = document.getElementById("message");
let tableBody = document.getElementById("jobTable");
let savedjobs = document.getElementById("savedjobs");


if (!localStorage.getItem("loggedInUser")) {
    savedjobs.innerHTML = "";
    message.innerHTML = "<h2>Please login first</h2>";
    setTimeout(() => {
        window.location.href = "signin.html";
    }, 2000);
} else {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user = JSON.parse(localStorage.getItem("loggedInUser"));

    user.savedJobs = user.savedJobs || [];
    user.appliedJobs = user.appliedJobs || [];

    if (user.savedJobs.length === 0) {
        message.innerHTML = "<h3>No saved jobs found</h3>";
    }

    user.savedJobs.forEach((job, index) => {

        let tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${job.title}</td>
            <td>${job.company}</td>
            <td>${job.location}</td>
            <td>${job.experience}</td>
            <td>${job.type}</td>
            <td>${job.salary}</td>
            <td>${job.description}</td>
            <td>${job.eligibility.join(", ")}</td>
            <td><button class="apply">Apply Job</button></td>
            <td><button class="remove">Remove Job</button></td>
        `;

        tableBody.appendChild(tr);

        /* APPLY */
        tr.querySelector(".apply").addEventListener("click", () => {
            message.innerHTML = "";

            let alreadyApplied = user.appliedJobs.some(j => j.id === job.id);
            if (alreadyApplied) {
                message.innerHTML = "<h2>Already Applied ⚠️</h2>";
                return;
            }

            user.appliedJobs.push(job);
            updateStorage(user, users);

            message.innerHTML = "<h2>Applied Successfully ✅</h2>";
        });

        /* REMOVE */
        tr.querySelector(".remove").addEventListener("click", () => {
            user.savedJobs.splice(index, 1);
            updateStorage(user, users);

            tr.remove();
            message.innerHTML = "<h2>Job Removed 🗑️</h2>";
        });

    });
}

function updateStorage(user, users) {
    let idx = users.findIndex(u => u.email === user.email);
    if (idx !== -1) {
        users[idx] = user;
    }
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    localStorage.setItem("users", JSON.stringify(users));
}
