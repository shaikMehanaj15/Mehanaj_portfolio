document.addEventListener('DOMContentLoaded', function() {

  // Typing animation
  const typedTextSpan = document.querySelector(".typed-text");
  if (typedTextSpan) {
    const cursorSpan = document.createElement('span');
    cursorSpan.className = 'cursor';
    cursorSpan.textContent = '|';
    typedTextSpan.parentNode.insertBefore(cursorSpan, typedTextSpan.nextSibling);

    const textArray = ["Full Stack Developer", "Java Developer", "Spring Boot Engineer"];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000;
    let textArrayIndex = 0, charIndex = 0;

    function type() {
      if (charIndex < textArray[textArrayIndex].length) {
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
      } else setTimeout(erase, newTextDelay);
    }
    function erase() {
      if (charIndex > 0) {
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
      } else {
        textArrayIndex = (textArrayIndex + 1) % textArray.length;
        setTimeout(type, typingDelay + 500);
      }
    }
    setTimeout(type, 1000);
    setInterval(() => cursorSpan.style.visibility = cursorSpan.style.visibility === 'hidden' ? 'visible' : 'hidden', 500);
  }

  // Resume modal
  const resumeBtn = document.querySelector('.btn-view');
  if (resumeBtn) {
    resumeBtn.addEventListener('click', function(e) {
      e.preventDefault();
      const overlay = document.createElement('div');
      overlay.className = 'resume-overlay';
      overlay.innerHTML = `
        <div class="resume-modal">
          <div class="resume-header">
            <h3>My Resume</h3>
            <button class="close-btn">&times;</button>
          </div>
          <iframe src="shaik resume.pdf" frameborder="0" class="resume-frame"></iframe>
        </div>`;
      document.body.appendChild(overlay);
      overlay.querySelector('.close-btn').addEventListener('click', () => overlay.remove());
      overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
    });
  }

  // Single-section display (skills & contact included)
  const navLinks = document.querySelectorAll('.nav-menu a');
  const sectionsAll = document.querySelectorAll('main section');

  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (!targetId.startsWith('#')) return;

      // Hide all sections
      sectionsAll.forEach(sec => sec.style.display = 'none');

      // Show selected section
      const targetSection = document.querySelector(targetId);
      if (targetSection) targetSection.style.display = 'block';

      // Update active nav
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Show home first
  sectionsAll.forEach(sec => sec.style.display = 'none');
  document.querySelector('#home').style.display = 'block';
});
