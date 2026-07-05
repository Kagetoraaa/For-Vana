onload = () =>{
        document.body.classList.remove("container");
};

const audio = document.getElementById("pik");

document.addEventListener("click", () => {

    audio.play();

}, { once: true });