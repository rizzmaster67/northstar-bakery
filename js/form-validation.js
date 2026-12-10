// The helper function to throw error messages
function showError(fieldId, errorMessage) {
    const fieldInput = document.querySelector(`#${fieldId}`);
    const errorSpan = document.querySelector(`#${fieldId}-error`);

    fieldInput.classList.add('input-error');
    errorSpan.textContent = errorMessage;
}

// Another helper function to clear any prior errors each validation pass
function clearError(fieldId) {
    const fieldInput = document.querySelector(`#${fieldId}`);
    const errorSpan = document.querySelector(`#${fieldId}-error`);

    fieldInput.classList.remove('input-error');
    errorSpan.textContent = '';
}

const form = document.querySelector('#form'); // defines what the form is

// The actual function that validates form field input
form.addEventListener('submit', function(event) { // puts a listener on the entire form
    event.preventDefault(); // allows JS to execute custom code instead of the default

    // clear any prior errors before each pass
    clearError('fullName');
    clearError('email');
    clearError('requestType');

    // defines the required form fields to be validated. Note that I had to put "novalidate" in my original HTML so that the direct HTML validation would not override my custom JS form validation.
    const fullName = form.elements['fullName'].value;
    const email = form.elements['email'].value;
    const requestTypeChecked = document.querySelector('input[name="requestType"]:checked');

    let isValid = true;

    // validating full name field
    if (fullName.length < 2) {
        showError('fullName', 'Please enter at least 2 characters.');
        isValid = false;
    } else if (fullName.length > 50) {
        showError('fullName', 'Please enter no more than 50 characters.');
    }

    // validating email
    if (email.trim() === '') {
        showError('email', 'Your email is required.');
        isValid = false;
    } else if (!email.includes('@')) {
        showError('email', 'Enter a valid email address.');
        isValid = false;
    }
    
    // Ensure at least one radio selection is checked
    if (!requestTypeChecked) {
        showError('requestType', 'Please select one of the options.');
        isValid = false;
    }

    if (isValid) {
        form.submit();
    }
});