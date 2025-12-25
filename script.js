 
//  menu toggle functionality
 const menu = document.getElementById("bars");
  const navLinks = document.querySelector(".navLinks");
  const icon = menu.querySelector("i");

  menu.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
  });


  // contact form submission handling
  const contactButton = document.querySelector(".contactUs");
  contactButton.addEventListener("click", () => {
    const name = document.getElementById("userName");
    const email = document.getElementById("userEmail");
    const message = document.getElementById("userMessage");
    const formMessage = document.getElementById("formMessage");
    
    if (name.value && email.value && message.value) {
      contactButton.disabled = true;
    contactButton.textContent = "Sending...";
    setTimeout(() => {
      contactButton.disabled = false;
      contactButton.textContent = "Send";
    }, 2000);
      setTimeout(() => {
        formMessage.style.color = "white";
        formMessage.textContent =  `Thank you, ${name.value}! Your message has been sent.`
      }, 2000);
       name.value = "";
       email.value = "";
       message.value = "";  
    }
    else {
      formMessage.style.color = "red";
      formMessage.textContent = "Please fill in all fields before sending your message."
    } 
    setTimeout(() => {
      formMessage.textContent = "";
    }, 6000);
      
  });


  // scroll to contact section on get started button click
const getStartBtn = document.querySelector(".getStart");
const contactSection = document.querySelector("#contact");

getStartBtn.addEventListener("click", () => {
  contactSection.scrollIntoView({
    behavior: "smooth"
  });
});
