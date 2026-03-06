'use strict';

const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const audioToggle = document.getElementById('audioToggle');
const preview = document.getElementById('preview');
const placeholder = document.getElementById('placeholder');
const recordingBadge = document.getElementById('recordingBadge');
const recordingsUl = document.getElementById('recordingsUl');
const emptyState = document.getElementById('emptyState');

let mediaRecorder = null;
let recordedChunks = [];
let recordingCount = 0;
let startTime = null;

function formatDuration(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const seconds = (totalSeconds % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatTimestamp() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

// Pick the best supported MIME type for the current browser/OS
function getSupportedMimeType() {
  const candidates = [
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm',
    'video/mp4;codecs=h264,aac', // Safari / macOS
    'video/mp4',
  ];
  return candidates.find((t) => MediaRecorder.isTypeSupported(t)) || '';
}

async function startRecording() {
  recordedChunks = [];

  const displayConstraints = {
    video: {
      frameRate: { ideal: 30 },
      // Hint cursor capture on macOS – may be ignored but doesn't hurt
      cursor: 'always',
    },
  };

  let screenStream;
  try {
    screenStream = await navigator.mediaDevices.getDisplayMedia(displayConstraints);
  } catch (err) {
    if (err.name === 'NotAllowedError') {
      // macOS: the user may need to grant Screen Recording permission
      // to their browser in System Settings > Privacy & Security > Screen Recording
      showPermissionHint();
    } else {
      alert(`Could not start screen capture: ${err.message}`);
    }
    return;
  }

  let audioTracks = [];
  if (audioToggle.checked) {
    try {
      const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      audioTracks = audioStream.getAudioTracks();
    } catch {
      // Silently skip mic audio if denied
    }
  }

  const combinedStream = new MediaStream([
    ...screenStream.getVideoTracks(),
    ...audioTracks,
    ...screenStream.getAudioTracks(), // system audio, if shared
  ]);

  const mimeType = getSupportedMimeType();
  const options = mimeType ? { mimeType } : {};

  mediaRecorder = new MediaRecorder(combinedStream, options);

  mediaRecorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) recordedChunks.push(e.data);
  };

  mediaRecorder.onstop = () => {
    const duration = Date.now() - startTime;
    const blob = new Blob(recordedChunks, { type: mimeType || 'video/webm' });
    addRecordingToList(blob, duration);
    combinedStream.getTracks().forEach((t) => t.stop());
    setUiStopped();
  };

  // If the user stops sharing via the browser's native "Stop sharing" button
  screenStream.getVideoTracks()[0].onended = () => {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
  };

  mediaRecorder.start(1000); // collect data every second
  startTime = Date.now();

  // Show live preview
  preview.srcObject = combinedStream;
  preview.classList.add('active');
  placeholder.classList.add('hidden');
  recordingBadge.classList.add('visible');

  startBtn.disabled = true;
  stopBtn.disabled = false;
  audioToggle.disabled = true;
}

function stopRecording() {
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop();
  }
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
  const index = recordingCount;
  const timestamp = formatTimestamp();
  const duration = formatDuration(durationMs);
  const size = formatSize(blob.size);
  const url = URL.createObjectURL(blob);

  // Determine file extension
  const isMP4 = blob.type.includes('mp4');
  const ext = isMP4 ? 'mp4' : 'webm';
  const fileName = `recording-${index}.${ext}`;

  emptyState.style.display = 'none';

  const li = document.createElement('li');
  li.className = 'recording-item';
  li.dataset.index = index;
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
        <span class="recording-details">${timestamp} &middot; ${duration} &middot; ${size}</span>
      </div>
    </div>
    <div class="recording-actions">
      <button class="btn btn-outline btn-sm" onclick="downloadRecording('${url}', '${fileName}')">Download</button>
      <button class="btn btn-ghost btn-sm" onclick="removeRecording(this, '${url}')">Delete</button>
    </div>
  `;

  recordingsUl.prepend(li);
}

function downloadRecording(url, fileName) {
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
}

function removeRecording(btn, url) {
  const li = btn.closest('.recording-item');
  li.remove();
  URL.revokeObjectURL(url);
  if (recordingsUl.children.length === 0) {
    emptyState.style.display = '';
  }
}

function showPermissionHint() {
  const existing = document.getElementById('permissionHint');
  if (existing) return;

  const hint = document.createElement('div');
  hint.id = 'permissionHint';
  hint.style.cssText = `
    background: #1e293b;
    border: 1px solid #334155;
    border-left: 3px solid #f59e0b;
    border-radius: 8px;
    padding: 0.9rem 1.1rem;
    margin-bottom: 1rem;
    font-size: 0.85rem;
    color: #cbd5e1;
    line-height: 1.5;
  `;
  hint.innerHTML = `
    <strong style="color:#fbbf24">Screen recording permission required</strong><br>
    On macOS, you may need to grant <em>Screen Recording</em> permission to your browser.<br>
    Go to <strong>System Settings → Privacy &amp; Security → Screen Recording</strong>
    and enable it for your browser, then restart the browser and try again.
    <button onclick="this.parentElement.remove()" style="
      float:right; background:none; border:none; color:#64748b;
      cursor:pointer; font-size:1rem; line-height:1; margin-top:-2px
    ">✕</button>
  `;
  document.querySelector('.controls').before(hint);
}

startBtn.addEventListener('click', startRecording);
stopBtn.addEventListener('click', stopRecording);
