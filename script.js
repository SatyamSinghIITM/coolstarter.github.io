// Dark / Light Mode Toggle
const toggleBtn = document.getElementById('modeToggle');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggleBtn.textContent = document.body.classList.contains('dark') ? '☀️ Light Mode' : '🌙 Dark Mode';
});

// Animated Skill Bars
const skills = document.querySelectorAll('.skill');
skills.forEach(skill => {
  const fill = document.createElement('div');
  fill.classList.add('skill-fill');
  fill.style.width = '0';
  fill.textContent = skill.dataset.level + '%';
  skill.appendChild(fill);
});

function animateSkills() {
  const triggerBottom = window.innerHeight;
  skills.forEach(skill => {
    const boxTop = skill.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      skill.querySelector('.skill-fill').style.width = skill.dataset.level + '%';
    }
  });
}
window.addEventListener('scroll', animateSkills);
animateSkills();

// Filterable Projects
const filterButtons = document.querySelectorAll('.filter-btns button');
const cards = document.querySelectorAll('.gallery .card');
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.category === filter) ? 'block' : 'none';
    });
  });
});
