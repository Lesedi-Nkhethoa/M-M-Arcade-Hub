const getElement = (id) => document.getElementById(id);

const contacts = [
  { label: "Hypeman", number: "27731709024", display: "073 170 9024" },
  { label: "Lesedi", number: "27723736965", display: "072 373 6965" },
];

const menuButton = getElement("menu");
const navigationLinks = getElement("links");
const recipientSelect = getElement("recipient");
const contactDetails = getElement("contact-details");

contacts.forEach((contact) => {
  const option = document.createElement("option");
  option.value = contact.number;
  option.textContent = contact.label;
  recipientSelect.append(option);

  const detail = document.createElement("p");
  detail.append(`${contact.label}: `);
  const phoneLink = document.createElement("a");
  phoneLink.href = `tel:+${contact.number}`;
  const phoneNumber = document.createElement("b");
  phoneNumber.textContent = contact.display;
  phoneLink.append(phoneNumber);
  detail.append(phoneLink);
  contactDetails.append(detail);
});

function setMenuOpen(isOpen) {
  navigationLinks.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
}

menuButton.addEventListener("click", () => {
  setMenuOpen(!navigationLinks.classList.contains("open"));
});

navigationLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenuOpen(false);
  }
});

document.querySelectorAll("[data-pick]").forEach((link) => {
  link.addEventListener("click", () => {
    getElement("topic").value = link.dataset.pick;
  });
});

getElement("form").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = getElement("name").value;
  const topic = getElement("topic").value;
  const message = getElement("msg").value;
  const whatsappMessage = `Hi M&M Arcade Hub, I'm ${name}. About: ${topic}. ${message}`;
  const recipient = getElement("recipient").value;

  window.open(
    `https://wa.me/${recipient}?text=${encodeURIComponent(whatsappMessage)}`,
    "_blank",
    "noopener"
  );
});

getElement("year").textContent = new Date().getFullYear();
