// ===================================================
// "ASK ABOUT RIAD" — lightweight rule-based FAQ widget
// Runs fully client-side (no API key needed). Matches
// keywords in the visitor's message against a small
// knowledge base built from the real portfolio content.
// ===================================================
(function () {
  const toggle = document.getElementById('chat-toggle');
  const panel = document.getElementById('chat-panel');
  const closeBtn = document.getElementById('chat-close');
  const body = document.getElementById('chat-body');
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const chips = document.querySelectorAll('.chat-chip');

  if (!toggle || !panel) return;

  /* ---------- Knowledge base ---------- */
  const KB = [
    {
      keys: ['skill', 'tech', 'stack', 'know', 'language', 'programming'],
      answer: "Riad works with C, C++, Java, and Python for programming, HTML/CSS/JavaScript/Bootstrap/React for the web, MySQL for databases, and Git/GitHub/VS Code as tools. He's also exploring ethical hacking and network security."
    },
    {
      keys: ['project', 'built', 'build', 'made', 'portfolio', 'work on'],
      answer: "Some of his projects: RoadPulse (traffic monitoring), an e-commerce platform with multi-factor auth, an Intrusion Detection System, a Blood Donation Camp website, a Garage Service Management System, and a Guess-the-Number game. Check the Projects section above for details."
    },
    {
      keys: ['experience', 'job', 'intern', 'career', 'work history'],
      answer: "Riad has been a Software Engineer Intern at INTERK Software Solutions since March 2023, working on system security and building/testing applications in Java and Python."
    },
    {
      keys: ['study', 'education', 'university', 'school', 'college', 'degree'],
      answer: "He's pursuing a B.Sc. in Software Engineering at Daffodil International University (2024–present), after HSC and SSC at Milestone College, Dhaka Board."
    },
    {
      keys: ['contact', 'email', 'phone', 'reach', 'hire', 'available', 'opportunity'],
      answer: "You can reach Riad at ahmed242-35-472@diu.edu.bd or +880 1647-368286, or just use the contact form near the bottom of this page. He's currently open to internships and junior software engineering roles."
    },
    {
      keys: ['achievement', 'award', 'scholarship', 'certificate'],
      answer: "He's a National Merit Scholar (Commended Student) at Daffodil International University (2024) and received an SSC Exam Scholarship from Dhaka Board (2019)."
    },
    {
      keys: ['location', 'live', 'based', 'from', 'address'],
      answer: "Riad is based in Dhaka, Bangladesh."
    },
    {
      keys: ['hello', 'hi', 'hey'],
      answer: "Hey there! Ask me about Riad's skills, projects, experience, or education — or use one of the quick buttons below."
    }
  ];

  const FALLBACK = "I'm not totally sure about that one — try asking about Riad's skills, projects, experience, or education, or reach him directly through the contact form below.";

  function findAnswer(message) {
    const lower = message.toLowerCase();
    for (const entry of KB) {
      if (entry.keys.some((k) => lower.includes(k))) return entry.answer;
    }
    return FALLBACK;
  }

  function addMessage(text, sender) {
    const msg = document.createElement('div');
    msg.className = 'chat-msg ' + sender;
    msg.textContent = text;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
  }

  function handleUserMessage(text) {
    if (!text.trim()) return;
    addMessage(text, 'user');
    setTimeout(() => addMessage(findAnswer(text), 'bot'), 400);
  }

  /* ---------- Open / close ---------- */
  toggle.addEventListener('click', () => {
    panel.classList.add('open');
    toggle.style.display = 'none';
    input.focus();
  });
  closeBtn.addEventListener('click', () => {
    panel.classList.remove('open');
    toggle.style.display = 'flex';
  });

  /* ---------- Quick reply chips ---------- */
  chips.forEach((chip) => {
    chip.addEventListener('click', () => handleUserMessage(chip.dataset.q));
  });

  /* ---------- Text input ---------- */
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value;
      input.value = '';
      handleUserMessage(text);
    });
  }
})();
