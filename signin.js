let button=document.querySelector("button");
let form=document.querySelector("form");
let message = document.getElementById("message");

button.addEventListener("click",(e)=>{
e.preventDefault();
login();
},false)


function login(){
    message.innerText = "";
  let uemail = document.getElementById("email").value;
  let upassword = document.getElementById("password").value;
let users = JSON.parse(localStorage.getItem("users")) || [];
let existuser = users.find(user => user.email === uemail);
if (!existuser) {
  message.innerText = "User not found";
  return;
} 

if (existuser.password !== upassword) {
  message.innerText = "Incorrect password";
  return;
}

  message.innerText = "Login successful.........redirecting to home page";
localStorage.setItem("loggedInUser", JSON.stringify(existuser));
 setTimeout(() => {
    window.location.href = "index.html";
  },2000);
  form.reset();
}
  

