let allData = [];

const params = new URLSearchParams(window.location.search);
const jobId = Number(params.get("id"));

const tbody = document.getElementById("jobTable");
const div = document.getElementById("desc");

const applybtn=document.getElementById("apply_btn");
const savebtn=document.getElementById("save_btn");

let message=document.getElementById("message");

async function data() {
    let res = await fetch("jobs.json");
    let data = await res.json();
    allData = data;
    loaddetails();
}
data();

// jobdetails
function loaddetails() {
    let jobdata = allData.find(job => job.id === jobId);

    if (jobdata) {
        displayjob(jobdata);
    }
  let users = JSON.parse(localStorage.getItem("users")) || [];
    let user = JSON.parse(localStorage.getItem("loggedInUser"));

applybtn.addEventListener("click",()=>{
 message.innerHTML ="";
    if (!localStorage.getItem("loggedInUser")) {
    message.innerHTML = "<h2>Please login first</h2>";
} else {
     let alreadyApplied = user.appliedJobs.some(j => j.id === jobId);
            if (alreadyApplied) {
                message.innerHTML = "<h2>Already Applied ⚠️</h2>";
                return;
            }
            user.appliedJobs.push(jobdata);
            updateStorage(user, users);

            message.innerHTML = "<h2>Applied Successfully ✅</h2>";
        }
},false)

savebtn.addEventListener("click",()=>{
     message.innerHTML = "";
      if (!localStorage.getItem("loggedInUser")) {
    message.innerHTML = "<h2>Please login first</h2>";
} else {
            let alreadySaved = user.savedJobs.some(j => j.id === jobId);
            if (alreadySaved) {
                message.innerHTML = "<h2>Already Saved⚠️</h2>";
                return;
            }

            user.savedJobs.push(jobdata);
            updateStorage(user, users);

            message.innerHTML = "<h2>Applied Successfully ✅</h2>";
        }
},false)

}

function updateStorage(user, users) {
    let idx = users.findIndex(u => u.email === user.email);
    if (idx !== -1) {
        users[idx] = user;
    }
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    localStorage.setItem("users", JSON.stringify(users));
}

// display job
function displayjob(jobdata) {

    let h1 = document.createElement("h1");
    h1.textContent = jobdata.title;

    let h2 = document.createElement("h2");
    h2.textContent = `Company:${jobdata.company}`;

div.prepend(h1, h2);
    Object.entries(jobdata).forEach(([key, value]) => {
        if (key !== "id" && key !== "title" && key !== "company") {

            let row = document.createElement("tr");

            let keyCell = document.createElement("td");
            let valueCell = document.createElement("td");

            keyCell.textContent = key;
            valueCell.textContent = value;

            row.append(keyCell, valueCell);
            tbody.append(row);
        }
    });

}
