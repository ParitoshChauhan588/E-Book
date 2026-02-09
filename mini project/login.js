let login = document.querySelector('.header .flex .profile');
function validateForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const mobile = document.getElementById('mobile').value;

    // Email validation using a simple regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Invalid email address');
        return;
    }

    // Password validation (add more conditions as needed)
    if (password.length < 6) {
        alert('Password must be at least 6 characters');
        return;
    }

    // Mobile number validation using pattern attribute
    // (note: this is a basic example, you might want to implement more sophisticated validation)
    if (mobile.length !== 10) {
        alert('Invalid mobile number');
        return;
    }

    // If all validations pass, you can proceed with your login logic here
    alert('Welcome, ${name}!');
    // Add your login logic here

}