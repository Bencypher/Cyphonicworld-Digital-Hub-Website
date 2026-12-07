const cards = document.querySelectorAll(".test-card");
let i = 0;
setInterval(() => {
    cards[i].classList.remove("active");
    i = (i + 1) % cards.length;
    cards[i].classList.add("active");
}, 4000);