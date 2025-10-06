
let ism = prompt("ismingizni kiriting")
let familiya = prompt("familiyangizni kiriting")
let age = prompt("yoshingizni kiriting")
let malumot = prompt("malumot turini tanlang 1 katta 2 kichik")

if (malumot === "1") {
  ism = ism.toUpperCase();
  familiya = familiya.toUpperCase();
} else if (malumot === "2") {
  ism = ism.toLowerCase();
  familiya = familiya.toLowerCase();
}

let div = document.createElement("div")
div.style.background = "blue"
div.style.color = "red"
div.style.width = "200px"
div.style.height = "200px"
div.style.padding = "10px"
div.style.borderRadius = "10px"

let ism1 = document.createElement("h1")
ism1.style.fontSize = "18px"
ism1.style.fontWeight = "bold"
ism1.innerHTML = "ism:" + ism

let familiya1 = document.createElement("h2")
familiya1.style.fontSize = "18px"
familiya1.style.fontWeight = "bold"
familiya1.innerHTML = "familiya:" + familiya

let age1 = document.createElement("h3")
age1.style.fontSize = "18px"
age1.style.fontWeight = "bold"
age1.innerHTML = "age:" + age

div.appendChild(ism1)
div.appendChild(familiya1)
div.appendChild(age1)

document.body.appendChild(div)