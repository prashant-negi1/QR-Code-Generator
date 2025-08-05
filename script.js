
// const qrinput =document.querySelector("input");
// const qrimg =document.querySelector("img");
// const qrbutton =document.querySelector("button");
// const shareBtn =document.querySelector("#shareBtn");
// const loader = document.getElementById("loader");

// // console.log(qrbutton,qrimg,qrinput);
// qrbutton.addEventListener('click',()=>{
//     const inputvalue= qrinput.value;
//     if(!inputvalue){
//         alert('Please enter a valid URL');
//     }
//     else {
//         const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${inputvalue}`;

//          loader.style.display = "block";
//   qrimg.style.display = "none";
//   shareBtn.style.display = "none";






// //       qrimg.onload = () => {
// //     loader.style.display = "none";         // Hide loader
// //     qrimg.style.display = "block";         // Show QR
// //     // shareBtn.style.display = "inline-block"; // Show Share button
// //   };


//           qrimg.onload = () => {
//              loader.style.display = "none";    
//                  qrimg.src = qrCodeUrl;
//             shareBtn.style.display = "inline-block"; // Show the share button after image loads
//         };
//     }
// });

const qrinput = document.querySelector("input");
const qrimg = document.querySelector("img");
const qrbutton = document.querySelector("button");
const shareBtn = document.querySelector("#shareBtn");
const loader = document.getElementById("loader");

qrbutton.addEventListener('click', () => {
  const inputvalue = qrinput.value;

  if (!inputvalue) {
    alert('Please enter a valid URL');
    return;
  }

  // Build QR code API URL
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${inputvalue}`;

  // Show loader, hide QR and Share button while generating
  loader.style.display = "block";
  qrimg.style.display = "none";
  shareBtn.style.display = "none";

  // When image is loaded, hide loader, show QR and Share button
  qrimg.onload = () => {
    loader.style.display = "none";
    qrimg.style.display = "block";
    shareBtn.style.display = "inline-block";
  };

  // Set the image source (starts loading)
  qrimg.src = qrCodeUrl;
});




const toggle = document.getElementById("darkToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
