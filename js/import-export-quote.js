(function () {
  if (window.__airwinImportExportLoaded) return;
  window.__airwinImportExportLoaded = true;

  var STYLE_ID = 'airwin-ie-quote-style';
  var MODAL_ID = 'airwin-ie-modal';

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '/* Navbar Import / Export Button beside Tracking */',
      '.header-nav-actions {',
      '  display: flex !important;',
      '  align-items: center !important;',
      '  gap: 1.0rem !important;',
      '  flex-shrink: 0 !important;',
      '}',
      '.header-ie-btn {',
      '  display: inline-flex !important;',
      '  align-items: center !important;',
      '  justify-content: center !important;',
      '  gap: 0.55rem !important;',
      '  padding: 0.85rem 2.0rem !important;',
      '  border-radius: 9999px !important;',
      '  background-color: rgba(255, 255, 255, 0.94) !important;',
      '  color: #0077ee !important;',
      '  border: 1.5px solid #0077ee !important;',
      '  font-family: inherit !important;',
      '  font-size: 1.2rem !important;',
      '  font-weight: 600 !important;',
      '  letter-spacing: 0.05em !important;',
      '  text-transform: uppercase !important;',
      '  white-space: nowrap !important;',
      '  line-height: 1 !important;',
      '  cursor: pointer !important;',
      '  pointer-events: auto !important;',
      '  transition: background-color 0.22s ease, color 0.22s ease, transform 0.2s ease, box-shadow 0.22s ease !important;',
      '  box-shadow: 0 2px 10px rgba(0, 119, 238, 0.12) !important;',
      '}',
      '.header-ie-btn:hover,',
      '.header-ie-btn.is-active {',
      '  background-color: #0077ee !important;',
      '  color: #ffffff !important;',
      '  transform: translateY(-1px) !important;',
      '  box-shadow: 0 6px 18px rgba(0, 119, 238, 0.32) !important;',
      '}',
      '.header-ie-btn svg {',
      '  width: 1.35rem !important;',
      '  height: 1.35rem !important;',
      '  flex-shrink: 0 !important;',
      '}',
      '@media (max-width: 991px) {',
      '  .header-nav-actions {',
      '    gap: 0.65rem !important;',
      '  }',
      '  .header-ie-btn {',
      '    padding: 0.7rem 1.35rem !important;',
      '    font-size: 1.02rem !important;',
      '  }',
      '}',
      '@media (max-width: 767px) {',
      '  .header-nav-actions {',
      '    gap: 0.5rem !important;',
      '  }',
      '  .header-ie-btn {',
      '    padding: 0.6rem 1.05rem !important;',
      '    font-size: 0.92rem !important;',
      '    letter-spacing: 0.03em !important;',
      '  }',
      '  .header-ie-btn svg {',
      '    display: none !important;',
      '  }',
      '}',
      '@media (max-width: 420px) {',
      '  .header-brand-logo {',
      '    height: 2.2rem !important;',
      '  }',
      '  .header-ie-btn {',
      '    padding: 0.56rem 0.82rem !important;',
      '    font-size: 0.84rem !important;',
      '  }',
      '  .header-tracking-btn {',
      '    padding: 0.58rem 1.05rem !important;',
      '    font-size: 0.88rem !important;',
      '  }',
      '}',
      '',
      '/* Import / Export Dropdown Form (anchored beneath button, NO backdrop blur/dim) */',
      '#airwin-ie-modal {',
      '  position: fixed !important;',
      '  top: 72px;',
      '  right: 24px;',
      '  z-index: 1000000 !important;',
      '  display: none !important;',
      '  width: 400px !important;',
      '  max-width: calc(100vw - 24px) !important;',
      '  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;',
      '  pointer-events: auto !important;',
      '}',
      '#airwin-ie-modal.is-open {',
      '  display: block !important;',
      '}',
      '.airwin-ie-arrow {',
      '  position: absolute !important;',
      '  top: -7px !important;',
      '  width: 14px !important;',
      '  height: 14px !important;',
      '  background: #ffffff !important;',
      '  border-left: 1px solid #dbe4ef !important;',
      '  border-top: 1px solid #dbe4ef !important;',
      '  transform: rotate(45deg) !important;',
      '  z-index: 3 !important;',
      '  pointer-events: none !important;',
      '}',
      '.airwin-ie-card {',
      '  position: relative !important;',
      '  z-index: 2 !important;',
      '  width: 100% !important;',
      '  max-height: calc(100vh - 96px) !important;',
      '  overflow-y: auto !important;',
      '  overscroll-behavior: contain !important;',
      '  background: #ffffff !important;',
      '  color: #0f172a !important;',
      '  border-radius: 16px !important;',
      '  border: 1px solid #dbe4ef !important;',
      '  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.16), 0 4px 16px rgba(0, 119, 238, 0.10) !important;',
      '  padding: 18px 20px 20px !important;',
      '  box-sizing: border-box !important;',
      '  animation: airwinIeDropDown 0.2s cubic-bezier(0.16, 1, 0.3, 1) !important;',
      '}',
      '.airwin-ie-header {',
      '  display: flex !important;',
      '  align-items: flex-start !important;',
      '  justify-content: space-between !important;',
      '  gap: 10px !important;',
      '  margin-bottom: 12px !important;',
      '}',
      '.airwin-ie-badge {',
      '  display: inline-flex !important;',
      '  align-items: center !important;',
      '  gap: 6px !important;',
      '  padding: 3px 9px !important;',
      '  border-radius: 999px !important;',
      '  background: #eef8fd !important;',
      '  color: #0077ee !important;',
      '  font-size: 10px !important;',
      '  font-weight: 700 !important;',
      '  letter-spacing: 0.08em !important;',
      '  text-transform: uppercase !important;',
      '  margin-bottom: 4px !important;',
      '}',
      '.airwin-ie-badge-dot {',
      '  width: 6px !important;',
      '  height: 6px !important;',
      '  border-radius: 50% !important;',
      '  background: #0077ee !important;',
      '}',
      '.airwin-ie-title {',
      '  margin: 0 !important;',
      '  font-size: 18px !important;',
      '  font-weight: 800 !important;',
      '  line-height: 1.2 !important;',
      '  color: #0f172a !important;',
      '  letter-spacing: -0.02em !important;',
      '}',
      '.airwin-ie-sub {',
      '  margin: 2px 0 0 !important;',
      '  font-size: 12px !important;',
      '  color: #64748b !important;',
      '  line-height: 1.35 !important;',
      '}',
      '.airwin-ie-close {',
      '  width: 28px !important;',
      '  height: 28px !important;',
      '  border-radius: 50% !important;',
      '  border: 1px solid #e2e8f0 !important;',
      '  background: #f8fafc !important;',
      '  color: #475569 !important;',
      '  font-size: 16px !important;',
      '  line-height: 1 !important;',
      '  display: inline-flex !important;',
      '  align-items: center !important;',
      '  justify-content: center !important;',
      '  cursor: pointer !important;',
      '  flex-shrink: 0 !important;',
      '  transition: background-color 0.2s ease, color 0.2s ease !important;',
      '}',
      '.airwin-ie-close:hover {',
      '  background: #e2e8f0 !important;',
      '  color: #0f172a !important;',
      '}',
      '.airwin-ie-tabs {',
      '  display: grid !important;',
      '  grid-template-columns: 1fr 1fr !important;',
      '  gap: 5px !important;',
      '  padding: 4px !important;',
      '  background: #f1f5f9 !important;',
      '  border-radius: 10px !important;',
      '  margin-bottom: 12px !important;',
      '}',
      '.airwin-ie-tab {',
      '  border: none !important;',
      '  background: transparent !important;',
      '  color: #475569 !important;',
      '  font-size: 12.5px !important;',
      '  font-weight: 700 !important;',
      '  padding: 7px 8px !important;',
      '  border-radius: 7px !important;',
      '  cursor: pointer !important;',
      '  transition: background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease !important;',
      '}',
      '.airwin-ie-tab.is-active {',
      '  background: #0077ee !important;',
      '  color: #ffffff !important;',
      '  box-shadow: 0 2px 8px rgba(0, 119, 238, 0.28) !important;',
      '}',
      '.airwin-ie-form {',
      '  display: flex !important;',
      '  flex-direction: column !important;',
      '  gap: 9px !important;',
      '}',
      '.airwin-ie-form.is-hidden {',
      '  display: none !important;',
      '}',
      '.airwin-ie-row-2 {',
      '  display: grid !important;',
      '  grid-template-columns: 1fr 1fr !important;',
      '  gap: 8px !important;',
      '}',
      '@media (max-width: 440px) {',
      '  #airwin-ie-modal {',
      '    left: 12px !important;',
      '    right: 12px !important;',
      '    width: auto !important;',
      '    max-width: none !important;',
      '  }',
      '  .airwin-ie-card {',
      '    padding: 16px 15px 18px !important;',
      '  }',
      '}',
      '.airwin-ie-field {',
      '  display: flex !important;',
      '  flex-direction: column !important;',
      '  gap: 3px !important;',
      '}',
      '.airwin-ie-label {',
      '  font-size: 10.5px !important;',
      '  font-weight: 700 !important;',
      '  text-transform: uppercase !important;',
      '  letter-spacing: 0.05em !important;',
      '  color: #475569 !important;',
      '  text-align: left !important;',
      '}',
      '.airwin-ie-input {',
      '  width: 100% !important;',
      '  box-sizing: border-box !important;',
      '  padding: 8px 10px !important;',
      '  border-radius: 8px !important;',
      '  border: 1px solid #cbd5e1 !important;',
      '  background: #f8fafc !important;',
      '  color: #0f172a !important;',
      '  font-size: 13px !important;',
      '  font-family: inherit !important;',
      '  outline: none !important;',
      '  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease !important;',
      '}',
      '.airwin-ie-input:focus {',
      '  border-color: #0077ee !important;',
      '  background: #ffffff !important;',
      '  box-shadow: 0 0 0 3px rgba(0, 119, 238, 0.14) !important;',
      '}',
      '.airwin-ie-textarea {',
      '  resize: vertical !important;',
      '  min-height: 46px !important;',
      '}',
      '.airwin-ie-submit {',
      '  margin-top: 3px !important;',
      '  width: 100% !important;',
      '  padding: 10px 16px !important;',
      '  border-radius: 9999px !important;',
      '  border: none !important;',
      '  background: #0077ee !important;',
      '  color: #ffffff !important;',
      '  font-size: 13px !important;',
      '  font-weight: 700 !important;',
      '  letter-spacing: 0.03em !important;',
      '  cursor: pointer !important;',
      '  box-shadow: 0 6px 18px rgba(0, 119, 238, 0.3) !important;',
      '  transition: background-color 0.2s ease, transform 0.2s ease !important;',
      '}',
      '.airwin-ie-submit:hover {',
      '  background: #0066cc !important;',
      '  transform: translateY(-1px) !important;',
      '}',
      '.airwin-ie-submit:disabled {',
      '  opacity: 0.65 !important;',
      '  cursor: not-allowed !important;',
      '  transform: none !important;',
      '}',
      '.airwin-ie-error {',
      '  display: none !important;',
      '  padding: 8px 10px !important;',
      '  border-radius: 8px !important;',
      '  background: #fef2f2 !important;',
      '  border: 1px solid #fecaca !important;',
      '  color: #b91c1c !important;',
      '  font-size: 12px !important;',
      '  text-align: left !important;',
      '}',
      '.airwin-ie-error.is-visible {',
      '  display: block !important;',
      '}',
      '.airwin-ie-success {',
      '  display: none !important;',
      '  padding: 16px 14px !important;',
      '  border-radius: 10px !important;',
      '  background: #ecfdf5 !important;',
      '  border: 1px solid #a7f3d0 !important;',
      '  color: #065f46 !important;',
      '  text-align: center !important;',
      '  font-size: 13px !important;',
      '  line-height: 1.5 !important;',
      '}',
      '.airwin-ie-success.is-visible {',
      '  display: block !important;',
      '}',
      '.airwin-ie-success-actions {',
      '  margin-top: 12px !important;',
      '  display: flex !important;',
      '  gap: 8px !important;',
      '  justify-content: center !important;',
      '}',
      '.airwin-ie-secondary-btn {',
      '  padding: 7px 14px !important;',
      '  border-radius: 999px !important;',
      '  border: 1px solid #cbd5e1 !important;',
      '  background: #ffffff !important;',
      '  color: #0f172a !important;',
      '  font-size: 12px !important;',
      '  font-weight: 600 !important;',
      '  cursor: pointer !important;',
      '}',
      '@keyframes airwinIeDropDown { from { opacity: 0; transform: translateY(-8px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  function ensureNavbarButton() {
    var actions = document.querySelector('#airwin-main-header .header-nav-actions');
    if (!actions) return;
    if (!actions.querySelector('.header-ie-btn')) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'header-ie-btn';
      btn.setAttribute('data-airwin-ie-open', 'true');
      btn.setAttribute('aria-haspopup', 'dialog');
      btn.setAttribute('aria-controls', MODAL_ID);
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"/>' +
        '</svg><span>Import / Export</span>';
      var trackBtn = actions.querySelector('.header-tracking-btn');
      if (trackBtn) {
        actions.insertBefore(btn, trackBtn);
      } else {
        actions.appendChild(btn);
      }
    }
  }

  function ensureModal() {
    if (document.getElementById(MODAL_ID)) return document.getElementById(MODAL_ID);
    var modal = document.createElement('div');
    modal.id = MODAL_ID;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'false');
    modal.setAttribute('aria-labelledby', 'airwin-ie-modal-title');
    modal.innerHTML = [
      '<div class="airwin-ie-arrow" id="airwin-ie-arrow"></div>',
      '<div class="airwin-ie-card" data-lenis-prevent="">',
      '  <div class="airwin-ie-header">',
      '    <div>',
      '      <div class="airwin-ie-badge"><span class="airwin-ie-badge-dot"></span>Import &amp; Export</div>',
      '      <h3 class="airwin-ie-title" id="airwin-ie-modal-title">Quick Route Quote</h3>',
      '      <p class="airwin-ie-sub">Enter your From &amp; To locations to send a rate inquiry.</p>',
      '    </div>',
      '    <button type="button" class="airwin-ie-close" data-airwin-ie-close="true" aria-label="Close quote form">&times;</button>',
      '  </div>',
      '  <div class="airwin-ie-tabs" role="tablist">',
      '    <button type="button" class="airwin-ie-tab is-active" data-ie-type="Import" aria-selected="true">&#8595; Import</button>',
      '    <button type="button" class="airwin-ie-tab" data-ie-type="Export" aria-selected="false">&#8593; Export</button>',
      '  </div>',
      '  <form class="airwin-ie-form" id="airwin-ie-quote-form">',
      '    <input type="hidden" name="trade_type" value="Import" />',
      '    <div class="airwin-ie-row-2">',
      '      <div class="airwin-ie-field">',
      '        <label class="airwin-ie-label" for="ieOriginInput">From (Origin)</label>',
      '        <input id="ieOriginInput" class="airwin-ie-input" type="text" name="origin" placeholder="e.g. Dubai / Shanghai" required />',
      '      </div>',
      '      <div class="airwin-ie-field">',
      '        <label class="airwin-ie-label" for="ieDestInput">To (Destination)</label>',
      '        <input id="ieDestInput" class="airwin-ie-input" type="text" name="destination" placeholder="e.g. New Delhi / Cochin" required />',
      '      </div>',
      '    </div>',
      '    <div class="airwin-ie-row-2">',
      '      <div class="airwin-ie-field">',
      '        <label class="airwin-ie-label" for="ieModeSelect">Freight Mode</label>',
      '        <select id="ieModeSelect" class="airwin-ie-input" name="freight_mode">',
      '          <option value="Air Freight">Air Freight</option>',
      '          <option value="Sea Freight">Sea Freight</option>',
      '          <option value="Express Courier">Express Courier</option>',
      '          <option value="Land Transport">Land Transport</option>',
      '        </select>',
      '      </div>',
      '      <div class="airwin-ie-field">',
      '        <label class="airwin-ie-label" for="ieNameInput">Your Name</label>',
      '        <input id="ieNameInput" class="airwin-ie-input" type="text" name="name" placeholder="Full name" required />',
      '      </div>',
      '    </div>',
      '    <div class="airwin-ie-row-2">',
      '      <div class="airwin-ie-field">',
      '        <label class="airwin-ie-label" for="ieMobileInput">Mobile</label>',
      '        <input id="ieMobileInput" class="airwin-ie-input" type="tel" name="mobile" placeholder="+91 98..." required />',
      '      </div>',
      '      <div class="airwin-ie-field">',
      '        <label class="airwin-ie-label" for="ieEmailInput">Email</label>',
      '        <input id="ieEmailInput" class="airwin-ie-input" type="email" name="email" placeholder="you@company.com" required />',
      '      </div>',
      '    </div>',
      '    <div class="airwin-ie-field">',
      '      <label class="airwin-ie-label" for="ieNotesInput">Cargo Details (Optional)</label>',
      '      <textarea id="ieNotesInput" class="airwin-ie-input airwin-ie-textarea" name="comments" rows="2" placeholder="Weight, dimensions, commodity, or notes"></textarea>',
      '    </div>',
      '    <div class="airwin-ie-error" id="airwin-ie-error"></div>',
      '    <button type="submit" class="airwin-ie-submit" id="airwin-ie-submit-btn">Send Import Quote &rarr;</button>',
      '  </form>',
      '  <div class="airwin-ie-success" id="airwin-ie-success">',
      '    <div id="airwin-ie-success-text"></div>',
      '    <div class="airwin-ie-success-actions">',
      '      <button type="button" class="airwin-ie-secondary-btn" id="airwin-ie-reset-btn">New Quote</button>',
      '      <button type="button" class="airwin-ie-secondary-btn" data-airwin-ie-close="true">Close</button>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('\n');
    document.body.appendChild(modal);
    return modal;
  }

  function positionDropdown() {
    var modal = document.getElementById(MODAL_ID);
    if (!modal || !modal.classList.contains('is-open')) return;
    var anchor = document.querySelector('#airwin-main-header .header-ie-btn');
    var arrow = modal.querySelector('#airwin-ie-arrow');
    var vw = window.innerWidth;

    if (!anchor) return;
    var rect = anchor.getBoundingClientRect();
    var topPos = Math.max(52, Math.round(rect.bottom + 10));
    modal.style.top = topPos + 'px';

    if (vw <= 440) {
      modal.style.left = '12px';
      modal.style.right = '12px';
      if (arrow) {
        var btnCenter = rect.left + rect.width / 2;
        var arrowLeft = Math.max(20, Math.min(vw - 44, btnCenter - 12 - 7));
        arrow.style.left = arrowLeft + 'px';
        arrow.style.right = 'auto';
      }
      return;
    }

    var dropWidth = Math.min(400, vw - 24);
    var desiredLeft = rect.left + (rect.width / 2) - (dropWidth / 2);
    var clampedLeft = Math.max(12, Math.min(vw - dropWidth - 12, desiredLeft));

    modal.style.left = Math.round(clampedLeft) + 'px';
    modal.style.right = 'auto';
    modal.style.width = dropWidth + 'px';

    if (arrow) {
      var btnMid = rect.left + rect.width / 2;
      var arrowX = Math.max(22, Math.min(dropWidth - 36, btnMid - clampedLeft - 7));
      arrow.style.left = Math.round(arrowX) + 'px';
      arrow.style.right = 'auto';
    }
  }

  function updateTradeType(type) {
    var modal = ensureModal();
    var hidden = modal.querySelector('input[name="trade_type"]');
    var submitBtn = modal.querySelector('#airwin-ie-submit-btn');
    var origin = modal.querySelector('#ieOriginInput');
    var dest = modal.querySelector('#ieDestInput');
    if (hidden) hidden.value = type;
    if (submitBtn) submitBtn.innerHTML = 'Send ' + type + ' Quote &rarr;';
    if (origin && dest) {
      if (type === 'Export') {
        origin.placeholder = 'e.g. New Delhi / Mumbai';
        dest.placeholder = 'e.g. Dubai / London';
      } else {
        origin.placeholder = 'e.g. Dubai / Shanghai';
        dest.placeholder = 'e.g. New Delhi / Cochin';
      }
    }
    modal.querySelectorAll('.airwin-ie-tab').forEach(function (tab) {
      var active = tab.getAttribute('data-ie-type') === type;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function openModal() {
    injectStyles();
    var modal = ensureModal();
    modal.classList.add('is-open');
    document.querySelectorAll('#airwin-main-header .header-ie-btn').forEach(function (b) {
      b.classList.add('is-active');
      b.setAttribute('aria-expanded', 'true');
    });
    positionDropdown();
    setTimeout(function () {
      positionDropdown();
      var origin = modal.querySelector('#ieOriginInput');
      if (origin && origin.offsetParent !== null) origin.focus({ preventScroll: true });
    }, 40);
  }

  function closeModal() {
    var modal = document.getElementById(MODAL_ID);
    if (!modal) return;
    modal.classList.remove('is-open');
    document.querySelectorAll('#airwin-main-header .header-ie-btn').forEach(function (b) {
      b.classList.remove('is-active');
      b.setAttribute('aria-expanded', 'false');
    });
  }

  function resetFormView() {
    var modal = ensureModal();
    var form = modal.querySelector('#airwin-ie-quote-form');
    var success = modal.querySelector('#airwin-ie-success');
    var err = modal.querySelector('#airwin-ie-error');
    var submitBtn = modal.querySelector('#airwin-ie-submit-btn');
    if (form) {
      form.reset();
      form.classList.remove('is-hidden');
    }
    if (success) success.classList.remove('is-visible');
    if (err) err.classList.remove('is-visible');
    if (submitBtn) {
      submitBtn.disabled = false;
    }
    updateTradeType('Import');
  }

  document.addEventListener('click', function (e) {
    var openTrigger = e.target.closest('[data-airwin-ie-open]');
    if (openTrigger) {
      e.preventDefault();
      e.stopPropagation();
      var drawer = document.getElementById('airwin-mobile-drawer');
      var toggle = document.getElementById('airwin-nav-toggle');
      var fromDrawer = !!(drawer && drawer.contains(openTrigger));
      if (drawer && drawer.classList.contains('is-open')) {
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        if (toggle) {
          toggle.classList.remove('is-active');
          toggle.setAttribute('aria-expanded', 'false');
        }
        document.body.style.overflow = '';
      }
      var existing = document.getElementById(MODAL_ID);
      if (!fromDrawer && existing && existing.classList.contains('is-open')) {
        closeModal();
      } else {
        openModal();
      }
      return;
    }

    if (e.target.closest('[data-airwin-ie-close]')) {
      e.preventDefault();
      closeModal();
      return;
    }

    var tab = e.target.closest('.airwin-ie-tab');
    if (tab) {
      updateTradeType(tab.getAttribute('data-ie-type') || 'Import');
      return;
    }

    if (e.target.closest('#airwin-ie-reset-btn')) {
      resetFormView();
      return;
    }

    // Close dropdown when clicking anywhere outside the dropdown
    var modal = document.getElementById(MODAL_ID);
    if (modal && modal.classList.contains('is-open') && !modal.contains(e.target)) {
      closeModal();
    }
  });

  window.addEventListener('resize', positionDropdown);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var modal = document.getElementById(MODAL_ID);
      if (modal && modal.classList.contains('is-open')) {
        closeModal();
      }
    }
  });

  document.addEventListener('submit', async function (e) {
    var form = e.target && e.target.id === 'airwin-ie-quote-form' ? e.target : null;
    if (!form) return;
    e.preventDefault();
    e.stopPropagation();

    var modal = document.getElementById(MODAL_ID);
    var err = modal.querySelector('#airwin-ie-error');
    var success = modal.querySelector('#airwin-ie-success');
    var successText = modal.querySelector('#airwin-ie-success-text');
    var submitBtn = modal.querySelector('#airwin-ie-submit-btn');

    var tradeType = (form.querySelector('input[name="trade_type"]').value || 'Import').trim();
    var origin = (form.querySelector('input[name="origin"]').value || '').trim();
    var destination = (form.querySelector('input[name="destination"]').value || '').trim();
    var mode = (form.querySelector('select[name="freight_mode"]').value || 'Air Freight').trim();
    var name = (form.querySelector('input[name="name"]').value || '').trim();
    var mobile = (form.querySelector('input[name="mobile"]').value || '').trim();
    var email = (form.querySelector('input[name="email"]').value || '').trim();
    var comments = (form.querySelector('textarea[name="comments"]').value || '').trim();

    if (err) err.classList.remove('is-visible');

    if (!origin || !destination || !name || !mobile || !email) {
      if (err) {
        err.textContent = 'Please fill in From, To, Name, Mobile, and Email.';
        err.classList.add('is-visible');
      }
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    try {
      var res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name,
          mobile: mobile,
          email: email,
          origin: origin,
          destination: destination,
          service_type: tradeType + ' - ' + mode,
          comments: comments || (tradeType + ' quote request from ' + origin + ' to ' + destination)
        })
      });
      var data = await res.json();
      if (res.ok && data.success) {
        form.classList.add('is-hidden');
        if (successText) {
          successText.innerHTML =
            '<strong>&#10003; Quote Request Sent!</strong><br/>' +
            'Thank you, <strong>' + name.replace(/</g, '&lt;') + '</strong>. Our ' + tradeType + ' desk has received your route inquiry (<strong>' +
            origin.replace(/</g, '&lt;') + ' &rarr; ' + destination.replace(/</g, '&lt;') + '</strong>) and will contact you shortly.';
        }
        if (success) success.classList.add('is-visible');
      } else {
        throw new Error(data.error || 'Failed to submit quote request.');
      }
    } catch (ex) {
      if (err) {
        err.textContent = ex && ex.message ? ex.message : 'Network error. Please try again.';
        err.classList.add('is-visible');
      }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Send ' + tradeType + ' Quote &rarr;';
      }
    }
  }, true);

  function init() {
    injectStyles();
    ensureNavbarButton();
    ensureModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  window.AirwinImportExportQuote = { open: openModal, close: closeModal };
})();
