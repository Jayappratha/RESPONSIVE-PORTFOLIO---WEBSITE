// toggle icon navbar
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}


const h3 = document.querySelector(".text-animate h3");

const texts = [
  "Python FullStack Developer",
  "Front End Developer",
  "Back End Developer",
  "Software Developer"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentText = texts[textIndex];

  if (!isDeleting) {
    h3.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentText.length) {
      setTimeout(() => isDeleting = true, 1200);
    }
  } 
  else {
    h3.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 60 : 100);
}

typeEffect();

// scroll sections
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 100;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            // active navbar links
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
            // active sections for animation on scroll
            sec.classList.add('show-animate');
        }
        // if want to animation that repeats on scroll use this
        else {
            sec.classList.remove('show-animate');
        }
    });

    // sticky navbar
    let header = document.querySelector('header');

    header.classList.toggle('sticky', window.scrollY > 100);

    // remove toggle icon and navbar when click navbar links (scroll)
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');

    // animation footer on scroll
    let footer = document.querySelector('footer');

    footer.classList.toggle('show-animate', this.innerHeight + this.scrollY >= document.scrollingElement.scrollHeight);
}






// script.js

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector(".contact form");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const inputs = form.querySelectorAll("input");
        const textarea = form.querySelector("textarea");

        const name    = inputs[0].value;
        const email   = inputs[1].value;
        const mobile  = inputs[2].value;
        const subject = inputs[3].value;
        const message = textarea.value;

        const templateParams = {
            from_name: name,
            from_email: email,
            mobile_number: mobile,
            email_subject: subject,
            message: message
        };

        emailjs.send(
            "service_ifzlr1s",
            "template_1yq2m75",
            templateParams
        ).then(function () {

            // success message 
            let msg = document.getElementById("success-msg");

            if (!msg) {
                msg = document.createElement("p");
                msg.id = "success-msg";
                msg.style.marginTop = "15px";
                msg.style.color = "#00ff99";
                msg.style.textAlign = "center";
                form.appendChild(msg);
            }

            msg.textContent = "Successfully submitted ✅";

            form.reset();

        }).catch(function (error) {

            console.log("EmailJS error:", error);

            alert("Something went wrong ❌");
        });
    });

});




