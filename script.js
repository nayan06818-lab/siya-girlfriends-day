window.onload = function () {

    const loading = document.querySelector(".loading");
    const hero = document.querySelector(".hero");

    setTimeout(() => {
        loading.style.display = "none";
        hero.style.display = "block";
    }, 3000);

}

document.getElementById("startBtn").addEventListener("click", () => {

    alert("❤️ Welcome Siya ❤️\n\nA special surprise is waiting for you...");

});
