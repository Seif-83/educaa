let toggleBtn = document.getElementById('toggle-btn');
let body = document.body;
let darkMode = localStorage.getItem('dark-mode');

const enableDarkMode = () =>{
   toggleBtn.classList.replace('fa-sun', 'fa-moon');
   body.classList.add('dark');
   localStorage.setItem('dark-mode', 'enabled');
}

const disableDarkMode = () =>{
   toggleBtn.classList.replace('fa-moon', 'fa-sun');
   body.classList.remove('dark');
   localStorage.setItem('dark-mode', 'disabled');
}

if(darkMode === 'enabled'){
   enableDarkMode();
}

toggleBtn.onclick = (e) =>{
   darkMode = localStorage.getItem('dark-mode');
   if(darkMode === 'disabled'){
      enableDarkMode();
   }else{
      disableDarkMode();
   }
}

let profile = document.querySelector('.header .flex .profile');

document.querySelector('#user-btn').onclick = () =>{
   profile.classList.toggle('active');
   search.classList.remove('active');
}

let search = document.querySelector('.header .flex .search-form');

document.querySelector('#search-btn').onclick = () =>{
   search.classList.toggle('active');
   profile.classList.remove('active');
}

let sideBar = document.querySelector('.side-bar');

document.querySelector('#menu-btn').onclick = () =>{
   sideBar.classList.toggle('active');
   body.classList.toggle('active');
}

document.querySelector('#close-btn').onclick = () =>{
   sideBar.classList.remove('active');
   body.classList.remove('active');
}

window.onscroll = () =>{
   profile.classList.remove('active');
   search.classList.remove('active');

   if(window.innerWidth < 1200){
      sideBar.classList.remove('active');
      body.classList.remove('active');
   }
}

// --- LOGIN PAGE LOGIC ---
if (window.location.pathname.endsWith('login.html')) {
   // Replace Guest with username if available
   const username = localStorage.getItem('username');
   if (username) {
      document.querySelectorAll('.name').forEach(e => e.textContent = username);
   }

   // Multiple valid codes
   const validCodes = ['0000', '1234', '5678', '9999']; // Add your codes here

   // Login form logic
   const form = document.querySelector('form');
   form.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('username').value.trim();
      const code = document.getElementById('usercode').value.trim();
      let usedCode = localStorage.getItem('usedCode');

      if (name) {
         localStorage.setItem('username', name);
      }

      if (validCodes.includes(code)) {
         if (usedCode) {
            localStorage.setItem('balance', '50');
            localStorage.setItem('usedCode', 'true');
         }
         window.location.href = 'home.html';
      } else {
         alert('Wrong code! Please contact the admin.');
      }
   });
}

// --- HOME PAGE LOGIC ---
if (window.location.pathname.endsWith('home.html')) {
   // Replace Guest with username if available
   const username = localStorage.getItem('username');
   if (username) {
      document.querySelectorAll('.name').forEach(e => e.textContent = username);
   }
   // Show balance if available
   const balance = localStorage.getItem('balance') || '0';
   let balanceElem = document.getElementById('balance');
   if (balanceElem) {
      balanceElem.textContent = balance;
   }

   // Video access logic
   document.querySelectorAll('.video-link').forEach(link => {
      // Disable if balance < 50
      let userBalance = parseInt(localStorage.getItem('balance') || '0');
      if (userBalance < 50) {
         link.classList.add('disabled');
         link.style.pointerEvents = 'none';
         link.style.opacity = '0.5';
         link.title = 'You need at least 50 balance to open this video.';
      } else {
         link.addEventListener('click', function(e) {
            // Deduct 50 and allow navigation
            localStorage.setItem('balance', (userBalance - 50).toString());
         });
      }
   });
}