document.addEventListener('DOMContentLoaded', function () {
  // Auto-dismiss alerts after 5 seconds
  const alerts = document.querySelectorAll('.alert-dismissible');
  alerts.forEach(function (alert) {
    setTimeout(function () {
      const bsAlert = bootstrap.Alert.getOrCreateInstance(alert);
      bsAlert.close();
    }, 5000);
  });

  // Employment form: toggle end date based on "currently work here" checkbox
  const isCurrentCheckbox = document.getElementById('is_current');
  const endDateInput = document.getElementById('end_date');
  if (isCurrentCheckbox && endDateInput) {
    isCurrentCheckbox.addEventListener('change', function () {
      endDateInput.disabled = this.checked;
      if (this.checked) endDateInput.value = '';
    });
    // Set initial state
    if (isCurrentCheckbox.checked) {
      endDateInput.disabled = true;
    }
  }

  // Client-side password strength indicator
  const passwordInput = document.getElementById('password');
  if (passwordInput && passwordInput.closest('form[action*="register"]')) {
    passwordInput.addEventListener('input', function () {
      const val = this.value;
      let strength = 0;
      if (val.length >= 8) strength++;
      if (/[A-Z]/.test(val)) strength++;
      if (/[a-z]/.test(val)) strength++;
      if (/[0-9]/.test(val)) strength++;
      if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(val)) strength++;

      const colours = ['danger', 'danger', 'warning', 'info', 'success', 'success'];
      const labels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong', 'Strong'];

      let indicator = document.getElementById('password-strength');
      if (!indicator) {
        indicator = document.createElement('div');
        indicator.id = 'password-strength';
        indicator.className = 'mt-1';
        this.parentNode.appendChild(indicator);
      }

      indicator.innerHTML = val.length > 0
        ? `<div class="progress" style="height:5px;"><div class="progress-bar bg-${colours[strength]}" style="width:${strength * 20}%"></div></div><small class="text-${colours[strength]}">${labels[strength]}</small>`
        : '';
    });
  }
});
