/* ====================================================
   CONTACT.JS — message form validation and submission
   ==================================================== */

(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');

  const isValidEmail = (email) => {
    const trimmed = email.trim().toLowerCase();
    return /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(trimmed);
  };

  const showError = (input, error, message) => {
    input.classList.add('is-invalid');
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', error.id);
    error.textContent = message;
    error.style.display = 'block';
    input.focus();
  };

  const clearError = (input, error) => {
    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
    error.textContent = '';
    error.style.display = 'none';
  };

  [[nameInput, nameError], [emailInput, emailError], [messageInput, messageError]]
    .forEach(([input, error]) => {
      input.addEventListener('input', () => clearError(input, error));
    });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (name.length < 2) {
      showError(nameInput, nameError, 'Please enter your name (at least 2 characters).');
      return;
    }

    if (!isValidEmail(email)) {
      showError(emailInput, emailError, 'Please enter a valid email address.');
      return;
    }

    if (message.length < 3) {
      showError(messageInput, messageError, 'Please write a message before sending.');
      return;
    }

    clearError(nameInput, nameError);
    clearError(emailInput, emailError);
    clearError(messageInput, messageError);

    const submitButton = form.querySelector('.form__submit');
    const originalContent = submitButton.innerHTML;
    submitButton.disabled = true;
    submitButton.textContent = 'Sending message…';

    try {
      form.submit();
      submitButton.textContent = 'Message sent';

      window.setTimeout(() => {
        form.reset();
        submitButton.innerHTML = originalContent;
        submitButton.disabled = false;
      }, 4500);
    } catch (error) {
      console.error('Could not submit the contact form:', error);
      submitButton.innerHTML = originalContent;
      submitButton.disabled = false;
      messageError.textContent = 'The message could not be sent. Please try again.';
      messageError.style.display = 'block';
    }
  });
})();
