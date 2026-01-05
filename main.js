// function openModalContact() {
//   addContactButton.style.display = "block";
//   editContactButton.style.display = "none";
//   clearForm();
// }

var contactNameinput = document.getElementById("full-name");
var contactNumberinput = document.getElementById("phone-number");
var contactEmailinput = document.getElementById("email");
var contactAddressinput = document.getElementById("address");
var contactGroupinput = document.getElementById("group");
var contactNotesinput = document.getElementById("note-text");
var contactimageinput = document.getElementById("chang-photo");
var contactFavinput = document.getElementById("fav");
var contactEmarginput = document.getElementById("emerg");
var userlist = [];
var favlist = [];
var emerglist = [];

if (localStorage.getItem("contactlist")) {
  userlist = JSON.parse(localStorage.getItem("contactlist"));
  getemerg();
  getfav();
  displaycontact();
  displayfav();
  displayemerg();
  console.log(userlist);
  console.log(favlist);
  console.log(emerglist);
}

function Addcontact() {
  var usercontact = {
    username: contactNameinput.value,
    userphone: contactNumberinput.value,
    useremail: contactEmailinput.value,
    useraddress: contactAddressinput.value,
    usergroup: contactGroupinput.value,
    userfav: contactFavinput.checked,
    useremerg: contactEmarginput.checked,
  };

  userlist.push(usercontact);
  localStorage.setItem("contactlist", JSON.stringify(userlist));

  getfav();
  getemerg();
  displaycontact();
  displayfav();
  displayemerg();
}

function displaycontact() {
  var cartona = ``;
  for (let i = 0; i < userlist.length; i++) {
    cartona += ` <div class="col-md-6">
              <div class="contact-card">
                <div class="contact-header">
                  <div class="contact-avatar blue">
                     <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              alt="User"
              class="user-avatar"
            />
                  
                  </div>
                  <div class="flex-grow-1">
                    <h3 class="contact-name">${userlist[i].username}</h3>
                  </div>
                </div>
                <div class="contact-info">
                  <i class="bi bi-telephone-fill"></i>
                  <span>${userlist[i].userphone}</span>
                </div>
                <div class="contact-info">
                  <i class="bi bi-envelope-fill"></i>
                  <span>${userlist[i].useremail}</span>
                </div>
                <div class="contact-info">
                  <i class="bi bi-geo-alt-fill"></i>
                  <span>${userlist[i].useraddress}</span>
                </div>
                <div class="contact-tags">
                  <span class="tag friends">${userlist[i].usergroup}</span>
                  <span class="tag emergency"
                    ><i class="bi bi-heart-fill"></i></span
                  >
                </div>
                </div>

<div class="d-flex gap-3 align-items-center mt-2">
${
  userlist[i].userfav
    ? `<button onclick="togglefav(${i})" class="border-0 bg-transparent">
    <i style="color:yellow" class="fa-solid fa-star"></i>
  </button>
`
    : ` <button  onclick="togglefav(${i})" class="border-0 bg-transparent">
    <i class="fa-regular fa-star text-secondary"></i>
  </button>`
}
  ${
    userlist[i].useremerg
      ? ` <button onclick="toggleemerg(${i})" class="border-0 bg-transparent">
    <i style="color:red" class="fa-solid fa-heart "></i>
  </button>`
      : ` <button onclick="toggleemerg(${i})" class="border-0 bg-transparent">
    <i class="fa-regular fa-heart text-secondary"></i>
  </button>`
  }
 

  <button onclick=" updateitem(${i})" data-bs-toggle="modal"
              data-bs-target="#action-contact" class="border-0 bg-transparent">
    <i class="fa-solid fa-pen text-secondary"></i>
  </button>

  <button onclick="deleteitem(${i})" class="border-0 bg-transparent">
    <i class="fa-solid fa-trash text-secondary"></i>
  </button>

</div>
              </div>
            </div>`;
  }
  document.getElementById("contact-card").innerHTML = cartona;
  document.getElementById("total").innerHTML = userlist.length;
}

checkitem();

function checkitem() {
  if (userlist.length == 0) {
    document.getElementById("contact").innerHTML = "no item";
  }
}

function getfav() {
  favlist = [];
  for (let i = 0; i < userlist.length; i++) {
    if (userlist[i].userfav) {
      favlist.push(userlist[i]);
    }
  }
}

function displayfav() {
  var cartona = ``;
  for (let i = 0; i < favlist.length; i++) {
    cartona += `  <div
                    class="contact p-2 d-flex align-items-center justify-content-between gap-2 rounded-3"
                  >
                    <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              alt="User"
              class="user-avatar"
            />

                    <div class="contact-info me-auto">
                      <h6 class="small fw-medium mb-0">${favlist[i].username}</h6>
                      <p class="text-secondary m-0">${favlist[i].userphone}</p>
                    </div>

                    <button class="call-btn red">
                  <i class="bi bi-telephone-fill"></i>
                </button>
                  </div> `;
  }
  document.getElementById("favorite").innerHTML = cartona;
  document.getElementById("favcount").innerHTML = favlist.length;
}

function getemerg() {
  emerglist = [];
  for (let i = 0; i < userlist.length; i++) {
    if (userlist[i].useremerg) {
      emerglist.push(userlist[i]);
    }
  }
}

function displayemerg() {
  var cartona = ``;
  for (let i = 0; i < emerglist.length; i++) {
    cartona += `  <div
                    class="contact p-2 d-flex align-items-center justify-content-between gap-2 rounded-3"
                  >
                    <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              alt="User"
              class="user-avatar"
            />

                    <div class="contact-info me-auto">
                      <h6 class="small fw-medium mb-0">${emerglist[i].username}</h6>
                      <p class="text-secondary m-0">${emerglist[i].userphone}</p>
                    </div>

                    <button class="call-btn red">
                  <i class="bi bi-telephone-fill"></i>
                </button>
                  </div> `;
  }
  document.getElementById("emergency").innerHTML = cartona;
  document.getElementById("emergcount").innerHTML = emerglist.length;
}

function togglefav(index) {
  userlist[index].userfav = !userlist[index].userfav;
  localStorage.setItem("contactlist", JSON.stringify(userlist));
  getfav();
  displaycontact();
  displayfav();
}

function toggleemerg(index) {
  userlist[index].useremerg = !userlist[index].useremerg;
  localStorage.setItem("contactlist", JSON.stringify(userlist));
  getemerg();
  displaycontact();
  displayemerg();
}

function deleteitem(index) {
  userlist.splice(index, 1);
  localStorage.setItem("contactlist", JSON.stringify(userlist));
  getfav();
  getemerg();
  displaycontact();
  displayfav();
  displayemerg();
  checkitem();
}

var cureentindex;
function updateitem(index) {
  cureentindex = index;
  document.getElementById("add-contact").classList.replace("d-block", "d-none");
  document
    .getElementById("update-contact")
    .classList.replace("d-none", "d-block");

  contactNameinput.value = userlist[index].username;
  contactNumberinput.value = userlist[index].userphone;
  contactEmailinput.value = userlist[index].useremail;
  contactAddressinput.value = userlist[index].useraddress;
  contactGroupinput.value = userlist[index].usergroup;
  contactFavinput.checked = userlist[index].userfav;
  contactEmarginput.checked = userlist[index].useremerg;
}
function updatecontact() {
  var usercontact = {
    username: contactNameinput.value,
    userphone: contactNumberinput.value,
    useremail: contactEmailinput.value,
    useraddress: contactAddressinput.value,
    usergroup: contactGroupinput.value,
    userfav: contactFavinput.checked,
    useremerg: contactEmarginput.checked,
  };
  userlist.splice(cureentindex, 1, usercontact);
  localStorage.setItem("contactlist", JSON.stringify(userlist));
  getfav();
  getemerg();
  displaycontact();
  displayfav();
  displayemerg();
  document.getElementById("add-contact").classList.replace("d-none", "d-block");
  document
    .getElementById("update-contact")
    .classList.replace("d-block", "d-none");
  document
    .getElementById("action-contact")
    .addEventListener("hidden.bs.modal", function () {
      document
        .getElementById("add-contact")
        .classList.replace("d-none", "d-block");
      document
        .getElementById("update-contact")
        .classList.replace("d-block", "d-none");
      clear();
    });
}

function clear() {
  contactNameinput.value = null;
  contactNumberinput.value = null;
  contactEmailinput.value = null;
  contactAddressinput.value = null;
  contactGroupinput.value = null;
  contactFavinput.checked = null;
  contactEmarginput.checked = null;
}
var searchinput = document.getElementById("search-input");
function search() {
  var cartona = "";
  for (let i = 0; i < userlist.length; i++) {
    if (
      userlist[i].username.toLocaleLowerCase().includes(searchinput.value) ||
      userlist[i].userphone.includes(searchinput.value) ||
      userlist[i].useremail
        .toLocaleLowerCase()
        .includes(searchinput.value.toLocaleLowerCase())
    ) {
      cartona += ` <div class="col-md-6">
              <div class="contact-card">
                <div class="contact-header">
                  <div class="contact-avatar blue">
                     <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              alt="User"
              class="user-avatar"
            />
                  
                  </div>
                  <div class="flex-grow-1">
                    <h3 class="contact-name">${userlist[i].username}</h3>
                  </div>
                </div>
                <div class="contact-info">
                  <i class="bi bi-telephone-fill"></i>
                  <span>${userlist[i].userphone}</span>
                </div>
                <div class="contact-info">
                  <i class="bi bi-envelope-fill"></i>
                  <span>${userlist[i].useremail}</span>
                </div>
                <div class="contact-info">
                  <i class="bi bi-geo-alt-fill"></i>
                  <span>${userlist[i].useraddress}</span>
                </div>
                <div class="contact-tags">
                  <span class="tag friends">${userlist[i].usergroup}</span>
                  <span class="tag emergency"
                    ><i class="bi bi-heart-fill"></i></span
                  >
                </div>
                </div>

<div class="d-flex gap-3 align-items-center mt-2">
${
  userlist[i].userfav
    ? `<button onclick="togglefav(${i})" class="border-0 bg-transparent">
    <i style="color:yellow" class="fa-solid fa-star"></i>
  </button>
`
    : ` <button  onclick="togglefav(${i})" class="border-0 bg-transparent">
    <i class="fa-regular fa-star text-secondary"></i>
  </button>`
}
  ${
    userlist[i].useremerg
      ? ` <button onclick="toggleemerg(${i})" class="border-0 bg-transparent">
    <i style="color:red" class="fa-solid fa-heart "></i>
  </button>`
      : ` <button onclick="toggleemerg(${i})" class="border-0 bg-transparent">
    <i class="fa-regular fa-heart text-secondary"></i>
  </button>`
  }
 

  <button onclick=" updateitem(${i})" data-bs-toggle="modal"
              data-bs-target="#action-contact" class="border-0 bg-transparent">
    <i class="fa-solid fa-pen text-secondary"></i>
  </button>

  <button onclick="deleteitem(${i})" class="border-0 bg-transparent">
    <i class="fa-solid fa-trash text-secondary"></i>
  </button>

</div>
              </div>
            </div>`;
    }
  }
  document.getElementById("contact-card").innerHTML = cartona;
}
