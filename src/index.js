import myImage from "./assets/jay-wennington-N_Y88TWmGwA-unsplash.jpg"


const images = document.createElement("img")
images.src = myImage
document.body.appendChild(images)


const container = document.querySelector("#container")
const containerH1 = document.createElement("h1")
containerH1.textContent = "Welcome to Neb's!"
container.appendChild(containerH1)
const containerP = document.createElement("p")
containerP.textContent = 'We take pride in using solely organically grown produce in our dishes. '
container.appendChild(containerP)


