let form = document.querySelector("form");
let nm = document.querySelector("#name");
let cur = document.querySelector("#cur");
let pass = document.querySelector("#pass");
let repass = document.querySelector("#repass");
let perror = document.querySelector("#Perror");
let user = document.querySelector("#user");
let email = document.querySelector("#email");
let uerror = document.querySelector("#Uerror");
let eerror = document.querySelector("#Eerror");
let h2 = document.querySelector("h2");
let inputs = document.querySelectorAll("input");
let select = document.querySelector("select");
let textarea = document.querySelector("textarea");

repass.addEventListener("input", function () {
  if (pass.value !== repass.value) {
    perror.style.display = "initial";
  } else {
    perror.style.display = "none";
  }
})

window.addEventListener("mousemove", function (e) {
  cur.style.left = e.pageX + "px";
  cur.style.top = e.pageY + "px";
})

form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (nm.value.length <= 2) {
    document.querySelector("#hide").style.display = "initial";
  } else {
    document.querySelector("#hide").style.display = "none";
  }
  const userRegex = /^[a-zA-Z0-9._-]{3,16}$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  let isUserValid = userRegex.test(user.value.trim());
  let isEmailValid = emailRegex.test(email.value.trim());

  if (!isUserValid) {
    uerror.style.display = "initial";
  } else {
    uerror.style.display = "none";
  }
  if (!isEmailValid) {
    eerror.style.display = "initial";
  } else {
    eerror.style.display = "none";
  }
  sessionStorage.setItem("username", inputs[1].value);
  sessionStorage.setItem("name", inputs[0].value);
  sessionStorage.setItem("email", inputs[2].value);
  sessionStorage.setItem("phone", inputs[3].value);
  sessionStorage.setItem("address", textarea.value);
  sessionStorage.setItem("dob", inputs[4].value);
  sessionStorage.setItem("gender", select.value);
  sessionStorage.setItem("pass", inputs[5].value);

  const loader = document.createElement("div");
  loader.innerHTML = `<img src="image/loading.gif" alt="Loading..." style="width:100%;display:block;margin:50px auto;">`;
  document.body.innerHTML = ""; // form hata do
  document.body.appendChild(loader);

  // 2 second baad redirect
  setTimeout(() => {
    window.location.href = "card/card.html";
  }, 3000);
});


let i = 0;
let arr = ["“Every connection begins with a single click.”", "“Create your account, create your story.”", "“Your journey starts here.”", "“One account, endless friendships.”", "“Not just a login, it’s a new world.”", "“Your next best friend might be waiting here.”", "“Every account builds a new bond.”", "“Join, connect, and share memories.”", "“An account is more than details—it’s emotions.”", "“Here, you don’t just create an account, you create a community.”"];
let CI = setInterval(() => {
  h2.textContent = arr[i];
  i++;
  if (i === arr.length) {
    i = 0;
  }
}, 4000);
//   let index = 0;
// setInterval(() => {
//   document.querySelector("h2").textContent = arr[index];
//   index = (index + 1) % arr.length;
// }, 3000);

