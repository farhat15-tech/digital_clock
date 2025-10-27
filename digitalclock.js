

function clock() {
let hours = document.querySelector('#hours');
let dots = document.querySelector('#dots');
let menutes = document.querySelector('#minutes');
let priods = document.querySelector('#period');
let seconds = document.querySelector('#seconds');

let h = new Date().getHours();
let m = new Date().getMinutes();
let s = new Date().getSeconds();

let ampm = h >= 12 ? 'PM' : 'AM'
if (h > 12) {
    h = h - 12  
}

h = (h < 10) ? '0'+ h : h;
m = (m < 10) ? '0'+ m : m;
s = (s < 10) ? '0'+ s : s;

hours.innerHTML = h
menutes.innerHTML = m
seconds.innerHTML = s
priods.innerHTML = ampm

};

setInterval(clock, 1000);


