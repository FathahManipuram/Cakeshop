(function(){
    emailjs.init("d3tl5e1vg8KfS18wC"); // from EmailJS dashboard
  })();

  document.getElementById("contact-form").addEventListener("submit", function(e){
    e.preventDefault();


    let name= document.getElementById("name").value.trim();
    let email= document.getElementById("email").value.trim();
    let subject= document.getElementById("subject").value.trim();
    let message= document.getElementById("message").value.trim();

    let nameRegex = /^[A-Za-z ]{2,30}$/;
    let emailRegex= /^[a-z0-9._%+-]+@[a-z0-9-]+\.[a-z]{2,}$/;
    let subjectRegex= /^[A-Za-z0-9 .,!?'()\n]{10,30}$/;
    let messageRegex = /^[A-Za-z0-9 .,!?'"()\n]{10,500}$/;

    if(!nameRegex.test(name)) {
      alert("Invalid name");
      return;
    }
    if(!emailRegex.test(email)) {
      alert("Invalid email");
      return;
    }


    if(!subjectRegex.test(subject)) {
      alert("Subject must be 10-30 characters");
      return;
    }


    if(!messageRegex.test(message)) {
      alert("Message must be atleast 10 character");
      return;
    }

  emailjs.sendForm(
      "service_m1qmnpl",
      "template_2ulnb19",
      this
    ).then(
      function() {
        alert("Email sent successfully!");
      },
      function(error) {
        alert("Failed to send email");
        console.log(error);
      }
    );
  });