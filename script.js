let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x')
    navbar.classList.toggle('active');
};
function addFeedback(event) {
  event.preventDefault();

  let name = document.getElementById("fname").value;
  let message = document.getElementById("fmessage").value;

  let feedback = {
    name: name,
    message: message
  };

  let list = document.getElementById("feedback-list");

  list.innerHTML += `<p><strong>${feedback.name}:</strong> ${feedback.message}</p>`;

  document.getElementById("fname").value = "";
  document.getElementById("fmessage").value = "";
}function handleContact(event) {
  event.preventDefault();

  let userData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value
  };

  console.log(userData);

  alert(
    "Name: " + userData.name + "\n" +
    "Email: " + userData.email + "\n" +
    "Phone: " + userData.phone + "\n" +
    "Subject: " + userData.subject + "\n" +
    "Message: " + userData.message
  );

  // clear form
  document.querySelector("form").reset();
}