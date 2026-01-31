// Welcome Message with User Name - JavaScript untuk fill "Name" di Home Page
window.addEventListener('DOMContentLoaded', function() {
    // Set welcome message with prompt
    setTimeout(function() {
        const userNameSpan = document.getElementById('userName');
        if (userNameSpan) {
            const userName = prompt("Please enter your name:", "Harri");
            if (userName && userName.trim() !== "") {
                userNameSpan.textContent = userName;
            }
        }
    }, 500);
});

// Form Validation Function
function validateForm(formData) {
    const errors = [];
    
    // Validate Name
    if (!formData.name || formData.name.trim() === "") {
        errors.push("Name is required");
    } else if (formData.name.trim().length < 3) {
        errors.push("Name must be at least 3 characters long");
    }
    
    // Validate Birthdate
    if (!formData.birthdate) {
        errors.push("Birthdate is required");
    } else {
        const birthDate = new Date(formData.birthdate);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        
        if (birthDate > today) {
            errors.push("Birthdate cannot be in the future");
        } else if (age < 13) {
            errors.push("You must be at least 13 years old");
        } else if (age > 120) {
            errors.push("Please enter a valid birthdate");
        }
    }
    
    // Validate Gender
    if (!formData.gender || formData.gender === "") {
        errors.push("Gender is required");
    }
    
    // Validate Message
    if (!formData.message || formData.message.trim() === "") {
        errors.push("Message is required");
    } else if (formData.message.trim().length < 10) {
        errors.push("Message must be at least 10 characters long");
    }
    
    return errors;
}

// Display Form Values on HTML
function displayFormValues(formData) {
    const formValuesDiv = document.getElementById('formValues');
    
    if (formValuesDiv) {
        // Calculate age from birthdate
        const birthDate = new Date(formData.birthdate);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        
        // Format the date for display
        const formattedDate = birthDate.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
        
        // Escape HTML function
        function escapeHtml(text) {
            const map = {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            };
            return text.replace(/[&<>"']/g, m => map[m]);
        }
        
        // Display the values on HTML
        formValuesDiv.innerHTML = `
            <h3 class="text-2xl font-bold text-purple-600 mb-6">✅ Form Submitted Successfully!</h3>
            <div class="space-y-3">
                <p class="p-3 bg-white rounded"><strong class="text-purple-600">Name:</strong> ${escapeHtml(formData.name)}</p>
                <p class="p-3 bg-white rounded"><strong class="text-purple-600">Tanggal Lahir:</strong> ${formattedDate} (${age} tahun)</p>
                <p class="p-3 bg-white rounded"><strong class="text-purple-600">Jenis Kelamin:</strong> ${escapeHtml(formData.gender)}</p>
                <p class="p-3 bg-white rounded"><strong class="text-purple-600">Pesan:</strong> ${escapeHtml(formData.message)}</p>
            </div>
        `;
        
        formValuesDiv.classList.remove('hidden');
        formValuesDiv.classList.add('block');
        
        // Scroll to the form values
        formValuesDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Form Submit Handler - Validate & Show Values
document.addEventListener('DOMContentLoaded', function() {
    const messageForm = document.getElementById('messageForm');
    
    if (messageForm) {
        messageForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const formData = {
                name: this.name.value,
                birthdate: this.birthdate.value,
                gender: this.gender.value,
                message: this.message.value
            };
            
            // Validate form
            const errors = validateForm(formData);
            
            if (errors.length > 0) {
                // Show errors
                alert("Form Validation Errors:\n\n" + errors.join("\n"));
                return false;
            }
            
            // Display form values on HTML
            displayFormValues(formData);
            
            // Show success message
            alert("Form submitted successfully! Please check the details below the form.");
            
            return false;
        });
    }
});

// Smooth Scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
