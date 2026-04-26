function Strength(password) {
    let i = 0;
    if (password.length > 6)  i++;
    if (password.length >= 10) i++;
    if (/[A-Z]/.test(password)) i++;
    if (/[0-9]/.test(password)) i++;
    if (/[^A-Za-z0-9]/.test(password)) i++; // Fixed: actual symbol check
    return i;
}

const container = document.querySelector('.container');
const label = document.querySelector('.strength-label');

document.addEventListener("keyup", function () {
    const password = document.querySelector('#myPassword').value;

    if (!password) {
        container.classList.remove('weak', 'medium', 'strong');
        label.textContent = '';
        return;
    }

    const strength = Strength(password);

    if (strength <= 2) {
        container.classList.add('weak');
        container.classList.remove('medium', 'strong');
        label.textContent = '⚠️ Weak password';
    } else if (strength <= 4) {
        container.classList.remove('weak');
        container.classList.add('medium');
        container.classList.remove('strong');
        label.textContent = '⚡ Medium password';
    } else {
        container.classList.remove('weak', 'medium');
        container.classList.add('strong');
        label.textContent = '✅ Strong password';
    }
});

const pswrd = document.querySelector('#myPassword');
const show  = document.querySelector('.show');

show.onclick = function () {
    if (pswrd.type === 'password') {
        pswrd.setAttribute('type', 'text');
        show.classList.add('hide');
    } else {
        pswrd.setAttribute('type', 'password');
        show.classList.remove('hide');
    }
};