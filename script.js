const loginTab =
document.getElementById("loginTab");

const registerTab =
document.getElementById("registerTab");

const loginForm =
document.getElementById("loginForm");

const registerForm =
document.getElementById("registerForm");

loginTab.onclick = () => {

loginTab.classList.add("active");
registerTab.classList.remove("active");

loginForm.classList.add("activeForm");
registerForm.classList.remove("activeForm");

};

registerTab.onclick = () => {

registerTab.classList.add("active");
loginTab.classList.remove("active");

registerForm.classList.add("activeForm");
loginForm.classList.remove("activeForm");

};

document.getElementById("toRegister")
.onclick = () => {
registerTab.click();
};

document.getElementById("toLogin")
.onclick = () => {
loginTab.click();
};

function togglePassword(id){

const input =
document.getElementById(id);

if(input.type==="password"){
input.type="text";
}
else{
input.type="password";
}

}
function login(){

    window.location.href = "materi.html";

}