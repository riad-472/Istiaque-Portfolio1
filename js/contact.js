// ===================================================
// CONTACT FORM — sends via EmailJS (https://www.emailjs.com)
//
// SETUP (do this once, it's free for low volume):
// 1. Create an account at emailjs.com
// 2. Add an Email Service (e.g. Gmail) -> get SERVICE_ID
// 3. Create an Email Template -> get TEMPLATE_ID
// 4. Copy your Public Key from Account > General
// 5. Paste all three values below.
// ===================================================
(function () {
  const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
  const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
  const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form) return;

  if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();

    if (!name || !email || !message) {
      setStatus('সব ফিল্ড পূরণ করুন। / Please fill in all fields.', 'error');
      return;
    }

    if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
      setStatus('EmailJS এখনো কনফিগার করা হয়নি — js/contact.js ফাইলে আপনার EmailJS keys বসান।', 'error');
      return;
    }

    setStatus('পাঠানো হচ্ছে...', '');

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, { name, email, message })
      .then(() => {
        setStatus('ধন্যবাদ! আপনার মেসেজ পাঠানো হয়েছে।', 'success');
        form.reset();
      })
      .catch((err) => {
        setStatus('দুঃখিত, মেসেজ পাঠাতে সমস্যা হয়েছে। আবার চেষ্টা করুন।', 'error');
        console.error('EmailJS error:', err);
      });
  });

  function setStatus(msg, type) {
    status.textContent = msg;
    status.className = 'form-status' + (type ? ' ' + type : '');
  }
})();
