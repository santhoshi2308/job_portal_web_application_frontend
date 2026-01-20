let button=document.querySelector("button");
let message=document.getElementById("message");
let form=document.querySelector("form");

button.addEventListener("click",(e)=>{
    e.preventDefault();
saveUser();

},false)

function saveUser() {
 message.innerText = "";
  let uname = document.getElementById("name").value;
  let uemail = document.getElementById("email").value;
  let upassword = document.getElementById("password").value;

  if(!localStorage.getItem("users")){
 localStorage.setItem("users",JSON.stringify([]));
  }

let users = JSON.parse(localStorage.getItem("users")) || [];

  let existUser = users.find(user => user.email === uemail);

  if (existUser) {
    let h6=document.createElement("h6");
    let  ach=document.createElement("a");
    h6.innerHTML="already user exists";
    ach.href="signin.html"
    message.append(h6,ach);
    return;
  }else{
  let newUser = {
    name: uname,
    email: uemail,
    password: upassword,
    savedJobs: [],
    appliedJobs: []
  };
  
  users.push(newUser);
  localStorage.setItem("users",JSON.stringify(users));
 let h6=document.createElement("h6");
 
    h6.innerHTML="signup sucessfully....redirecting to sign in page";
     message.append(h6);
    setTimeout(() => {
    window.location.href = "signin.html";
  },2000);
}
 form.reset();
  
}
