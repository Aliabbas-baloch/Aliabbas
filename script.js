// 1. Crimson Matrix Rain Background
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

const chars = '01ABCDEF#$@%&*<>';
const fontSize = 14;
let columns = 0;
let drops = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  columns = Math.floor(canvas.width / fontSize);
  drops = Array(columns).fill(1);
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function drawMatrix() {
  ctx.fillStyle = 'rgba(5, 5, 7, 0.08)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ff1e38';
  ctx.font = fontSize + 'px Fira Code';

  for (let i = 0; i < drops.length; i++) {
    const text = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);
    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}
setInterval(drawMatrix, 45);

// 2. Interactive Terminal Logic
const termBody = document.getElementById('terminal-body');
const termInput = document.getElementById('terminal-input');

const commands = {
  help: 'Available commands: whoami, skills, projects, contact, clear',
  whoami: 'Ali Jagirani — Cybersecurity Student specializing in Penetration Testing, Network Security & Vulnerability Research.',
  skills: 'Kali Linux, Nmap, Burp Suite, Metasploit, Wireshark, Python, Bash, OWASP Top 10.',
  projects: '1. Multi-Threaded Port Scanner | 2. OWASP Top 10 Vulnerable Lab | 3. ARP Spoof Detector',
  contact: 'Direct Email: alijagirani70@gmail.com'
};

function runCmd(cmd) {
  const cleanCmd = cmd.trim().toLowerCase();
  if (!cleanCmd) return;

  if (cleanCmd === 'clear') {
    termBody.innerHTML = '';
    return;
  }

  const userLine = document.createElement('div');
  userLine.className = 'term-line';
  userLine.innerHTML = `<span class="term-prompt">ali@kali:~$</span> ${cleanCmd}`;
  termBody.appendChild(userLine);

  const outLine = document.createElement('div');
  outLine.className = 'term-output';
  outLine.textContent = commands[cleanCmd] || `Command not found: '${cleanCmd}'. Type 'help' for available commands.`;
  termBody.appendChild(outLine);

  termBody.scrollTop = termBody.scrollHeight;
}

termInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    runCmd(termInput.value);
    termInput.value = '';
  }
});

// 3. Project Category Filter
function filterProjects(category, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.project-card').forEach(card => {
    const cats = card.getAttribute('data-category');
    if (category === 'all' || cats.includes(category)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// 4. Copy Email & Mailto Action
function copyEmail() {
  navigator.clipboard.writeText('alijagirani70@gmail.com');
  const status = document.getElementById('copy-status');
  status.textContent = '[+] Email copied to clipboard: alijagirani70@gmail.com';
  setTimeout(() => {
    status.textContent = '';
  }, 3500);
}

function sendMail(e) {
  e.preventDefault();
  const name = document.getElementById('sender-name').value;
  const subject = encodeURIComponent(document.getElementById('mail-subject').value);
  const body = encodeURIComponent(`From: ${name}\n\n${document.getElementById('mail-body').value}`);
  window.location.href = `mailto:alijagirani70@gmail.com?subject=${subject}&body=${body}`;
}
