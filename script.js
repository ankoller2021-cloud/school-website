const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function () {
    navigation.classList.toggle("show");
});

const menuLinks = navigation.querySelectorAll("a");

menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navigation.classList.remove("show");
    });
});
