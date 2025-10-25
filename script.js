// Handles smooth in-page navigation, header state transitions, and footer metadata.
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const header = document.querySelector(".page-header");
  const toggleHeaderState = () => {
    if (!header) return;
    const isSolid = window.scrollY > 12;
    header.classList.toggle("is-solid", isSolid);
  };

  toggleHeaderState();
  window.addEventListener("scroll", toggleHeaderState, { passive: true });

  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Initialize Supabase
  const supabaseUrl = 'https://ppavxwqeyfnulehcsrxp.supabase.co';
  const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBwYXZ4d3FleWZudWxlaGNzcnhwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEzNjMwOTAsImV4cCI6MjA3NjkzOTA5MH0.q-MiqRCJd-7LilQpyuPy3kVOTsOHu9UDt_Q5i2dPmeU';
  const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

  // Handle form submission
  const messageForm = document.getElementById('messageForm');
  if (messageForm) {
    messageForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(messageForm);
      const name = formData.get('name');
      const email = formData.get('email');
      const message = formData.get('message');
      
      // Show loading state
      const submitButton = messageForm.querySelector('.submit-button');
      const originalButtonText = submitButton.textContent;
      submitButton.textContent = 'Sending...';
      submitButton.disabled = true;
      
      try {
        // Insert message into Supabase
        const { data, error } = await supabase
          .from('messages')
          .insert([
            { 
              name: name, 
              email: email, 
              message: message,
              created_at: new Date()
            }
          ]);
        
        // Handle response
        const formMessage = document.getElementById('formMessage');
        if (error) {
          throw error;
        } else {
          formMessage.textContent = 'Thank you for your message! I\'ll get back to you soon.';
          formMessage.className = 'form-message success';
          formMessage.style.display = 'block';
          messageForm.reset();
        }
      } catch (error) {
        console.error('Error submitting message:', error);
        const formMessage = document.getElementById('formMessage');
        formMessage.textContent = 'Sorry, there was an error sending your message. Please try again.';
        formMessage.className = 'form-message error';
        formMessage.style.display = 'block';
      } finally {
        // Reset button state
        submitButton.textContent = originalButtonText;
        submitButton.disabled = false;
      }
    });
  }
});