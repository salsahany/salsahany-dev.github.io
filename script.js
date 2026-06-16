emailjs.init("bxrW6kS67mmlitjPy"); // ganti dengan Public Key Anda

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Mencegah reload halaman
  const formData = new FormData(e.target);
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");
  emailjs
    .send("service_4s009oq", "template_m132nie", { //ganti dengan service_id dan template_id
      from_name: name,
      reply_to: email,
      message: message,
    })
    .then((response) => {
      Swal.fire({
        icon: "success",
        title: "Pesan Terkirim! MOHON JANGAN SPAM!!!",
        text: "Pesan Anda telah berhasil dikirim. MOHON JANGAN SPAM!!!. Kami akan segera menghubungi Anda.",
      });
      e.target.reset(); // reset form setelah pengiriman
    })
    .catch((error) => {
      Swal.fire({
        icon: "error",
        title: "Gagal Mengirim Pesan",
        text: "Silakan coba lagi nanti.",
      });
      console.error("Error:", error);
    });
});

// Modal Logic for Projects
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.querySelector('.close-modal');
  const projectCards = document.querySelectorAll('.project-card');

  if (!modal || !closeBtn) return;

  // DOM Elements inside modal
  const modalTitle = document.getElementById('modalTitle');
  const modalRole = document.getElementById('modalRole');
  const modalYear = document.getElementById('modalYear');
  const modalProblem = document.getElementById('modalProblem');
  const modalSolution = document.getElementById('modalSolution');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalTechStack = document.getElementById('modalTechStack');
  const modalRepoBtn = document.getElementById('modalRepoBtn');

  // Open modal when card is clicked
  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      // Get data attributes
      const title = card.getAttribute('data-title');
      const role = card.getAttribute('data-role');
      const year = card.getAttribute('data-year');
      const problem = card.getAttribute('data-problem');
      const solution = card.getAttribute('data-solution');
      let features = [];
      let tech = [];
      
      try {
          features = JSON.parse(card.getAttribute('data-features') || '[]');
          tech = JSON.parse(card.getAttribute('data-tech') || '[]');
      } catch (e) {
          console.error("Error parsing JSON for features or tech", e);
      }
      
      const repo = card.getAttribute('data-repo');

      // Populate modal
      if(modalTitle) modalTitle.textContent = title;
      if(modalRole) modalRole.textContent = role;
      if(modalYear) modalYear.textContent = year;
      if(modalProblem) modalProblem.textContent = problem;
      if(modalSolution) modalSolution.textContent = solution;

      // Populate features
      if(modalFeatures) {
          modalFeatures.innerHTML = '';
          features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            modalFeatures.appendChild(li);
          });
      }

      // Populate tech stack
      if(modalTechStack) {
          modalTechStack.innerHTML = '';
          tech.forEach(t => {
            const span = document.createElement('span');
            span.className = 'tech-badge';
            span.textContent = t;
            modalTechStack.appendChild(span);
          });
      }

      // Set repo link
      if(modalRepoBtn) {
          modalRepoBtn.href = repo;
      }

      // Show modal
      modal.classList.add('show');
      document.body.style.overflow = 'hidden'; // Prevent scrolling on body
    });
  });

  // Close modal functions
  const closeModal = () => {
    modal.classList.remove('show');
    document.body.style.overflow = ''; // Restore scrolling
  };

  closeBtn.addEventListener('click', closeModal);

  // Close when clicking outside modal content
  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close on ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
      closeModal();
    }
  });
});
