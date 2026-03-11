'use strict';

// ─── Recording state ─────────────────────────────────────────────────────────
const startBtn      = document.getElementById('startBtn');
const stopBtn       = document.getElementById('stopBtn');
const audioToggle   = document.getElementById('audioToggle');
const preview       = document.getElementById('preview');
const placeholder   = document.getElementById('placeholder');
const recordingBadge = document.getElementById('recordingBadge');
const recordingsUl  = document.getElementById('recordingsUl');
const emptyState    = document.getElementById('emptyState');

let mediaRecorder   = null;
let recordedChunks  = [];
let recordingCount  = 0;
let startTime       = null;

// ─── Still state ─────────────────────────────────────────────────────────────
const shareScreenBtn = document.getElementById('shareScreenBtn');
const captureBtn     = document.getElementById('captureBtn');
const capturedImages = document.getElementById('capturedImages');
const capturedList   = document.getElementById('capturedList');

let stillStream      = null;
let stillCount       = 0;

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatDuration(ms) {
  const s = Math.floor(ms / 1000);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatTimestamp() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function getSupportedMimeType() {
  const candidates = [
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm',
    'video/mp4;codecs=h264,aac',
    'video/mp4',
  ];
  return candidates.find((t) => MediaRecorder.isTypeSupported(t)) || '';
}

// ─── Video recording ──────────────────────────────────────────────────────────
async function startRecording() {
  recordedChunks = [];

  let screenStream;
  try {
    screenStream = await navigator.mediaDevices.getDisplayMedia({
      video: { frameRate: { ideal: 30 }, cursor: 'always' },
    });
  } catch (err) {
    if (err.name === 'NotAllowedError') showPermissionHint();
    else alert(`Could not start screen capture: ${err.message}`);
    return;
  }

  let audioTracks = [];
  if (audioToggle.checked) {
    try {
      const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      audioTracks = audioStream.getAudioTracks();
    } catch { /* silently skip */ }
  }

  const combinedStream = new MediaStream([
    ...screenStream.getVideoTracks(),
    ...audioTracks,
    ...screenStream.getAudioTracks(),
  ]);

  const mimeType = getSupportedMimeType();
  mediaRecorder = new MediaRecorder(combinedStream, mimeType ? { mimeType } : {});

  mediaRecorder.ondataavailable = (e) => { if (e.data?.size > 0) recordedChunks.push(e.data); };
  mediaRecorder.onstop = () => {
    const duration = Date.now() - startTime;
    const blob = new Blob(recordedChunks, { type: mimeType || 'video/webm' });
    addRecordingToList(blob, duration);
    combinedStream.getTracks().forEach((t) => t.stop());
    setUiStopped();
  };

  screenStream.getVideoTracks()[0].onended = () => {
    if (mediaRecorder?.state !== 'inactive') mediaRecorder.stop();
  };

  mediaRecorder.start(1000);
  startTime = Date.now();

  preview.srcObject = combinedStream;
  preview.classList.add('active');
  placeholder.classList.add('hidden');
  recordingBadge.classList.add('visible');
  startBtn.disabled = true;
  stopBtn.disabled = false;
  audioToggle.disabled = true;
}

function stopRecording() {
  if (mediaRecorder?.state !== 'inactive') mediaRecorder.stop();
}

function setUiStopped() {
  preview.srcObject = null;
  preview.classList.remove('active');
  placeholder.classList.remove('hidden');
  recordingBadge.classList.remove('visible');
  startBtn.disabled = false;
  stopBtn.disabled = true;
  audioToggle.disabled = false;
}

function addRecordingToList(blob, durationMs) {
  recordingCount++;
  const ext      = blob.type.includes('mp4') ? 'mp4' : 'webm';
  const fileName = `recording-${recordingCount}.${ext}`;
  const url      = URL.createObjectURL(blob);

  emptyState.style.display = 'none';

  const li = document.createElement('li');
  li.className = 'recording-item';
  li.innerHTML = `
    <div class="recording-info">
      <div class="recording-icon">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 10l4.553-2.276A1 1 0 0121 8.723v6.554a1 1 0 01-1.447.894L15 14"/>
          <rect x="3" y="6" width="12" height="12" rx="2"/>
        </svg>
      </div>
      <div class="recording-meta">
        <span class="recording-name">${fileName}</span>
        <span class="recording-details">${formatTimestamp()} &middot; ${formatDuration(durationMs)} &middot; ${formatSize(blob.size)}</span>
      </div>
    </div>
    <div class="recording-actions">
      <button class="btn btn-outline btn-sm" onclick="downloadFile('${url}','${fileName}')">Download</button>
      <button class="btn btn-ghost btn-sm" onclick="removeItem(this,'${url}','${recordingsUl.id}')">Delete</button>
    </div>`;
  recordingsUl.prepend(li);
}

// ─── Still capture ────────────────────────────────────────────────────────────
async function shareScreenForStill() {
  if (stillStream) return;
  try {
    stillStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
    preview.srcObject = stillStream;
    preview.classList.add('active');
    placeholder.classList.add('hidden');
    captureBtn.disabled = false;

    stillStream.getVideoTracks()[0].onended = () => {
      stillStream = null;
      preview.srcObject = null;
      preview.classList.remove('active');
      placeholder.classList.remove('hidden');
      captureBtn.disabled = true;
    };
  } catch (err) {
    if (err.name !== 'NotAllowedError') alert(`Could not start screen capture: ${err.message}`);
  }
}

function captureStill() {
  if (!stillStream) return;
  const canvas = document.createElement('canvas');
  canvas.width  = preview.videoWidth;
  canvas.height = preview.videoHeight;
  canvas.getContext('2d').drawImage(preview, 0, 0);

  canvas.toBlob((blob) => {
    stillCount++;
    const fileName = `still-${stillCount}.png`;
    const url      = URL.createObjectURL(blob);

    capturedImages.style.display = '';

    const li = document.createElement('li');
    li.className = 'recording-item';
    li.innerHTML = `
      <div class="recording-info">
        <div class="recording-icon" style="background:#0ea5e9">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
            <circle cx="12" cy="13" r="4"/>
          </svg>
        </div>
        <div class="recording-meta">
          <span class="recording-name">${fileName}</span>
          <span class="recording-details">${formatTimestamp()} &middot; ${canvas.width}×${canvas.height}</span>
        </div>
      </div>
      <div class="recording-actions">
        <button class="btn btn-outline btn-sm" onclick="downloadFile('${url}','${fileName}')">Download</button>
        <button class="btn btn-ghost btn-sm" onclick="removeItem(this,'${url}','capturedList')">Delete</button>
      </div>`;
    capturedList.prepend(li);
  }, 'image/png');
}

// ─── Shared utils ─────────────────────────────────────────────────────────────
function downloadFile(url, fileName) {
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
}

function removeItem(btn, url, listId) {
  btn.closest('.recording-item').remove();
  URL.revokeObjectURL(url);
  const list = document.getElementById(listId);
  if (list && list.children.length === 0) {
    // Hide captured stills section when empty
    if (listId === 'capturedList') capturedImages.style.display = 'none';
    // Show empty-state for recordings
    if (listId === 'recordingsUl') emptyState.style.display = '';
  }
}

function showPermissionHint() {
  if (document.getElementById('permissionHint')) return;
  const hint = document.createElement('div');
  hint.id = 'permissionHint';
  hint.style.cssText = `
    background:#1e293b;border:1px solid #334155;border-left:3px solid #f59e0b;
    border-radius:8px;padding:.9rem 1.1rem;margin-bottom:1rem;
    font-size:.85rem;color:#cbd5e1;line-height:1.5`;
  hint.innerHTML = `
    <strong style="color:#fbbf24">Screen recording permission required</strong><br>
    On macOS, go to <strong>System Settings → Privacy &amp; Security → Screen Recording</strong>
    and enable it for your browser, then restart and try again.
    <button onclick="this.parentElement.remove()" style="
      float:right;background:none;border:none;color:#64748b;
      cursor:pointer;font-size:1rem;line-height:1;margin-top:-2px">✕</button>`;
  document.querySelector('.controls').before(hint);
}

// ─── Floating nav + mode switching ───────────────────────────────────────────
const floatNav        = document.getElementById('floatNav');
const navIndicator    = document.getElementById('navIndicator');
const previewContainer = document.getElementById('previewContainer');
const navBtns         = [...document.querySelectorAll('.nav-btn')];

function positionIndicator(btn, animate = true) {
  if (!animate) navIndicator.classList.add('no-anim');
  const navRect = floatNav.getBoundingClientRect();
  const btnRect = btn.getBoundingClientRect();
  navIndicator.style.left = `${btnRect.left - navRect.left}px`;
  if (!animate) requestAnimationFrame(() => navIndicator.classList.remove('no-anim'));
}

function switchMode(targetBtn) {
  const mode = targetBtn.dataset.mode;

  // Stop any active still stream when leaving still mode
  const prevMode = document.querySelector('.nav-btn.is-active')?.dataset.mode;
  if (prevMode === 'still' && mode !== 'still' && stillStream) {
    stillStream.getTracks().forEach((t) => t.stop());
    stillStream = null;
    captureBtn.disabled = true;
    preview.srcObject = null;
    preview.classList.remove('active');
    placeholder.classList.remove('hidden');
  }

  // Update active button state
  navBtns.forEach((b) => b.classList.remove('is-active'));
  targetBtn.classList.add('is-active');

  // Slide indicator
  positionIndicator(targetBtn);

  // Show/hide preview (hidden in "open" mode)
  previewContainer.classList.toggle('hide', mode === 'open');

  // Switch panels
  document.querySelectorAll('.mode-panel').forEach((p) => p.classList.remove('is-active'));
  document.getElementById(`panel-${mode}`).classList.add('is-active');
}

navBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    // Bounce animation
    btn.classList.remove('bouncing');
    void btn.offsetWidth; // reflow to restart animation
    btn.classList.add('bouncing');
    btn.addEventListener('animationend', () => btn.classList.remove('bouncing'), { once: true });

    switchMode(btn);
  });
});

// Set initial indicator position without animation after layout
window.addEventListener('load', () => {
  const activeBtn = document.querySelector('.nav-btn.is-active');
  if (activeBtn) positionIndicator(activeBtn, false);
});

// ─── Animated film grain ──────────────────────────────────────────────────────
(function initGrain() {
  const canvas = document.getElementById('navGrain');
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0, h = 0;

  function draw() {
    const cw = Math.round(canvas.offsetWidth  * dpr);
    const ch = Math.round(canvas.offsetHeight * dpr);
    if (cw !== w || ch !== h) {
      canvas.width  = w = cw;
      canvas.height = h = ch;
    }
    const ctx  = canvas.getContext('2d');
    const img  = ctx.createImageData(w, h);
    const data = img.data;
    for (let i = 0; i < data.length; i += 4) {
      const v = (Math.random() * 255) | 0;
      data[i] = data[i + 1] = data[i + 2] = v;
      data[i + 3] = (Math.random() * 28) | 0; // low alpha for subtlety
    }
    ctx.putImageData(img, 0, 0);
    // ~24 fps grain to feel like real film
    setTimeout(() => requestAnimationFrame(draw), 42);
  }

  draw();
}());

// ─── Wire up recording controls ───────────────────────────────────────────────
startBtn.addEventListener('click', startRecording);
stopBtn.addEventListener('click', stopRecording);
shareScreenBtn.addEventListener('click', shareScreenForStill);
captureBtn.addEventListener('click', captureStill);
