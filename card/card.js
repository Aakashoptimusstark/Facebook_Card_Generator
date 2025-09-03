let video = document.createElement('video');
// video.src = '.\images\pok_gif.mp4';
// video.autoplay = true;

let container = document.createElement('div');
container.classList.add('container');
document.body.appendChild(container);

let h2 = document.createElement('h2');
h2.classList.add('h2')
h2.textContent = "Congratulations 🎉";
container.appendChild(h2);

let h3 = document.createElement('h3');
h3.classList.add('h3')
h3.textContent = "Your Card Succesfully Created";
container.appendChild(h3);

let box = document.createElement('div');
box.classList.add('box');
container.appendChild(box);

let details = document.createElement('div');
details.classList.add('details');
box.appendChild(details);

let p1 = document.createElement('p');
p1.innerHTML = `<b>Username:</b> ${sessionStorage.getItem("username")}`
p1.classList.add('p')
details.appendChild(p1);

let p2 = document.createElement('p');
p2.innerHTML = `<b>Name:</b> ${sessionStorage.getItem("name")}`
p2.classList.add('p')
details.appendChild(p2);

let p3 = document.createElement('p');
p3.innerHTML = `<b>Email:</b> ${sessionStorage.getItem("email")} `
p3.classList.add('p')
details.appendChild(p3);

let p4 = document.createElement('p');
p4.innerHTML = `<b>Phone:</b> +91-${sessionStorage.getItem("phone")}`
p4.classList.add('p')
details.appendChild(p4);

let p5 = document.createElement('p');
p5.innerHTML = `<b>DOB:</b> ${sessionStorage.getItem("dob")}`
p5.classList.add('p')
details.appendChild(p5);

let p6 = document.createElement('p');
p6.innerHTML = `<b>Gender:</b> ${sessionStorage.getItem("gender")}`
p6.classList.add('p')
details.appendChild(p6);

let p7 = document.createElement('p');
p7.innerHTML = `<b>Password:</b> ${sessionStorage.getItem("pass")}`
p7.classList.add('p')
details.appendChild(p7);

let p8 = document.createElement('p');
p8.innerHTML = `<b>Address:</b> ${sessionStorage.getItem("address")}`
p8.classList.add('p')
details.appendChild(p8);

let img = document.createElement('img');
img.src = "https://1000logos.net/wp-content/uploads/2021/04/Facebook-logo.png";
img.classList.add('img');
box.appendChild(img);

