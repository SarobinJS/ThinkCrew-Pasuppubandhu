// App state
const state = {
    currentStep: 1,
    formData: {
        quantity: '',
        price: '',
        image: null
    },
    marketPrice: 120 // This would typically come from an API
};

// DOM Elements
const mainContent = document.getElementById('main-content');
const progressSteps = document.querySelectorAll('.progress-step');

// Initialize the app
function init() {
    renderWelcomeScreen();
}

// Render welcome screen with audio button
function renderWelcomeScreen() {
    mainContent.innerHTML = `
        <div class="card">
            <h2>Welcome to Pasuppu Bandhu</h2>
            <p>Tap the button below to start selling your turmeric directly to companies</p>
            <button class="audio-btn" id="start-btn">
                <i class="fas fa-microphone"></i>
            </button>
            <p class="market-price">Current Market Price: ₹${state.marketPrice}/kg</p>
            <button class="btn" id="next-btn">Start Selling</button>
        </div>
    `;

    document.getElementById('next-btn').addEventListener('click', () => {
        state.currentStep = 1;
        updateProgress();
        renderQuantityScreen();
    });
}

// Render quantity input screen
function renderQuantityScreen() {
    mainContent.innerHTML = `
        <div class="card">
            <h2>Quantity</h2>
            <button class="audio-btn" id="play-quantity">
                <i class="fas fa-volume-up"></i>
            </button>
            <div class="input-group">
                <label for="quantity">How many kg of turmeric do you have?</label>
                <input type="number" id="quantity" class="input-field" placeholder="Enter quantity in kg" min="1" step="0.5">
            </div>
            <button class="btn" id="next-quantity" disabled>Next</button>
        </div>
    `;

    const quantityInput = document.getElementById('quantity');
    const nextBtn = document.getElementById('next-quantity');
    
    // Play audio
    document.getElementById('play-quantity').addEventListener('click', () => {
        playAudio('do you have .ogg');
    });
    
    // Validate input
    quantityInput.addEventListener('input', (e) => {
        state.formData.quantity = e.target.value;
        nextBtn.disabled = !e.target.value;
    });
    
    // Handle next button
    nextBtn.addEventListener('click', () => {
        if (state.formData.quantity) {
            state.currentStep = 2;
            updateProgress();
            renderPriceScreen();
        }
    });
    
    // Play audio on page load
    setTimeout(() => playAudio('do you have .ogg'), 500);
}

// Render price input screen
function renderPriceScreen() {
    mainContent.innerHTML = `
        <div class="card">
            <h2>Price</h2>
            <button class="audio-btn" id="play-price">
                <i class="fas fa-volume-up"></i>
            </button>
            <p class="market-price">Current Market Price: ₹${state.marketPrice}/kg</p>
            <div class="input-group">
                <label for="price">What is your expected price per kg? (₹)</label>
                <input type="number" id="price" class="input-field" placeholder="Enter price per kg" min="1">
            </div>
            <button class="btn" id="next-price" disabled>Next</button>
        </div>
    `;

    const priceInput = document.getElementById('price');
    const nextBtn = document.getElementById('next-price');
    
    // Play audio
    document.getElementById('play-price').addEventListener('click', () => {
        playAudio('what is the rate.ogg');
    });
    
    // Validate input
    priceInput.addEventListener('input', (e) => {
        state.formData.price = e.target.value;
        nextBtn.disabled = !e.target.value;
    });
    
    // Handle next button
    nextBtn.addEventListener('click', () => {
        if (state.formData.price) {
            state.currentStep = 3;
            updateProgress();
            renderImageUploadScreen();
        }
    });
    
    // Play audio on page load
    setTimeout(() => playAudio('what is the rate.ogg'), 500);
}

// Render image upload screen
function renderImageUploadScreen() {
    mainContent.innerHTML = `
        <div class="card">
            <h2>Upload Image</h2>
            <button class="audio-btn" id="play-image">
                <i class="fas fa-volume-up"></i>
            </button>
            <p>Please upload a clear photo of your turmeric</p>
            
            <div class="image-upload-options">
                <div class="upload-option" id="camera-option">
                    <i class="fas fa-camera"></i>
                    <div>Take Photo</div>
                </div>
                <div class="upload-option" id="gallery-option">
                    <i class="fas fa-images"></i>
                    <div>Choose from Gallery</div>
                </div>
            </div>
            
            <div id="image-preview" style="display: none; margin: 20px 0;">
                <img id="preview" src="#" alt="Preview" style="max-width: 100%; border-radius: 10px;">
            </div>
            
            <button class="btn" id="submit-btn" style="margin-top: 20px;" disabled>Submit</button>
        </div>
    `;

    const cameraOption = document.getElementById('camera-option');
    const galleryOption = document.getElementById('gallery-option');
    const submitBtn = document.getElementById('submit-btn');
    const imagePreview = document.getElementById('image-preview');
    const preview = document.getElementById('preview');
    
    // Play audio
    document.getElementById('play-image').addEventListener('click', () => {
        playAudio('get image.ogg');
    });
    
    // Handle camera option
    cameraOption.addEventListener('click', () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.capture = 'camera';
        input.accept = 'image/*';
        
        input.onchange = (e) => handleImageUpload(e);
        input.click();
    });
    
    // Handle gallery option
    galleryOption.addEventListener('click', () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        
        input.onchange = (e) => handleImageUpload(e);
        input.click();
    });
    
    function handleImageUpload(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                state.formData.image = e.target.result;
                preview.src = e.target.result;
                imagePreview.style.display = 'block';
                submitBtn.disabled = false;
            }
            
            reader.readAsDataURL(file);
        }
    }
    
    // Handle submit
    submitBtn.addEventListener('click', () => {
        saveToLocalStorage();
        renderReviewScreen();
    });
    
    // Play audio on page load
    setTimeout(() => playAudio('get image.ogg'), 500);
}

// Render review screen
function renderReviewScreen() {
    const totalValue = (parseFloat(state.formData.quantity) * parseFloat(state.formData.price)).toFixed(2);
    
    mainContent.innerHTML = `
        <div class="card">
            <h2>Review Your Offer</h2>
            
            <div class="review-item">
                <span>Quantity:</span>
                <span>${state.formData.quantity} kg</span>
            </div>
            
            <div class="review-item">
                <span>Price per kg:</span>
                <span>₹${state.formData.price}</span>
            </div>
            
            <div class="review-item" style="background: #e8f5e9; font-weight: bold;">
                <span>Total Value:</span>
                <span>₹${totalValue}</span>
            </div>
            
            <div style="margin: 20px 0;">
                <h3>Product Image:</h3>
                <img src="${state.formData.image}" alt="Turmeric" style="max-width: 100%; border-radius: 10px; margin-top: 10px;">
            </div>
            
            <div style="display: flex; gap: 10px; margin-top: 20px;">
                <button class="btn btn-outline" id="edit-btn">Edit</button>
                <button class="btn" id="submit-offer">Submit Offer</button>
            </div>
        </div>
    `;
    
    document.getElementById('edit-btn').addEventListener('click', () => {
        renderWelcomeScreen();
    });
    
    document.getElementById('submit-offer').addEventListener('click', () => {
        alert('Your offer has been submitted successfully! A company representative will contact you soon.');
        // Reset form
        state.formData = { quantity: '', price: '', image: null };
        state.currentStep = 1;
        updateProgress();
        renderWelcomeScreen();
    });
}

// Update progress indicator
function updateProgress() {
    progressSteps.forEach(step => {
        const stepNum = parseInt(step.getAttribute('data-step'));
        if (stepNum < state.currentStep) {
            step.classList.add('completed');
            step.innerHTML = '✓';
        } else if (stepNum === state.currentStep) {
            step.classList.add('active');
            step.innerHTML = stepNum;
        } else {
            step.classList.remove('active', 'completed');
            step.innerHTML = stepNum;
        }
    });
}

// Play audio file
function playAudio(filename) {
    const audio = new Audio(filename);
    audio.play().catch(e => console.error('Error playing audio:', e));
}

// Save to localStorage
function saveToLocalStorage() {
    const offers = JSON.parse(localStorage.getItem('turmericOffers') || '[]');
    offers.push({
        ...state.formData,
        id: Date.now(),
        date: new Date().toISOString(),
        status: 'pending'
    });
    localStorage.setItem('turmericOffers', JSON.stringify(offers));
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
