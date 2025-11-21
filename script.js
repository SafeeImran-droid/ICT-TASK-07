(function greeting(){
  const g = document.getElementById('greeting');
  if(!g) return;
  const now = new Date();
  const h = now.getHours();
  let txt = 'Hello!';
  if(h >= 5 && h < 12) txt = 'Good Morning, Visitors!';
  else if(h >= 12 && h < 17) txt = 'Good Afternoon, Visitors!';
  else if(h >= 17 && h < 21) txt = 'Good Evening, Visitors!';
  else txt = 'Good Night, Visitors!';
  g.textContent = txt;
})();

(function themeToggle(){
  const btn = document.getElementById('theme-toggle');
  const body = document.body;
  const saved = localStorage.getItem('theme');
  if(saved === 'dark') body.classList.add('dark');
  btn.textContent = body.classList.contains('dark') ? 'Light' : 'Dark';

  btn.addEventListener('click', ()=>{
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    btn.textContent = isDark ? 'Light' : 'Dark';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
})();

(function skillsAnimate(){
  const bars = document.querySelectorAll('.skill-bar');
  if(!bars.length) return;
  function animate(){
    bars.forEach(bar=>{
      const fill = bar.querySelector('.skill-fill');
      const level = bar.getAttribute('data-level') || 0;
      fill.style.width = level + '%';
    });
  }
  animate();
  window.addEventListener('scroll', animate);
})();

(function projectsModal(){
  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const closeBtn = document.querySelector('.modal-close');

  const projects = {
    1: {
      title: 'Weather Notifier',
      content: '<p>A compact app that fetches weather and allows simple notifications. Built with plain JS and an external weather API. Useful for learning API calls and DOM updates.</p>'
    },
    2: {
      title: 'Servo Controller',
      content: '<p>Arduino + Python project that uses serial communication to move servos based on web UI input. Includes simple UI and Python script for the serial bridge.</p>'
    }
  };

  function openModal(id){
    const p = projects[id];
    if(!p) return;
    modalBody.innerHTML = `<h3>${p.title}</h3>${p.content}`;
    modal.setAttribute('aria-hidden','false');
  }
  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    modalBody.innerHTML = '';
  }

  document.querySelectorAll('.project-card .proj-more').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const card = e.target.closest('.project-card');
      const id = card && card.getAttribute('data-project-id');
      openModal(id);
    });
  });
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e)=>{ if(e.target === modal) closeModal(); });
})();

(function formValidation(){
  const form = document.getElementById('contact-form');
  if(!form) return;
  const status = document.getElementById('form-status');

  function validEmail(e){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  }

  form.addEventListener('submit', (ev)=>{
    ev.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    status.textContent = '';

    if(!name || !email || !message){
      status.textContent = 'Please complete all fields.';
      status.style.color = 'crimson';
      return;
    }
    if(!validEmail(email)){
      status.textContent = 'Please enter a valid email address.';
      status.style.color = 'crimson';
      return;
    }

    status.textContent = 'Message sent (demo). Thank you!';
    status.style.color = '';
    form.reset();
  });
})();
