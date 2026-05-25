// Live application state
let activeSnippetTab = 'curl';
let developerInfoSynced = false;

// Presets mapping
const PRESETS = {
  'example-b': {
    data: ["A", "1", "334", "4", "R"]
  },
  'example-c': {
    data: ["A", "ABCD", "DOE"]
  },
  'custom': {
    data: ["Hello", "99", "World", "15", "Bajaj", "Health", "2026"]
  }
};

// Elements
const jsonInput = document.getElementById('json-input');
const lineNumbers = document.getElementById('line-numbers');
const validationBadge = document.getElementById('json-validation-badge');
const btnSubmit = document.getElementById('btn-submit');
const btnSubmitText = btnSubmit.querySelector('span');

// Initialize
window.addEventListener('DOMContentLoaded', () => {
  // Set default preset
  loadPreset('example-b');
  
  // Setup textarea listeners
  jsonInput.addEventListener('input', () => {
    updateLineNumbers();
    validateAndFormatJSON();
    updateIntegrationSnippets();
  });
  
  jsonInput.addEventListener('scroll', () => {
    lineNumbers.scrollTop = jsonInput.scrollTop;
  });

  // Try to sync header details from backend
  syncDeveloperDetails();
});

// Line numbers generation
function updateLineNumbers() {
  const lines = jsonInput.value.split('\n');
  lineNumbers.innerHTML = Array(lines.length)
    .fill(0)
    .map((_, i) => `<div>${i + 1}</div>`)
    .join('');
}

// Load presets
function loadPreset(key) {
  if (!PRESETS[key]) return;
  
  // Set active class on preset pill
  document.querySelectorAll('.preset-pill').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Match buttons based on the function argument
  const btnIdx = key === 'example-b' ? 0 : (key === 'example-c' ? 1 : 2);
  const targetBtn = document.querySelectorAll('.preset-pill')[btnIdx];
  if (targetBtn) targetBtn.classList.add('active');

  // Load JSON and format it
  jsonInput.value = JSON.stringify(PRESETS[key], null, 2);
  
  updateLineNumbers();
  validateAndFormatJSON();
  updateIntegrationSnippets();
}

// Validate JSON syntax in real-time
function validateAndFormatJSON() {
  try {
    const rawVal = jsonInput.value.trim();
    if (rawVal === '') {
      validationBadge.className = 'badge-error';
      validationBadge.innerHTML = '<i data-lucide="alert-circle"></i> Empty Body';
      lucide.createIcons();
      return false;
    }
    
    JSON.parse(rawVal);
    validationBadge.className = 'badge-success';
    validationBadge.innerHTML = '<i data-lucide="check-circle-2"></i> Valid JSON';
    lucide.createIcons();
    return true;
  } catch (e) {
    validationBadge.className = 'badge-error';
    validationBadge.innerHTML = '<i data-lucide="alert-circle"></i> Invalid JSON';
    lucide.createIcons();
    return false;
  }
}

// Sync developer credentials from local node endpoint on page load
async function syncDeveloperDetails() {
  try {
    const response = await fetch('/bfhl', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: ["1"] })
    });
    
    if (response.ok) {
      const data = await response.json();
      if (data.is_success) {
        document.getElementById('header-user').innerText = data.user_id;
        document.getElementById('header-email').innerText = data.email;
        document.getElementById('header-roll').innerText = data.roll_number;
        developerInfoSynced = true;
      }
    }
  } catch (error) {
    console.warn('Developer info sync: Backend not running or offline. Using standard defaults.');
  }
}

// Send POST query to backend
async function sendRequest() {
  if (!validateAndFormatJSON()) {
    alert('Please correct the JSON syntax errors before sending the request.');
    return;
  }

  // Visual running states
  btnSubmit.classList.add('loading');
  btnSubmit.disabled = true;
  btnSubmitText.innerText = 'Processing...';
  
  const statusPill = document.getElementById('response-status');
  statusPill.className = 'status-pill status-idle';
  statusPill.querySelector('.status-text').innerText = 'RUNNING';
  
  const startTime = performance.now();
  
  try {
    const payload = JSON.parse(jsonInput.value);
    
    const response = await fetch('/bfhl', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    
    const duration = (performance.now() - startTime).toFixed(1) + 'ms';
    const rawData = await response.json();
    const dataSize = (JSON.stringify(rawData).length) + ' B';

    // Update status indicators
    if (response.ok) {
      statusPill.className = 'status-pill status-success-pill';
      statusPill.querySelector('.status-text').innerText = `${response.status} OK`;
      document.getElementById('meta-status').innerText = response.status;
      document.getElementById('meta-status').style.color = 'var(--success)';
    } else {
      statusPill.className = 'status-pill status-error-pill';
      statusPill.querySelector('.status-text').innerText = `${response.status} ERROR`;
      document.getElementById('meta-status').innerText = response.status;
      document.getElementById('meta-status').style.color = 'var(--error)';
    }

    document.getElementById('meta-time').innerText = duration;
    document.getElementById('meta-size').innerText = dataSize;

    // Fill Analytics Cards
    if (rawData.is_success) {
      document.getElementById('count-numbers').innerText = rawData.numbers ? rawData.numbers.length : 0;
      document.getElementById('count-alphabets').innerText = rawData.alphabets ? rawData.alphabets.length : 0;
      document.getElementById('status-success').innerHTML = '<i data-lucide="check"></i>';
      document.getElementById('status-success').style.color = 'var(--success)';
    } else {
      document.getElementById('count-numbers').innerText = 0;
      document.getElementById('count-alphabets').innerText = 0;
      document.getElementById('status-success').innerHTML = '<i data-lucide="x"></i>';
      document.getElementById('status-success').style.color = 'var(--error)';
    }

    // Display formatted JSON
    document.getElementById('json-output').innerText = JSON.stringify(rawData, null, 2);

    // Swap content layout view
    document.getElementById('response-placeholder').classList.add('hidden');
    document.getElementById('response-content').classList.remove('hidden');

    // Sync Developer info on first successful POST if not synced yet
    if (!developerInfoSynced && rawData.is_success) {
      document.getElementById('header-user').innerText = rawData.user_id;
      document.getElementById('header-email').innerText = rawData.email;
      document.getElementById('header-roll').innerText = rawData.roll_number;
      developerInfoSynced = true;
    }

  } catch (error) {
    console.error(error);
    const duration = (performance.now() - startTime).toFixed(1) + 'ms';
    
    statusPill.className = 'status-pill status-error-pill';
    statusPill.querySelector('.status-text').innerText = 'FAILED';
    
    document.getElementById('meta-status').innerText = 'ERR';
    document.getElementById('meta-status').style.color = 'var(--error)';
    document.getElementById('meta-time').innerText = duration;
    document.getElementById('meta-size').innerText = '0 B';
    
    document.getElementById('json-output').innerText = JSON.stringify({
      is_success: false,
      message: 'Failed to connect to the backend server. Make sure it is running locally or deployed correctly.',
      error: error.message
    }, null, 2);
    
    document.getElementById('response-placeholder').classList.add('hidden');
    document.getElementById('response-content').classList.remove('hidden');
  } finally {
    btnSubmit.classList.remove('loading');
    btnSubmit.disabled = false;
    btnSubmitText.innerText = 'Send API Request';
    lucide.createIcons();
  }
}

// Copy JSON response to clipboard
function copyResponse() {
  const code = document.getElementById('json-output').innerText;
  navigator.clipboard.writeText(code).then(() => {
    const copyBtn = document.querySelector('.btn-copy');
    const origHtml = copyBtn.innerHTML;
    copyBtn.innerHTML = '<i data-lucide="check"></i> Copied!';
    lucide.createIcons();
    setTimeout(() => {
      copyBtn.innerHTML = origHtml;
      lucide.createIcons();
    }, 2000);
  });
}

// Dynamic Integration Snippets
function switchTab(tabId) {
  activeSnippetTab = tabId;
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Match buttons based on the tag text or position
  const btnIdx = tabId === 'curl' ? 0 : (tabId === 'fetch' ? 1 : 2);
  const targetBtn = document.querySelectorAll('.tab-btn')[btnIdx];
  if (targetBtn) targetBtn.classList.add('active');
  
  updateIntegrationSnippets();
}

function updateIntegrationSnippets() {
  const host = window.location.origin === 'null' || !window.location.origin ? 'http://localhost:3000' : window.location.origin;
  const endpoint = `${host}/bfhl`;
  let payloadStr = jsonInput.value.replace(/\n/g, '\n  ');
  
  let code = '';
  
  if (activeSnippetTab === 'curl') {
    code = `curl -X POST "${endpoint}" \\\n  -H "Content-Type: application/json" \\\n  -d '${jsonInput.value.trim()}'`;
  } else if (activeSnippetTab === 'fetch') {
    code = `fetch("${endpoint}", {\n  method: "POST",\n  headers: {\n    "Content-Type": "application/json"\n  },\n  body: JSON.stringify(${payloadStr})\n})\n.then(res => res.json())\n.then(data => console.log(data))\n.catch(err => console.error(err));`;
  } else if (activeSnippetTab === 'python') {
    code = `import requests\n\nurl = "${endpoint}"\npayload = ${jsonInput.value.trim()}\n\nresponse = requests.post(url, json=payload)\nprint(response.json())`;
  }
  
  document.getElementById('code-snippet').innerText = code;
}
