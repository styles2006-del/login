feather.replace()
const eyeOff = document.querySelector('.eye-off')
const eye = document.querySelector('.eye')
const passwordField = document.querySelector('#password')
eye.addEventListener('click', () => {
    eye.style.display = 'none';
    eyeOff.style.display = 'block';
    passwordField.type = 'text'
})
eyeOff.addEventListener('click', () => {
    eyeOff.style.display = 'none';
    eye.style.display = 'block';
    passwordField.type = 'password'
})