const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

// When the user clicks the 'Sign Up' button on the Login side of the overlay
signUpButton.addEventListener('click', () => {
    // Add the class to trigger the sliding effect defined in CSS
    container.classList.add("right-panel-active");
});

// When the user clicks the 'Sign In' button on the Register side of the overlay
signInButton.addEventListener('click', () => {
    // Remove the class to reverse the sliding effect
    container.classList.remove("right-panel-active");
});