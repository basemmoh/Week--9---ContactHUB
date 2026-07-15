function initializeTooltips() {
  const tooltipTriggerList = document.querySelectorAll(
    '[data-bs-toggle="tooltip"]',
  );

  tooltipTriggerList.forEach((el) => {
    new bootstrap.Tooltip(el, {
      placement: "bottom",
      fallbackPlacements: [],
      container: "body",
      delay: {
        show: 500,
        hide: 100,
      },
    });
  });
}
var contactImage = document.getElementById("contactImage");
var contactName = document.getElementById("contactName");
var contactPhone = document.getElementById("contactPhone");
var contactEmail = document.getElementById("contactEmail");
var contactAddress = document.getElementById("contactAddress");
var contactGroup = document.getElementById("contactGroup");
var contactNotes = document.getElementById("contactNotes");
var favoriteCheckbox = document.getElementById("favoritecheckbox");
var emergencyCheckbox = document.getElementById("emergencycheckbox");

var contactRow = document.getElementById("contactRow");
var favoritesRow = document.getElementById("favoritesRow");
var emergencyRow = document.getElementById("emergencyRow");
var SaveForm = document.getElementById("SaveForm");
var overlay = document.getElementById("overlay");
var closeForm = document.getElementsByClassName("close-form");
var submitBtn = document.getElementById("Add-btn");
var updateBtn = document.getElementById("updateBtn");
var contactList = JSON.parse(localStorage.getItem("Contacts")) || [];
var favoritesList = JSON.parse(localStorage.getItem("Favorites")) || [];
var emergencyList = JSON.parse(localStorage.getItem("Emergency")) || [];
var updateFlag = false;
var UpdateIndex;
displayContacts();
displayFavorites();
displayEmergency();
numofcontact();
initializeTooltips();
function numofcontact() {
  document.getElementById("numofcontact").innerText =
    `Manage and organize your ${contactList.length} contacts`;
  document.getElementById("totalID").innerHTML =
    `<h6 class="text-secondary m-0">TOTAL</h6>
                <p class="m-0 fs-3 fw-bold">${contactList.length}</p>`;
  document.getElementById("favoritestotal").innerHTML =
    `<h6 class="text-secondary m-0">FAVORITES</h6>
                <p class="m-0 fs-3 fw-bold">${favoritesList.length}</p>`;
  document.getElementById("emergencytotal").innerHTML =
    `<h6 class="text-secondary m-0">EMERGENCY</h6>
                <p class="m-0 fs-3 fw-bold">${emergencyList.length}</p>`;
}
function addContact() {
  var flag = true;
  if (
    updateFlag === true &&
    ValidateAllInputs(contactName) &&
    ValidateAllInputs(contactPhone) &&
    ValidateAllInputs(contactEmail)
  ) {
    var contact = {
      contactImage: contactImage.value,
      contactName: contactName.value,
      contactPhone: contactPhone.value,
      contactEmail: contactEmail.value,
      contactAddress: contactAddress.value,
      contactGroup: contactGroup.value,
      contactNotes: contactNotes.value,
      favoriteCheckbox: favoriteCheckbox.checked,
      emergencyCheckbox: emergencyCheckbox.checked,
    };
    contactList[UpdateIndex] = contact;
    localStorage.setItem("Contacts", JSON.stringify(contactList));
    ClearData();
    displayContacts();
    removeForm();
    Swal.fire({
      icon: "success",
      title: "Updated!",
      text: "contact has been updated successfully.",
      timer: 1500,
      showConfirmButton: false,
    });
  } else if (
    updateFlag === false &&
    ValidateAllInputs(contactName) &&
    ValidateAllInputs(contactPhone) &&
    ValidateAllInputs(contactEmail)
  ) {

    for (var i = 0; i < contactList.length; i++) {
      if (contactList[i].contactPhone == contactPhone.value) {
        Swal.fire({
          icon: "error",
          title: "Duplicate Phone Number",
          text: `A contact with this phone number already exists: ${contactList[i].contactName}`,
        });
        flag = false;
        break;
      } else {
        flag = true;
      }
    }
    if (flag == true) {
      var contact = {
        contactImage: contactImage.files[0]
          ? `avatars/${contactImage.files[0].name}`
          : ``,
        contactName: contactName.value,
        contactPhone: contactPhone.value,
        contactEmail: contactEmail.value,
        contactAddress: contactAddress.value,
        contactGroup: contactGroup.value,
        contactNotes: contactNotes.value,
        favoriteCheckbox: favoriteCheckbox.checked,
        emergencyCheckbox: emergencyCheckbox.checked,
      };
      contactList.push(contact);
      displayContacts();
      var newIndex = contactList.length - 1;
      if (contact.favoriteCheckbox) {
        addFavorite(newIndex);
      }
      if (contact.emergencyCheckbox) {
        addEmergency(newIndex);
      }
      localStorage.setItem("Contacts", JSON.stringify(contactList));
      console.log("ffa")

      ClearData();
      displayContacts();
      displayFavorites();
      displayEmergency();
      numofcontact();
      removeForm();
      initializeTooltips();
      Swal.fire({
        icon: "success",
        title: "Added!",
        text: "Contact has been added successfully.",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  } else if (!ValidateAllInputs(contactName)) {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
    });
  } else if (!ValidateAllInputs(contactPhone)) {
    Swal.fire({
      icon: "error",
      title: "Missing Phone",
      text: "Please enter a phone number!",
    });
  }
  updateFlag = false;
}
function ClearData() {
  contactName.value = "";
  contactPhone.value = "";
  contactEmail.value = "";
  contactAddress.value = "";
  contactGroup.value = "";
  contactNotes.value = "";
}

function displayForm() {
  overlay.classList.remove("d-none");
  SaveForm.classList.remove("d-none");
}

function removeForm() {
  overlay.classList.add("d-none");
  SaveForm.classList.add("d-none");
}

function displayContacts(element) {
  var text = element ? element.value : "";
  var box = "";

  var email = "";
  var address = "";
  var group = "";
  var images = "";
  var emailIcon = "";
  var favorite = false;
  var emergency = false;
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].contactEmail) {
      email = `<div class="d-flex pt-3 gap-2">
                  <div>
                    <span class="email-color email-bgColor p-2 rounded-3"
                      ><i class="fa-solid fa-2xs fa-envelope"></i
                    ></span>
                  </div>
                  <p class="text-secondary">${contactList[i].contactEmail}</p>
                </div>`;
      emailIcon = `<a
                      href="mailto:basemabdelghanhy@gmail.com"
                      class="p-2 rounded-3 card-mail-bg"
                      data-bs-toggle="tooltip"
                      data-bs-placement="bottom"
                      data-bs-title="Email"
                    >
                      <i class="fa-solid fa-xs fa-envelope"></i>
                    </a>`;
    } else {
      email = `<br> <br> `;
      emailIcon = "";
    }
    if (contactList[i].contactAddress) {
      address = `<div class="d-flex pt-3 gap-2">
                  <div>
                    <span class="text-success friends-bgcolor p-2 rounded-3"
                      ><i class="fa-solid fa-2xs fa-location-dot"></i
                    ></span>
                  </div>
                  <p class="text-secondary">${contactList[i].contactAddress}</p>
                </div>`;
    } else {
      address = `<br> <br> <br>`;
    }
    if (
      contactList[i].contactGroup != "Select a group" &&
      contactList[i].contactGroup != ""
    ) {
      group = `<p
                    class="text-success friends-bgcolor p-2 fw-semibold rounded-3"
                  >
                    ${contactList[i].contactGroup}
                  </p>`;
    } else {
      group = `<br>`;
    }
    if (contactList[i].contactImage) {
      images = `<div
                    class="rounded-4 w-25 position-relative"
                  >
                  <div class="inner">
                    <img src="${contactList[i].contactImage}" alt="avatar" class="w-100 rounded-4">
                  </div>
                    `;
    } else {
      images = `<div
                    class="bg-danger rounded-4 pt-4 pb-1 px-4 position-relative"
                  >
                    <p class="text-white fw-bold">${contactList[i].contactName[0]}</p>`;
    }
    var favoriteClass = contactList[i].favoriteCheckbox ? "" : "d-none";

    var emergencyClass = contactList[i].emergencyCheckbox ? "" : "d-none";
    if (
      contactList[i].contactName.toLowerCase().includes(text.toLowerCase()) ||
      contactList[i].contactEmail.toLowerCase().includes(text.toLowerCase()) ||
      contactList[i].contactPhone.toLowerCase().includes(text.toLowerCase())
    ) {
      box += `<div class="col-12 col-sm-6 card-main">
              <div class="inner bg-white rounded-top-4 p-3">
                <div class="d-flex gap-3">
                  
                    ${images}
                    <span
                      class="favorites-color text-white rounded-circle px-1 top-0 position-absolute end-0 border border-3 border-white d-none favoriteIcon" 
                      ><i class="fa-solid fa-2xs fa-star"></i
                    ></span>
                    <span
                      class="emergency-color text-white rounded-circle px-1 bottom-0 position-absolute end-0 border border-3 border-white d-none emergencyIcon" 
                      ><i class="fa-solid fa-2xs fa-heart-pulse"></i
                    ></span>
                  </div>
                  <div>
                    <p class="fw-bold">${contactList[i].contactName}</p>
                    <div class="d-flex gap-2">
                      <div>
                        <span
                          class="text-primary bg-primary-subtle p-1 rounded-3"
                          ><i class="fa-solid fa-xs fa-phone"></i
                        ></span>
                      </div>
                      <p class="text-secondary">${contactList[i].contactPhone}</p>
                    </div>
                  </div>
                </div>
                ${email}
                ${address}
                <div class="d-flex gap-2">
                  ${group}
                  <div class="d-flex d-none emergencyMark">
                    <div class="mt-2">
                      <span
                        class="text-danger p-2 rounded-start-3 bg-danger-subtle"
                        ><i class="fa-solid fa-xs fa-heart-pulse"></i
                      ></span>
                    </div>
                    <p class="text-danger p-1 rounded-end-3 bg-danger-subtle">
                      Emergency
                    </p>
                  </div>
                </div>
              </div>
              <div class="border-bottom border-2"></div>
              <div class="bg-card-btm p-4">
                <div class="d-flex justify-content-between">
                  <div>
                    <a
                      href="tel:+01013126164"
                      class="p-2 rounded-3 card-call-bg"
                      data-bs-toggle="tooltip"
                      data-bs-placement="bottom"
                      data-bs-title="Call"
                      ><i class="fa-solid fa-xs fa-phone"></i
                    ></a>
                    ${emailIcon}
                  </div>
                  <div>
                    <button
                      class="p-2 rounded-3 btn star-btn"
                      data-bs-toggle="tooltip"
                      data-bs-placement="bottom"
                      data-bs-title="Favorite"
                      onclick= "addFavorite(${i},this)"
                    >
                      <i class="fa-regular fa-star"></i>
                    </button>
                    <button
                      class="p-2 rounded-3 btn heart-btn"
                      data-bs-toggle="tooltip"
                      data-bs-placement="bottom"
                      data-bs-title="Emergency"
                      onclick = "addEmergency(${i},this)"
                    >
                      <i class="fa-regular fa-heart"></i>
                    </button>
                    <button
                      class="p-2 rounded-3 btn pen-btn"
                      data-bs-toggle="tooltip"
                      data-bs-placement="bottom"
                      data-bs-title="Edit"
                      onclick = "fillInputsWithData(${i})"
                    >
                      <i class="fa-solid fa-pen"></i>
                    </button>
                    <button
                      class="p-2 rounded-3 btn delete-btn"
                      data-bs-toggle="tooltip"
                      data-bs-placement="bottom"
                      data-bs-title="Delete"
                      onclick = "deleteThisContact(${i})"
                    >
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>`;
    }
  }
  contactRow.innerHTML = box;
}

function addFavorite(index, element) {
  var flag = -1;
  for (var i = 0; i < favoritesList.length; i++) {
    if (favoritesList[i].favoriteIndex === index) {
      flag = i;
      break;
    }
  }
  if (flag === -1) {
    var favorites = {
      contactName: contactList[index].contactName,
      contactPhone: contactList[index].contactPhone,
      contactImage: contactList[index].contactImage,
      favoriteIndex: index,
    };
    document
      .getElementsByClassName("favoriteIcon")
    [index].classList.remove("d-none");
    favoritesList.push(favorites);
    if (element) {
      element.innerHTML = `<i class="fa-solid fa-star"></i>`;
    }
  } else {
    favoritesList.splice(flag, 1);
    document
      .getElementsByClassName("favoriteIcon")
    [index].classList.add("d-none");
    if (element) {
      element.innerHTML = `<i class="fa-regular fa-star"></i>`;
    }
  }
  localStorage.setItem("Favorites", JSON.stringify(favoritesList));
  displayFavorites();
  numofcontact();
  initializeTooltips();
}

function displayFavorites() {
  var box = "";
  var images = "";
  if (favoritesList.length === 0) {
    box = `<div class="col-12 col-sm-6 col-xl-12 p-2">
                  <div
                    class="p-5 text-center"
                  >
                    <p class="text-secondary"> No favorites yet</p>
                  </div>
                </div>`;
  }
  for (var i = 0; i < favoritesList.length; i++) {
    if (favoritesList[i].contactImage) {
      images = `<div
                    class="rounded-4 w-40 position-relative"
                  >
                  <div class="inner">
                    <img src="${favoritesList[i].contactImage}" alt="avatar" class="w-100 rounded-4">
                  </div>
                  </div>
                    `;
    } else {
      images = ` <p class="bg-danger rounded-3 p-2 text-white fw-bold">
                        ${favoritesList[i].contactName[0]}
                      </p>`;
    }
    box += `<div class="col-12 col-sm-6 col-xl-12 p-2">
                  <div
                    class="p-2 d-flex gap-3 justify-content-between align-items-center rounded-4 favorite-card"
                  >
                    <div class="d-flex gap-2">
                      ${images}
                      <div>
                        <p class="fw-bold m-0">${favoritesList[i].contactName}</p>
                        <div class="d-flex gap-2">
                          <p class="text-secondary m-0">${favoritesList[i].contactPhone}</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <a href="tel:+201013126164" class="p-2 rounded-3"
                        ><i class="fa-solid fa-xs fa-phone"></i
                      ></a>
                    </div>
                  </div>
                </div>`;
    for (var j = 0; j < contactList.length; j++) {
      if (favoritesList[i].favoriteIndex === j) {
        document
          .getElementsByClassName("favoriteIcon")
        [j].classList.remove("d-none");
      }
    }
  }
  favoritesRow.innerHTML = box;
}

function addEmergency(index, element) {
  var flag = -1;
  for (var i = 0; i < emergencyList.length; i++) {
    if (emergencyList[i].emergencyIndex === index) {
      flag = i;
      break;
    }
  }
  if (flag === -1) {
    var emergency = {
      contactName: contactList[index].contactName,
      contactPhone: contactList[index].contactPhone,
      contactImage: contactList[index].contactImage,
      emergencyIndex: index,
    };
    document
      .getElementsByClassName("emergencyIcon")
    [index].classList.remove("d-none");
    document
      .getElementsByClassName("emergencyMark")
    [index].classList.remove("d-none");
    if (element) {
      element.innerHTML = `<i class="fa-solid fa-heart-pulse"></i>`;
    }
    emergencyList.push(emergency);
  } else {
    emergencyList.splice(flag, 1);
    document
      .getElementsByClassName("emergencyIcon")
    [index].classList.add("d-none");
    document
      .getElementsByClassName("emergencyMark")
    [index].classList.add("d-none");
    if (element) {
      element.innerHTML = `<i class="fa-regular fa-heart"></i>`;
    }
  }
  localStorage.setItem("Emergency", JSON.stringify(emergencyList));
  displayEmergency();
  numofcontact();
  initializeTooltips();
}

function displayEmergency() {
  var box = "";
  var images = "";
  if (emergencyList.length === 0) {
    box = `<div class="col-12 col-sm-6 col-xl-12 p-2">
                <div
                    class="p-5 text-center"
                  >
                    <p class="text-secondary"> No emergency contacts</p>
                  </div>
                </div>`;
  }

  for (var i = 0; i < emergencyList.length; i++) {
    if (emergencyList[i].contactImage) {
      images = `<div
                    class="rounded-4 w-40 position-relative"
                  >
                  <div class="inner">
                    <img src="${emergencyList[i].contactImage}" alt="avatar" class="w-100 rounded-4">
                  </div>
                  </div>
                    `;
    } else {
      images = ` <p class="bg-danger rounded-3 p-2 text-white fw-bold">
                        ${emergencyList[i].contactName[0]}
                      </p>`;
    }
    box += ` <div class="col-12 col-sm-6 col-xl-12 p-2">
                  <div
                    class="p-2 d-flex gap-3 justify-content-between align-items-center rounded-4 emergency-card"
                  >
                    <div class="d-flex gap-2">
                      ${images}
                      <div>
                        <p class="fw-bold m-0">${emergencyList[i].contactName}</p>
                        <div class="d-flex gap-2">
                          <p class="text-secondary m-0">${emergencyList[i].contactPhone}</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <a href="tel:+201013126164" class="p-2 rounded-3"
                        ><i class="fa-solid fa-xs fa-phone"></i
                      ></a>
                    </div>
                  </div>
                </div>`;
    for (var j = 0; j < contactList.length; j++) {
      if (emergencyList[i].emergencyIndex === j) {
        document
          .getElementsByClassName("emergencyIcon")
        [j].classList.remove("d-none");
        document
          .getElementsByClassName("emergencyMark")
        [j].classList.remove("d-none");
      }
    }
  }
  emergencyRow.innerHTML = box;
}

function deleteThisContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${contactList[index].contactName}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#6c757d",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      localStorage.setItem("Contacts", JSON.stringify(contactList));
      displayContacts();
      for (var i = favoritesList.length - 1; i >= 0; i--) {
        if (favoritesList[i].favoriteIndex === index) {
          favoritesList.splice(i, 1);
        } else if (favoritesList[i].favoriteIndex > index) {
          favoritesList[i].favoriteIndex--;
        }
      }
      localStorage.setItem("Favorites", JSON.stringify(favoritesList));
      for (var i = emergencyList.length - 1; i >= 0; i--) {
        if (emergencyList[i].emergencyIndex === index) {
          emergencyList.splice(i, 1);
        } else if (emergencyList[i].emergencyIndex > index) {
          emergencyList[i].emergencyIndex--;
        }
      }
      localStorage.setItem("Emergency", JSON.stringify(emergencyList));
      displayFavorites();
      displayEmergency();
      numofcontact();
      initializeTooltips();
      Swal.fire({
        title: "Deleted!",
        text: "The contact has been deleted.",
        icon: "success",
      });
    }
  });
}

function fillInputsWithData(index) {
  displayForm();
  UpdateIndex = index;
  contactName.value = contactList[index].contactName;
  contactPhone.value = contactList[index].contactPhone;
  contactEmail.value = contactList[index].contactEmail;
  contactAddress.value = contactList[index].contactAddress;
  contactGroup.value = contactList[index].contactGroup;
  contactNotes.value = contactList[index].contactNotes;
  updateFlag = true;
}

function ValidateAllInputs(element) {
  var regex = {
    contactName: /^[a-zA-Z ]{2,50}$/,
    contactPhone: /^(?:\+20|0020|0)?1[0125]\d{8}$/,
    contactEmail: /^([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})?$/,
  };
  var alertMsgs = element.nextElementSibling;
  if (regex[element.id].test(element.value)) {
    alertMsgs.classList.add("d-none");
    return true;
  } else {
    alertMsgs.classList.remove("d-none");
    return false;
  }
}
