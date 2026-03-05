const charSet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
const lengthSlider = document.getElementById('length');
const lengthVal = document.getElementById('length-val');
const passwordInput = document.getElementById('password');
const generateBtn = document.getElementById('generate');

lengthSlider.addEventListener('input', () => {
    lengthVal.textContent = lengthSlider.value;
});

function generatePassword() {
    let password = "";
    const length = lengthSlider.value;
    
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charSet.length);
        password += charSet[randomIndex];
    }
    
    passwordInput.value = password;
}

generateBtn.addEventListener('click', generatePassword);