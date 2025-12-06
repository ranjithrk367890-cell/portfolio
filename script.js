// Modal open/close logic (vanilla JS)
document.addEventListener('DOMContentLoaded', function(){
	const overlay = document.getElementById('modal-overlay');
	const openButtons = document.querySelectorAll('[data-modal]');
	const closeButtons = document.querySelectorAll('.modal-close');

	openButtons.forEach(btn => {
		btn.addEventListener('click', () => {
			const id = btn.getAttribute('data-modal');
			const modal = document.getElementById(id);
			if(!modal) return;
			// Show overlay and the modal (make only the target visible)
			overlay.classList.add('open');
			overlay.setAttribute('aria-hidden', 'false');
			// hide all modals, then show target
			overlay.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
			modal.style.display = 'block';
			// focus the close button for accessibility
			const close = modal.querySelector('.modal-close');
			if(close) close.focus();
		});
	});

	closeButtons.forEach(btn => {
		btn.addEventListener('click', closeModal);
	});

	// Close when clicking overlay background (outside modal)
	overlay.addEventListener('click', function(e){
		if(e.target === overlay) closeModal();
	});

	// Close on Escape key
	document.addEventListener('keydown', function(e){
		if(e.key === 'Escape') closeModal();
	});

	function closeModal(){
		overlay.classList.remove('open');
		overlay.setAttribute('aria-hidden', 'true');
		overlay.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
	}

	// Resolve resume file: try candidates (allows existing filename with spaces)
	(function(){
		const resumeBtn = document.querySelector('.resume-btn');
		// candidate filenames to try (relative to index.html)
		const candidates = ['./resume.pdf'];

		async function findAndBind() {
			let found = null;
			for (const p of candidates) {
				try {
					const res = await fetch(encodeURI(p), { method: 'HEAD' });
					if (res && res.ok) { found = p; break; }
				} catch (err) {
					// ignore network errors for this attempt
				}
			}

			if (!found) {
				console.warn("Warning: no resume file found. Expected './resume.pdf' in the same folder as index.html.");
				return;
			}

			// Update anchor href if present
			if (resumeBtn) {
				resumeBtn.setAttribute('href', found);
				// Bind click to both open in new tab and trigger download
				resumeBtn.addEventListener('click', function(e){
					e.preventDefault();
					const url = resumeBtn.getAttribute('href');
					// Open in new tab (user-initiated)
					window.open(url, '_blank', 'noopener');
					// Trigger download programmatically
					const a = document.createElement('a');
					a.href = url;
					a.download = '';
					document.body.appendChild(a);
					a.click();
					a.remove();
				});
			}
		}

		findAndBind();
	})();
});
