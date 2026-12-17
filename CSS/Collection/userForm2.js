// Form validation and submit button visibility
const form = document.getElementById('loanForm');
const submitContainer = document.getElementById('submitButtonContainer');
const allInputs = form.querySelectorAll('input[required], select[required], textarea[required]');

// Check if all required fields are filled
function checkFormValidity() {
    let allFilled = true;
    
    // Check all required text inputs, selects, and textareas
    allInputs.forEach(input => {
        if (input.type !== 'checkbox' && input.type !== 'radio' && input.type !== 'file') {
            if (!input.value.trim()) {
                allFilled = false;
            }
        }
    });
    
    // Check required file uploads
    const fileInputs = form.querySelectorAll('input[type="file"][required]');
    fileInputs.forEach(input => {
        if (!input.files.length) {
            allFilled = false;
        }
    });
    
    // Check radio buttons (at least one must be selected)
    const radioGroups = {};
    form.querySelectorAll('input[type="radio"][required]').forEach(radio => {
        if (!radioGroups[radio.name]) {
            radioGroups[radio.name] = false;
        }
        if (radio.checked) {
            radioGroups[radio.name] = true;
        }
    });
    
    for (let group in radioGroups) {
        if (!radioGroups[group]) {
            allFilled = false;
        }
    }
    
    // Check checkboxes (at least one communication preference must be checked)
    const commCheckboxes = form.querySelectorAll('input[type="checkbox"][name^="comm"]');
    let commChecked = false;
    commCheckboxes.forEach(checkbox => {
        if (checkbox.checked) commChecked = true;
    });
    if (!commChecked) allFilled = false;
    
    // Check consent checkbox
    const consentCheckbox = document.getElementById('consent');
    if (!consentCheckbox.checked) {
        allFilled = false;
    }
    
    // Show or hide submit button
    submitContainer.style.display = allFilled ? 'block' : 'none';
}

// Add event listeners to all form inputs
allInputs.forEach(input => {
    input.addEventListener('input', checkFormValidity);
    input.addEventListener('change', checkFormValidity);
});

// Add listeners for checkboxes
form.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
    checkbox.addEventListener('change', checkFormValidity);
});

// Add listeners for radio buttons
form.querySelectorAll('input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', checkFormValidity);
});

// File upload visual feedback
document.querySelectorAll('input[type="file"]').forEach(input => {
    input.addEventListener('change', function() {
        const label = this.nextElementSibling;
        const uploadTitle = label.querySelector('.upload-title');
        
        if (this.files.length > 0) {
            uploadTitle.textContent = this.files[0].name;
            label.style.borderColor = '#4caf50';
            label.style.background = 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)';
        }
        
        checkFormValidity();
    });
});

// Form submission
form.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Form submitted successfully! (This is a demo - no actual submission)');
});

// Initial check
checkFormValidity();