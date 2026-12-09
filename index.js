var contactFullNameInput = document.getElementById("fullName");
var contactPhoneNumberInput = document.getElementById("phoneNumber");
var contactEmailAddresInput = document.getElementById("emailAddress");
var contactAddresInput = document.getElementById("address");
var contactGroupInput = document.getElementById("group");
var contactNotesInput = document.getElementById("notes");
var contactCheckBoxInput = document.getElementById("isFavorite");
var contactEmergencyInput = document.getElementById("isEmergency");
var contactSearchInput = document.getElementById("searchInput");

var contactSaveBtnInput = document.getElementById("saveContactBtn");
var contactUpdateBtnInput = document.getElementById("updateContactBtn");

var totalContactsEl = document.getElementById("totalContacts");
var favoritesCountEl = document.getElementById("favoritesCount");
var emergencyCountEl = document.getElementById("emergencyCount");
var contactsCountEl = document.getElementById("contactsCount");

var rowDataEl = document.getElementById("rowData");
var favoritesListEl = document.getElementById("favoritesList");
var emergencyListEl = document.getElementById("emergencyList");

var currentIndex = 0;
var contactList = [];

if (localStorage.getItem("contactContainer") !== null) {
  contactList = JSON.parse(localStorage.getItem("contactContainer"));
}

function validation(inputEl, msgId) {
  var msgEl = document.getElementById(msgId);
  var val = inputEl.value.trim();
  var isValid = false;

  if (inputEl.id === "fullName") {
    isValid = /^[A-Za-z\u0600-\u06FF\s]{2,50}$/.test(val);
  } else if (inputEl.id === "phoneNumber") {
    isValid = /^20(10|11|12|15)[0-9]{8}$/.test(val);
  } else if (inputEl.id === "emailAddress") {
    isValid = val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  } else if (inputEl.id === "address") {
    isValid = val.length >= 2;
  } else if (inputEl.id === "group") {
    isValid = val !== "";
  } else if (inputEl.id === "notes") {
    isValid = true;
  }

  if (isValid) {
    inputEl.classList.remove("is-invalid");
    inputEl.classList.add("is-valid");
    if (msgEl) {
      msgEl.classList.add("d-none");
    }
    return true;
  } else {
    inputEl.classList.remove("is-valid");
    inputEl.classList.add("is-invalid");
    if (msgEl) {
      msgEl.classList.remove("d-none");
      msgEl.style.color = "red";
    }
    return false;
  }
}

function saveToLocalStorage() {
  localStorage.setItem("contactContainer", JSON.stringify(contactList));
}

function clearForm() {
  contactFullNameInput.value = "";
  contactPhoneNumberInput.value = "";
  contactEmailAddresInput.value = "";
  contactAddresInput.value = "";
  contactGroupInput.value = "";
  contactNotesInput.value = "";
  contactCheckBoxInput.checked = false;
  contactEmergencyInput.checked = false;

  contactFullNameInput.classList.remove("is-valid", "is-invalid");
  contactPhoneNumberInput.classList.remove("is-valid", "is-invalid");
  contactEmailAddresInput.classList.remove("is-valid", "is-invalid");
  contactAddresInput.classList.remove("is-valid", "is-invalid");
  contactGroupInput.classList.remove("is-valid", "is-invalid");
  contactNotesInput.classList.remove("is-valid", "is-invalid");
}

function updateCounters() {
  var total = contactList.length;
  var favCount = 0;
  var emerCount = 0;

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].isFavorite) {
      favCount++;
    }
    if (contactList[i].isEmergency) {
      emerCount++;
    }
  }

  if (totalContactsEl) totalContactsEl.innerHTML = total;
  if (favoritesCountEl) favoritesCountEl.innerHTML = favCount;
  if (emergencyCountEl) emergencyCountEl.innerHTML = emerCount;
  if (contactsCountEl) contactsCountEl.innerHTML = total;
}

function getInitials(fullName) {
  var parts = fullName.trim().split(/\s+/);
  var initials = "";

  for (var i = 0; i < parts.length && i < 2; i++) {
    if (parts[i].length > 0) {
      initials += parts[i][0].toUpperCase();
    }
  }

  return initials;
}

function addContact() {
  var fullNameVal = contactFullNameInput.value.trim();

  if (fullNameVal === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
      confirmButtonText: "OK"
    });
    return;
  }

  var isNameValid = validation(contactFullNameInput, "fullNameMsg");
  var isPhoneValid = validation(contactPhoneNumberInput, "phoneNumberMsg");
  var isEmailValid = validation(contactEmailAddresInput, "emailAddressMsg");
  var isAddressValid = validation(contactAddresInput, "addressMsg");
  var isGroupValid = validation(contactGroupInput, "groupMsg");
  var isNotesValid = validation(contactNotesInput, "notesMsg");

  if (
    !isNameValid ||
    !isPhoneValid ||
    !isEmailValid ||
    !isAddressValid ||
    !isGroupValid ||
    !isNotesValid
  ) {
    return;
  }

  var newContact = {
    initials: getInitials(fullNameVal),
    fullName: fullNameVal,
    phoneNumber: contactPhoneNumberInput.value.trim(),
    emailAddress: contactEmailAddresInput.value.trim(),
    address: contactAddresInput.value.trim(),
    group: contactGroupInput.value,
    notes: contactNotesInput.value.trim(),
    isFavorite: contactCheckBoxInput.checked,
    isEmergency: contactEmergencyInput.checked
  };

  contactList.push(newContact);
  saveToLocalStorage();
  displayContact();
  displayFavoritesAndEmergency();
  updateCounters();
  clearForm();

  Swal.fire({
    icon: "success",
    title: "Added!",
    text: "Contact has been added successfully.",
    confirmButtonText: "OK"
  });
}

if (contactSaveBtnInput) {
  contactSaveBtnInput.onclick = addContact;
}

function setFormForUpdate(index) {
  currentIndex = index;
  var item = contactList[index];

  if (!item) {
    return;
  }

  contactFullNameInput.value = item.fullName;
  contactPhoneNumberInput.value = item.phoneNumber;
  contactEmailAddresInput.value = item.emailAddress;
  contactAddresInput.value = item.address;
  contactGroupInput.value = item.group;
  contactNotesInput.value = item.notes;
  contactCheckBoxInput.checked = Boolean(item.isFavorite);
  contactEmergencyInput.checked = Boolean(item.isEmergency);

  if (contactSaveBtnInput) {
    contactSaveBtnInput.classList.add("d-none");
  }
  if (contactUpdateBtnInput) {
    contactUpdateBtnInput.classList.remove("d-none");
  }

  var modalEl = document.getElementById("addContactModal");
  if (modalEl && typeof bootstrap !== "undefined") {
    var modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
    modalInstance.show();
  }
}

function updateContact() {
  var fullNameVal = contactFullNameInput.value.trim();

  if (fullNameVal === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
      confirmButtonText: "OK"
    });
    return;
  }

  var isNameValid = validation(contactFullNameInput, "fullNameMsg");
  var isPhoneValid = validation(contactPhoneNumberInput, "phoneNumberMsg");
  var isEmailValid = validation(contactEmailAddresInput, "emailAddressMsg");
  var isAddressValid = validation(contactAddresInput, "addressMsg");
  var isGroupValid = validation(contactGroupInput, "groupMsg");
  var isNotesValid = validation(contactNotesInput, "notesMsg");

  if (
    !isNameValid ||
    !isPhoneValid ||
    !isEmailValid ||
    !isAddressValid ||
    !isGroupValid ||
    !isNotesValid
  ) {
    return;
  }

  contactList[currentIndex] = {
    initials: getInitials(fullNameVal),
    fullName: fullNameVal,
    phoneNumber: contactPhoneNumberInput.value.trim(),
    emailAddress: contactEmailAddresInput.value.trim(),
    address: contactAddresInput.value.trim(),
    group: contactGroupInput.value,
    notes: contactNotesInput.value.trim(),
    isFavorite: contactCheckBoxInput.checked,
    isEmergency: contactEmergencyInput.checked
  };

  saveToLocalStorage();
  displayContact();
  displayFavoritesAndEmergency();
  updateCounters();
  clearForm();

  if (contactUpdateBtnInput) {
    contactUpdateBtnInput.classList.add("d-none");
  }
  if (contactSaveBtnInput) {
    contactSaveBtnInput.classList.remove("d-none");
  }

  var modalEl = document.getElementById("addContactModal");
  if (modalEl && typeof bootstrap !== "undefined") {
    var modalInstance = bootstrap.Modal.getInstance(modalEl);
    if (modalInstance) {
      modalInstance.hide();
    }
  }

  Swal.fire({
    icon: "success",
    title: "Updated!",
    text: "Contact has been updated successfully.",
    confirmButtonText: "OK"
  });
}

if (contactUpdateBtnInput) {
  contactUpdateBtnInput.onclick = updateContact;
}

function deleteContact(index) {
  var targetContact = contactList[index];
  var contactName = targetContact ? targetContact.fullName : "this contact";

  Swal.fire({
    icon: "warning",
    title: "Delete Contact?",
    text: "Are you sure you want to delete " + contactName + "? This action cannot be undone.",
    showCancelButton: true,
    confirmButtonColor: "#dc3545",
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel"
  }).then(function (result) {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      saveToLocalStorage();
      displayContact();
      displayFavoritesAndEmergency();
      updateCounters();

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Contact has been deleted.",
        confirmButtonText: "OK"
      });
    }
  });
}

function toggleFavorite(index) {
  if (!contactList[index]) {
    return;
  }
  contactList[index].isFavorite = !contactList[index].isFavorite;
  saveToLocalStorage();
  displayContact();
  displayFavoritesAndEmergency();
  updateCounters();
}

function toggleEmergency(index) {
  if (!contactList[index]) {
    return;
  }
  contactList[index].isEmergency = !contactList[index].isEmergency;
  saveToLocalStorage();
  displayContact();
  displayFavoritesAndEmergency();
  updateCounters();
}

function displayContact() {
  var cartona = "";

  if (contactList.length === 0) {
    rowDataEl.innerHTML = `
      <div class="col-12 text-center py-5">
        <i class="fas fa-address-book fa-2x mb-2 text-secondary"></i>
        <h5 class="mb-1">No contacts found</h5>
        <p class="text-muted mb-0">Click "Add Contact" to get started</p>
      </div>
    `;
    return;
  }

  for (var i = 0; i < contactList.length; i++) {
    var favIconClass = contactList[i].isFavorite ? "fas fa-star text-warning" : "far fa-star";
    var emerIconClass = contactList[i].isEmergency ? "fas fa-heart text-danger" : "far fa-heart";
    var avatarInitials = contactList[i].initials || getInitials(contactList[i].fullName);

    cartona += `
      <div class="col-md-6">
        <div class="contact-card">
          <div class="contact-header">
            <div class="contact-avatar bg-danger">
              ${avatarInitials}
            </div>
            <div class="contact-info">
              <h4>${contactList[i].fullName}</h4>
            </div>
          </div>
          <div class="contact-details">
            <div class="contact-detail phone">
              <i class="fas fa-phone"></i>
              <span>${contactList[i].phoneNumber}</span>
            </div>
            <div class="contact-detail email">
              <i class="fas fa-envelope"></i>
              <span>${contactList[i].emailAddress}</span>
            </div>
            <div class="contact-detail address">
              <i class="fas fa-map-marker-alt"></i>
              <span>${contactList[i].address}</span>
            </div>
          </div>
          <div class="contact-tags">
            <span class="tag other">${contactList[i].group}</span>
            ${contactList[i].isEmergency ? '<span class="tag emergency">Emergency</span>' : ""}
          </div>
          <div class="contact-actions">
            <div class="contact-actions-left">
              <a class="contact-action call" title="Call" href="tel:${contactList[i].phoneNumber}">
                <i class="fas fa-phone"></i>
              </a>
              <a class="contact-action email" title="Email" href="mailto:${contactList[i].emailAddress}">
                <i class="fas fa-envelope"></i>
              </a>
            </div>
            <div class="contact-actions-right">
              <button class="contact-action favorite" title="Favorite" onclick="toggleFavorite(${i})">
                <i class="${favIconClass}"></i>
              </button>
              <button class="contact-action emergency" title="Emergency" onclick="toggleEmergency(${i})">
                <i class="${emerIconClass}"></i>
              </button>
              <button class="contact-action" title="Edit" onclick="setFormForUpdate(${i})">
                <i class="fas fa-edit"></i>
              </button>
              <button class="contact-action delete" title="Delete" onclick="deleteContact(${i})">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  rowDataEl.innerHTML = cartona;
}

function displayFavoritesAndEmergency() {
  var favHtml = "";
  var emerHtml = "";

  for (var i = 0; i < contactList.length; i++) {
    var avatarInitials = contactList[i].initials || getInitials(contactList[i].fullName);

    if (contactList[i].isFavorite) {
      favHtml += `
        <div class="sidebar-contact-card">
          <div class="sidebar-contact-avatar fav-avatar">${avatarInitials}</div>
          <div class="sidebar-contact-info">
            <h5>${contactList[i].fullName}</h5>
            <p>${contactList[i].phoneNumber}</p>
          </div>
          <a class="sidebar-call-btn favorites-call" title="Call" href="tel:${contactList[i].phoneNumber}">
            <i class="fas fa-phone"></i>
          </a>
        </div>
      `;
    }

    if (contactList[i].isEmergency) {
      emerHtml += `
        <div class="sidebar-contact-card">
          <div class="sidebar-contact-avatar emer-avatar">${avatarInitials}</div>
          <div class="sidebar-contact-info">
            <h5>${contactList[i].fullName}</h5>
            <p>${contactList[i].phoneNumber}</p>
          </div>
          <a class="sidebar-call-btn emergency-call" title="Call" href="tel:${contactList[i].phoneNumber}">
            <i class="fas fa-phone"></i>
          </a>
        </div>
      `;
    }
  }

  if (favoritesListEl) {
    favoritesListEl.innerHTML =
      favHtml !== ""
        ? favHtml
        : `<p class="text-muted small mb-0">No favorites yet</p>`;
  }

  if (emergencyListEl) {
    emergencyListEl.innerHTML =
      emerHtml !== ""
        ? emerHtml
        : `<p class="text-muted small mb-0">No emergency contacts</p>`;
  }
}

displayContact();
displayFavoritesAndEmergency();
updateCounters();




