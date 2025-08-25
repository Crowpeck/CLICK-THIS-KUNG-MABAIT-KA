const qs = (selector) => document.querySelector(selector);
const question = qs(".question");
const gif = qs(".gif");
const [yesBtn, noBtn] = [".yes-btn", ".no-btn"].map(qs);

const handleYesClick = () => {
  question.innerHTML = "ETO GCASH KO!";
  gif.src = "https://media.giphy.com/media/fBPDt7yAbP9LSxRM7Q/giphy.gif";

  // Remove the 'mouseover' event listener from noBtn
  noBtn.removeEventListener("mouseover", handleNoMouseOver);

  // Remove the noBtn from the DOM
  noBtn.remove();

  // Define an array of image URLs (using local gkas.jpg)
  const dateImages = [
    "gkas.jpg"
  ];

  // Create and style a new button for Let's Go!
  const letsGoBtn = document.createElement("button");
  letsGoBtn.textContent = "Let's Go!";
  letsGoBtn.classList.add("letsgo-btn"); // You can add a class for styling if needed
  letsGoBtn.style.position = "absolute";

  // Adjust the left position based on screen width
  if (window.innerWidth <= 800) {
    letsGoBtn.style.left = "95%";
  } else {
    letsGoBtn.style.left = "63%";
  }

  letsGoBtn.style.transform = "translate(-50%, -50%)";
  letsGoBtn.style.width = "200px"; // Adjust the width as needed

  // Create a modal overlay for the pop-out image
  const modalOverlay = document.createElement("div");
  modalOverlay.style.position = "fixed";
  modalOverlay.style.top = 0;
  modalOverlay.style.left = 0;
  modalOverlay.style.width = "100vw";
  modalOverlay.style.height = "100vh";
  modalOverlay.style.background = "rgba(0,0,0,0.7)";
  modalOverlay.style.display = "flex";
  modalOverlay.style.alignItems = "center";
  modalOverlay.style.justifyContent = "center";
  modalOverlay.style.zIndex = 9999;
  modalOverlay.style.cursor = "pointer";
  modalOverlay.style.visibility = "hidden";

  // Create the image element for the modal
  const modalImg = document.createElement("img");
  modalImg.style.maxWidth = "90vw";
  modalImg.style.maxHeight = "80vh";
  modalImg.style.borderRadius = "20px";
  modalImg.style.boxShadow = "0 8px 32px rgba(0,0,0,0.4)";
  modalImg.style.background = "#fff";
  modalImg.alt = "Date idea image";
  modalOverlay.appendChild(modalImg);

  // Optional: Add a close button
  const closeBtn = document.createElement("span");
  closeBtn.textContent = "×";
  closeBtn.style.position = "absolute";
  closeBtn.style.top = "30px";
  closeBtn.style.right = "50px";
  closeBtn.style.fontSize = "3rem";
  closeBtn.style.color = "#fff";
  closeBtn.style.cursor = "pointer";
  closeBtn.style.userSelect = "none";
  closeBtn.style.zIndex = 10000;
  modalOverlay.appendChild(closeBtn);

  // Show modal on button click
  letsGoBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * dateImages.length);
    const selectedImage = dateImages[randomIndex];
    modalImg.src = selectedImage;
    modalOverlay.style.visibility = "visible";
  });

  // Hide modal on overlay or close button click
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay || e.target === closeBtn) {
      modalOverlay.style.visibility = "hidden";
      modalImg.src = "";
    }
  });

  // Add modal to the document body
  document.body.appendChild(modalOverlay);

  // Replace yesBtn with the new letsGoBtn
  yesBtn.replaceWith(letsGoBtn);
};

const handleNoMouseOver = () => {
  const { width, height } = noBtn.getBoundingClientRect();
  const maxX = window.innerWidth - width;
  const maxY = window.innerHeight - height;

  noBtn.style.left = `${Math.floor(Math.random() * maxX)}px`;
  noBtn.style.top = `${Math.floor(Math.random() * maxY)}px`;
};

yesBtn.addEventListener("click", handleYesClick);
noBtn.addEventListener("mouseover", handleNoMouseOver);