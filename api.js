let allData=new Array();
let cards=document.getElementById("cards");
let searchInput=document.getElementById("searchInput");
let message=document.getElementById("message");

async function data(){
    try{
let res=await fetch("jobs.json");
let data=await res.json();
allData=data;
displayjobs(allData);
filldatas();
loaddetails();
}
catch (error) {
    console.error("Error fetching JSON:", error);
    alert("Failed to load job data. Please try again.");
}
}
data();



function displayjobs(joblist){
    cards.innerHTML = "";

    if (joblist.length === 0) {
        cards.innerHTML = "<h3>No jobs found</h3>";
        return;
    }
joblist.forEach((e,i,arr)=>{
    let card=document.createElement("div");
    card.className="card";
 let title=document.createElement("h3");
 title.className="job-title";
let company=document.createElement("h3");
 company.className="job-company";
let exp=document.createElement("h4");
exp.className="job-exp";
 let actions=document.createElement("div");
 actions.id="actions";
let viewdetails=document.createElement("button");
viewdetails.className="cardbtn";
viewdetails.addEventListener("click", () => {
    window.location.href = `jobdetails.html?id=${e.id}`;
});

let save=document.createElement("button");
save.className="cardbtn";
save.dataset.id = e.id;
  title.innerHTML=e.title;
  company.innerHTML=e.company;
  exp.innerHTML=e.experience;
  viewdetails.innerHTML="View Details";
  save.innerHTML="Save";
  actions.append(viewdetails,save);
  card.append(title,company,exp,actions);
  cards.append(card);


  save.addEventListener("click",()=>{
     message.innerHTML = "";
let loggedUserStr = localStorage.getItem("loggedInUser");
  if (!loggedUserStr) {
    showMessage("Please sign in first ❗");
    return;
  }
  let loggedUser = JSON.parse(loggedUserStr);
  let users = JSON.parse(localStorage.getItem("users")) || [];
    let userIndex = users.findIndex(u => u.email === loggedUser.email);
  if (userIndex === -1) return;

  let user = users[userIndex];
 let alreadySaved = user.savedJobs.some(j => j.id === e.id);
 if (alreadySaved) {
    showMessage("Job already saved ⚠️");
    return;
  }
  user.savedJobs.push(e);
   users[userIndex] = user;
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("loggedInUser", JSON.stringify(user));

  showMessage("Job saved successfully ✅");
    
},false)
 
})

}

function showMessage(text) {
      message.innerHTML = "";  
  let h4 = document.createElement("h4");
  h4.innerText = text;
  message.append(h4);
}

//search
searchInput.addEventListener("input",(element)=>{
let searchtext=element.target.value;
if(searchtext!=null){
let filteredJobs = allData.filter(job =>
        job.title.toLowerCase().includes(searchtext) ||
        job.company.toLowerCase().includes(searchtext)
    );
      displayjobs(filteredJobs);
   }else{
      displayjobs(allData);
   }
},false);


//filter
let filtericon = document.getElementById("filtericon");
let filternav = document.getElementById("filter");

filtericon.addEventListener("click", (e) => {
    e.stopPropagation();
    filternav.classList.toggle("active");
});


document.addEventListener("click", (e) => {
    if (
        filternav.classList.contains("active") &&!filternav.contains(e.target)) {
        filternav.classList.remove("active");
    }
});

let selectLocation=document.getElementById("location");
let selectExperience=document.getElementById("experience");
let selectJobType=document.getElementById("jobtype");
let selectCompany=document.getElementById("company");
let showresults=document.getElementById("filterbtn");

function filldatas(){
   let location=[...new Set(allData.map((e,i,arr)=>(e.location)))];
   location.forEach((e,i,arr)=>{
    let option=document.createElement("option");
    option.innerHTML=e;
    selectLocation.append(option);
   })

   let experience=[...new Set(allData.map((e,i,arr)=>(e.experience)))];
   experience.forEach((e,i,arr)=>{
    let option=document.createElement("option");
    option.innerHTML=e;
    selectExperience.append(option);
   })

   let jobtype=[...new Set(allData.map((e,i,arr)=>(e.type)))];
   jobtype.forEach((e,i,arr)=>{
    let option=document.createElement("option");
    option.innerHTML=e;
    selectJobType.append(option);
   })

   let company=[...new Set(allData.map((e,i,arr)=>(e.company)))];
   company.forEach((e,i,arr)=>{
    let option=document.createElement("option");
    option.innerHTML=e;
    selectCompany.append(option);
   })

}

showresults.addEventListener("click",(e)=>{
    e.preventDefault();
 let selectedLocation = selectLocation.value;
    let selectedExperience = selectExperience.value;
    let selectedJobType = selectJobType.value;
    let selectedCompany = selectCompany.value;
   cards.innerHTML = ""; 

   let jobarr= allData.filter(job => {
        if (selectedLocation && job.location !== selectedLocation) {
            return false;
        }

        if (selectedExperience &&job.experience !== selectedExperience) {
            return false;
        }

        if (selectedJobType &&job.type !== selectedJobType) {
            return false;
        }

        if (selectedCompany && job.company !== selectedCompany) {
            return false;
        }
        return true;
 
    });
   displayjobs(jobarr);
   filternav.classList.remove("active");
        selectLocation.value = "";
        selectExperience.value = "";
        selectJobType.value = "";
        selectCompany.value = "";
},false);

// jobdetails
function loaddetails(){
const params = new URLSearchParams(window.location.search);
const jobId = Number(params.get("id")); 

let jobdata=allData.find((e,i,arr)=>{
    if(jobId==e.id){
        return true;
    }
});

}


let signout=document.getElementById("signout");
signout.addEventListener("click",()=>{
 localStorage.removeItem("loggedInUser");
 message.innerHTML="<h2>logged out sucessfully</h2>";
 setTimeout(()=>{
     window.replace.href = "index.html";
 },7000)
},false)