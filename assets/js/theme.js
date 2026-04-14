(function() {
	var STORAGE_KEY = 'stig-theme';
	var root = document.documentElement;

	function getPreferred() {
		var saved = localStorage.getItem(STORAGE_KEY);
		if (saved) return saved;
		return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ?
			'dark' : 'light';
	}

	function apply(mode) {
		if (mode === 'dark') {
			root.classList.add('dark-mode');
		} else {
			root.classList.remove('dark-mode');
		}
		localStorage.setItem(STORAGE_KEY, mode);
		var icon = document.querySelector('#theme-toggle i');
		if (icon) {
			icon.className = mode === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
		}
	}

	document.addEventListener('DOMContentLoaded', function() {
		var btn = document.createElement('button');
		btn.id = 'theme-toggle';
		btn.setAttribute('aria-label', 'Toggle dark mode');
		btn.innerHTML = '<i class="fas ' + (getPreferred() === 'dark' ? 'fa-sun' : 'fa-moon') + '"></i>';
		document.body.appendChild(btn);

		apply(getPreferred());

		btn.addEventListener('click', function() {
			var current = root.classList.contains('dark-mode') ? 'dark' : 'light';
			apply(current === 'dark' ? 'light' : 'dark');
		});
	});
})();