
// =============================
// BOOK APPOINTMENT
// =============================
function bookAppointment(){
let phone = "9699108220";
let message = "Hello, I want to book an appointment for naturopathy treatment.";
let url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
window.open(url, "_blank");
}

// =============================
// OWNER LOGIN
// =============================
function ownerLogin(){
let password = prompt("Enter Owner Password");

if(password === "admin123"){
let panel = document.getElementById("adminPanel");
if(panel) panel.style.display = "block";
loadAdminOffers();
}
else{
alert("Wrong Password");
}
}

// =============================
// PAGE LOAD
// =============================

// =============================
// LOAD OFFERS
// =============================
function loadOffers(){

let offers = JSON.parse(localStorage.getItem("offers")) || [];

let track = document.getElementById("offerTrack");

// 🔴 IMPORTANT FIX (avoid errors if element missing)
if(!track) return;

// ✅ if no offers
if(offers.length === 0){
track.innerHTML = `<span class="offer-item">🔥 No offers available</span>`;
return;
}

// build content
let content = "";

offers.forEach(function(offer){
content += `
<span class="offer-item">
<span class="blink">🔥 OFFER</span> ${offer}
</span>
`;
});

// ✅ NO duplication (you removed marquee)
track.innerHTML = content;
}

// =============================
// SCROLL ANIMATION (RIGHT → LEFT)
// =============================
function revealOnScroll(){

let cards = document.querySelectorAll(".service-card");
let windowHeight = window.innerHeight;

cards.forEach(function(card){

let position = card.getBoundingClientRect().top;

if(position < windowHeight - 100){
card.classList.add("show");
}

});
}

window.addEventListener("scroll", revealOnScroll);

// =============================
// ADD OFFER
// =============================
function addOffer(){

let input = document.getElementById("offerText");
let value = input.value.trim();

if(value === ""){
alert("Please enter an offer");
return;
}

let offers = JSON.parse(localStorage.getItem("offers")) || [];

// ✅ prevent duplicate
if(offers.includes(value)){
alert("Offer already exists");
return;
}

offers.push(value);
localStorage.setItem("offers", JSON.stringify(offers));

input.value = "";

loadOffers();
loadAdminOffers();
}

// =============================
// LOAD ADMIN OFFERS
// =============================
function loadAdminOffers(){

let list = document.getElementById("adminList");

// 🔴 important fix
if(!list) return;

list.innerHTML = "";

let offers = JSON.parse(localStorage.getItem("offers")) || [];

offers.forEach(function(offer, index){

let li = document.createElement("li");

let text = document.createElement("span");
text.textContent = offer;

// EDIT BUTTON
let editBtn = document.createElement("button");
editBtn.textContent = "Edit";
editBtn.onclick = function(){
editOffer(index);
};

// DELETE BUTTON
let deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.onclick = function(){
deleteOffer(index);
};

li.appendChild(text);
li.appendChild(editBtn);
li.appendChild(deleteBtn);

list.appendChild(li);

});
}

// =============================
// DELETE OFFER
// =============================
function deleteOffer(index){

let offers = JSON.parse(localStorage.getItem("offers")) || [];

offers.splice(index, 1);

localStorage.setItem("offers", JSON.stringify(offers));

loadOffers();
loadAdminOffers();
}

// =============================
// EDIT OFFER
// =============================
let editIndex = -1;

function editOffer(index){

let offers = JSON.parse(localStorage.getItem("offers")) || [];

document.getElementById("offerText").value = offers[index];

editIndex = index;
}

// =============================
// UPDATE OFFER
// =============================
function updateOffer(){

let offers = JSON.parse(localStorage.getItem("offers")) || [];

let value = document.getElementById("offerText").value.trim();

if(editIndex === -1){
alert("Select offer to edit");
return;
}

if(value === ""){
alert("Offer cannot be empty");
return;
}

offers[editIndex] = value;

localStorage.setItem("offers", JSON.stringify(offers));

// reset
editIndex = -1;
document.getElementById("offerText").value = "";

// refresh
loadOffers();
loadAdminOffers();
}
// ===========================================
// OFFER IMAGE MANAGEMENT
// ===========================================

let imageEditIndex = -1;

// Load images when page opens
window.addEventListener("load", function () {

    loadOffers();
    revealOnScroll();
    loadOfferImages();
    loadImageAdmin();

    // Show popup only once during this page session
    if (!sessionStorage.getItem("popupShown")) {

        setTimeout(function () {
            showOfferPopup();
        }, 1000);

    }

}); //=========================
// ADD OFFER IMAGE
// =========================
function addOfferImage() {

    let title = document.getElementById("offerTitle").value.trim();
    let description = document.getElementById("offerDescription").value.trim();

    let file = document.getElementById("offerImage").files[0];

    if (!title || !description || !file) {
        alert("Please fill all fields.");
        return;
    }

    let reader = new FileReader();

    reader.onload = function (e) {

        let images =
            JSON.parse(localStorage.getItem("offerImages")) || [];

        images.push({
            title: title,
            description: description,
            image: e.target.result
        });

        localStorage.setItem(
            "offerImages",
            JSON.stringify(images)
        );

        clearImageForm();

        loadOfferImages();

        loadImageAdmin();
    };

    reader.readAsDataURL(file);
}


// =========================
// LOAD OFFER IMAGES
// =========================
function loadOfferImages() {

    let gallery = document.getElementById("offerGallery");

    if (!gallery) return;

    let images =
        JSON.parse(localStorage.getItem("offerImages")) || [];

    gallery.innerHTML = "";

    if (images.length == 0) {
        gallery.innerHTML = "<h3>No Offers Available</h3>";
        return;
    }

    images.forEach(function (item) {

        gallery.innerHTML += `

        <div class="offer-card">

            <img src="${item.image}">

            <h3>${item.title}</h3>

            <p>${item.description}</p>

        </div>

        `;

    });

}


// =========================
// ADMIN IMAGE LIST
// =========================
function loadImageAdmin() {

    let list = document.getElementById("imageAdminList");

    if (!list) return;

    list.innerHTML = "";

    let images =
        JSON.parse(localStorage.getItem("offerImages")) || [];

    images.forEach(function (item, index) {

        list.innerHTML += `

        <li>

            <img src="${item.image}" width="70">

            <b>${item.title}</b>

            <button onclick="editOfferImage(${index})">
            Edit
            </button>

            <button onclick="deleteOfferImage(${index})">
            Delete
            </button>

        </li>

        `;

    });

}


// =========================
// EDIT IMAGE
// =========================
function editOfferImage(index) {

    let images =
        JSON.parse(localStorage.getItem("offerImages")) || [];

    document.getElementById("offerTitle").value =
        images[index].title;

    document.getElementById("offerDescription").value =
        images[index].description;

    imageEditIndex = index;

}


// =========================
// UPDATE IMAGE
// =========================
function updateOfferImage() {

    if (imageEditIndex == -1) {

        alert("Select image first.");

        return;

    }

    let title =
        document.getElementById("offerTitle").value.trim();

    let description =
        document.getElementById("offerDescription").value.trim();

    let file =
        document.getElementById("offerImage").files[0];

    if (!file) {

        alert("Please choose a new image.");

        return;

    }

    let reader = new FileReader();

    reader.onload = function (e) {

        let images =
            JSON.parse(localStorage.getItem("offerImages")) || [];

        images[imageEditIndex] = {

            title: title,
            description: description,
            image: e.target.result

        };

        localStorage.setItem(
            "offerImages",
            JSON.stringify(images)
        );

        imageEditIndex = -1;

        clearImageForm();

        loadOfferImages();

        loadImageAdmin();

    };

    reader.readAsDataURL(file);

}


// =========================
// DELETE IMAGE
// =========================
function deleteOfferImage(index) {

    let images =
        JSON.parse(localStorage.getItem("offerImages")) || [];

    images.splice(index, 1);

    localStorage.setItem(
        "offerImages",
        JSON.stringify(images)
    );

    loadOfferImages();

    loadImageAdmin();

}


// =========================
// CLEAR FORM
// =========================
function clearImageForm() {

    document.getElementById("offerTitle").value = "";

    document.getElementById("offerDescription").value = "";

    document.getElementById("offerImage").value = "";

}


// =========================
// POPUP
// =========================
function showOfferPopup() {

    let popup = document.getElementById("offerPopup");

    if (!popup) return;

    let images =
        JSON.parse(localStorage.getItem("offerImages")) || [];

    if (images.length == 0) return;

    document.getElementById("popupImage").src =
        images[0].image;

    popup.style.display = "flex";
}

// =========================
// CLOSE POPUP
// =========================
function closeOfferPopup() {

    let popup = document.getElementById("offerPopup");

    if (popup) {
        popup.style.display = "none";
    }

    // Don't show popup again in this page session
    sessionStorage.setItem("popupShown", "true");

}