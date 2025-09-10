// Open modal with certificate details

function openModal(certName) {

  document.getElementById("modal").style.display = "block";

  document.getElementById("modal-text").innerText = certName + " details will go here.";

}

// Close modal

function closeModal() {

  document.getElementById("modal").style.display = "none";

}

// Close modal if clicked outside content

window.onclick = function(event) {

  let modal = document.getElementById("modal");

  if (event.target === modal) {

    modal.style.display = "none";

  }

};