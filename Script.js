/* script.js */

// Select the container div
const container = document.getElementById("profile-container");

// Create elements
const title = document.createElement("h2");
const name = document.createElement("p");
const  profession = document.createElement("p");
const email = document.createElement("p");
const img = document.createElement("img");
// 2. Create the button element
const downloadButton = document.createElement("button"); 

// Add content
title.textContent = "User Profile";
name.textContent = "Name: Adnan Ismail";
profession.textContent = "Profession: Web Developer";
email.textContent = "Email: adnanismmailchatha@gmail.com";

// Set image attributes
img.setAttribute("src", "./image.jpg");
img.setAttribute("alt", "Profile Picture");
img.setAttribute("id", "profile-img");

// Set button attributes and text
downloadButton.textContent = "Click to Export PDF";
downloadButton.setAttribute("id", "download-btn");


// 3. Define the PDF download function
function downloadProfilePDF() {
  // Select the entire profile card container
  const element = document.getElementById('profile-container');
  
  // Configure and generate the PDF
  html2pdf(element, {
    margin: 10,
    filename: 'Adnan_Profile_Card.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  });
}

// 4. Attach the function to the button's click event
downloadButton.addEventListener('click', downloadProfilePDF);


// Add all elements to container
container.appendChild(title);
container.appendChild(name);
container.appendChild(email);
container.appendChild(profession);
container.appendChild(img);
// 5. Append the button after the image
container.appendChild(downloadButton); 

// script.js (Make sure this part is present)

// 4. Attach the function to the button's click event
downloadButton.addEventListener('click', downloadProfilePDF);



// Print image src in console
console.log("Image source:", img.getAttribute("src"));