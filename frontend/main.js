// client-side logic for login/register and token-based dashboard protection
const api = (path, opts={}) => fetch('/api' + path, { headers: { 'Content-Type': 'application/json' }, ...opts });

const loginForm = document.getElementById('loginForm');
if(loginForm){
  loginForm.addEventListener('submit', async e=>{
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const res = await api('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    const data = await res.json();
    if(res.ok){ localStorage.setItem('token', data.token); window.location.href = '/dashboard.html'; }
    else { document.getElementById('msg').innerText = data.message || 'Login failed'; }
  });
}

const regForm = document.getElementById('regForm');
if(regForm){
  regForm.addEventListener('submit', async e=>{
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const res = await api('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) });
    const data = await res.json();
    if(res.ok){ document.getElementById('msg').innerText = 'Registered. You can now login.'; }
    else { document.getElementById('msg').innerText = data.message || 'Registration failed'; }
  });
}

if(window.location.pathname.endsWith('dashboard.html')){
  (async ()=>{
    const token = localStorage.getItem('token');
    if(!token) return window.location.href = '/index.html';
    const res = await api('/auth/verify', { method: 'POST', body: JSON.stringify({ token }) });
    if(res.ok){ const data = await res.json(); document.getElementById('welcome').innerText = `Welcome, ${data.user.name || 'User'}!`; document.getElementById('logout').addEventListener('click', ()=>{ localStorage.removeItem('token'); window.location.href='/index.html'; }); }
    else{ localStorage.removeItem('token'); window.location.href='/index.html'; }
  })();
}
