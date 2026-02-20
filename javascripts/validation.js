function emailValidation() {
    const form = document.getElementById('form');
    const email = document.getElementById('email');
    const emailConfirm = document.getElementById('email_confirm');

    //register 'input' eventListener
    emailConfirm.addEventListener('input', function() {

        const parentTd = emailConfirm.parentElement;
        
        if (email.value !== emailConfirm.value) {

            emailConfirm.style.backgroundColor = "rgba(230,169,171,.5)";

            if (!document.getElementById('email-error')) {
                const element = document.createElement('p');
                const message = document.createTextNode("Emails do not match");

                element.appendChild(message);
                element.id = 'email-error';
                element.style.color = "#d14539";

                parentTd.appendChild(element);
            }

        } else {
            //Email matching scenario
            emailConfirm.style.backgroundColor = "";

            const errorElem = document.getElementById('email-error');
            if (errorElem) {
                parentTd.removeChild(errorElem);
            }
        }
    });
};

window.onload = emailValidation;

// function emailValidation() {

//     //get elements
//   const form = document.getElementById('form');
//   form.addEventListener('submit', e => {
//     e.preventDefault();
//     if (form.email.value !== form.email_confirm.value) {
//       const element = document.createElement('p')
//       const message = document.createTextNode("Email does not match")
//       form.appendChild(element);
//       element.appendChild(message);
//       element.classList.add("alert");
//       setTimeout(() => {
//         form.removeChild(element)
//       }, 3000)
//     } else {
//       form.submit();
//     }
//   });
// };

// window.onload = emailValidation;