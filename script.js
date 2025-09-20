const userStatus = document.getElementById('userStatus');
let currentUser = null;

function loginAsGuest() {
    const guestName = `Guest${Math.floor(Math.random() * 1000)}`;
    currentUser = guestName;
    userStatus.textContent = `Logged in as ${guestName}`;
    alert(`Logged in as ${guestName}!`);
}

function loginWithX() {
    const xUsername = prompt('Enter your X username (e.g., @futureaiFuture):');
    if (xUsername) {
        currentUser = xUsername;
        userStatus.textContent = `Logged in as ${xUsername} (via X)`;
        alert(`Logged in as ${xUsername}!`);
    } else {
        alert('Login cancelled.');
    }
}