let queue = 0;
let lang = "en";

const t = {
en:{
title:"Smart Hospital System",
book:"Book Appointment"
},
ar:{
title:"النظام الذكي للمستشفيات",
book:"حجز كشف"
}
};

/* INIT */
window.onload=()=>{
chart();
map();
};

/* NAV */
function show(id){
document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

/* DARK MODE */
function toggleDark(){
document.body.classList.toggle("dark");
}

/* LANGUAGE */
function toggleLang(){
lang = lang==="en"?"ar":"en";
document.getElementById("title").innerText=t[lang].title;
document.getElementById("bookText").innerText=t[lang].book;
}

/* BOOK */
function book(){
queue++;
document.getElementById("queue").innerText=queue;
document.getElementById("result").innerText="Booked ✔";
notify();
}

/* AI */
function ai(){
let arr=[
"Take rest 💊",
"Drink water 💧",
"Visit doctor 🏥",
"Possible flu 🤒"
];

let r=arr[Math.floor(Math.random()*arr.length)];
document.getElementById("chat").innerHTML+="<p>"+r+"</p>";
}

/* SOUND */
function notify(){
document.getElementById("sound").play();
}

/* CHART */
function chart(){
new Chart(document.getElementById("chart"),{
type:"bar",
data:{
labels:["Zefta","Mahalla","Tanta"],
datasets:[{data:[10,8,15]}]
}
});
}

/* MAP */
function map(){
let m=L.map("mapBox").setView([30.8,31],10);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{}).addTo(m);

L.marker([30.8,31]).addTo(m).bindPopup("Hospital");
}