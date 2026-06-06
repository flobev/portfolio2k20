const date = new Date();
let year = date.getFullYear();

var dateH4 = document.querySelectorAll("footer h4");

dateH4.forEach(h4 => {
    h4.innerHTML = `Flo Bev &copy; ${year}`;
});