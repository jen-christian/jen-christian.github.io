const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/german-shepherd-dog-adult.jpeg") {
    myImage.setAttribute("src", "images/german-shepherd-puppy.jpeg");
    myImage.setAttribute(
      "alt",
      "Black and tan German Shepherd Dog puppy lying on the floor",
    );
  } else {
    myImage.setAttribute("src", "images/german-shepherd-dog-adult.jpeg");
    myImage.setAttribute(
      "alt",
      "Black and tan adult German Shepherd Dog lying on the floor with front paws crossed",
    );
  }
});
let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");
function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `German Shepherds are cool, ${myName}`;
  }
}
if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `German Shepherds are cool, ${storedName}`;
}
myButton.addEventListener("click", () => {
  setUserName();
});
