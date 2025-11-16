// app.js - Frontend JavaScript

const API_URL = 'http://localhost:5003/api';
let currentUserType = null;
let isLoginMode = true;
let selectedChefForBooking = null;
let authToken = null;

// Page Management
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show the requested page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Debugging
    console.log('Switching to page:', pageId);
}

// User Type Selection
function selectUserType(type) {
    currentUserType = type;
    updateAuthPage();
    showPage('auth-page');
}

// Update Auth Page
function updateAuthPage() {
    const title = document.getElementById('auth-title');
    const subtitle = document.getElementById('auth-subtitle');
    const nameField = document.getElementById('name-field');
    const phoneField = document.getElementById('phone-field');
    const addressField = document.getElementById('address-field');
    const chefCodeField = document.getElementById('chef-code-field');

    if (isLoginMode) {
        title.textContent = 'Welcome Back';
        nameField.style.display = 'none';
        phoneField.style.display = 'none';
        addressField.style.display = 'none';
        chefCodeField.style.display = 'none';
    } else {
        title.textContent = 'Create Account';
        nameField.style.display = 'block';
        phoneField.style.display = 'block';
        // Show address field only for customer registration
        addressField.style.display = (currentUserType === 'customer') ? 'block' : 'none';
        // Show chef code field only for chef registration
        chefCodeField.style.display = (currentUserType === 'chef') ? 'block' : 'none';
    }

    subtitle.textContent = `${currentUserType === 'customer' ? 'Customer' : 'Chef'} ${isLoginMode ? 'Login' : 'Sign Up'}`;
}

// Toggle Auth Mode
function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    updateAuthPage();
    
    const toggleBtn = document.querySelector('.auth-toggle button');
    toggleBtn.textContent = isLoginMode ? "Don't have an account? Sign Up" : 'Already have an account? Login';
    
    const submitBtn = document.querySelector('#auth-form .btn-primary');
    submitBtn.textContent = isLoginMode ? 'Login' : 'Sign Up';
}

// Handle Authentication
async function handleAuth() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const chefCode = document.getElementById('chef-code').value;

    if (!email || !password) {
        alert('Please fill in all required fields');
        return;
    }

    if (!isLoginMode && !name) {
        alert('Please enter your name');
        return;
    }

    // For customer registration, require address
    if (!isLoginMode && currentUserType === 'customer' && !address) {
        alert('Please enter your address/area');
        return;
    }

    // For chef registration, require verification code
    if (!isLoginMode && currentUserType === 'chef' && !chefCode) {
        alert('Please enter chef verification code');
        return;
    }

    try {
        const endpoint = isLoginMode ? '/auth/login' : '/auth/register';
        const body = isLoginMode 
            ? { email, password, userType: currentUserType }
            : { name, email, phone, password, userType: currentUserType, address, chefCode };

        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || 'Authentication failed');
            return;
        }

        if (isLoginMode) {
            authToken = data.token;
            localStorage.setItem('authToken', data.token);
            localStorage.setItem('userType', data.user.userType);

            if (data.user.userType === 'customer') {
                loadChefs();
                showPage('browse-page');
            } else {
                loadChefDashboard();
                showPage('chef-dashboard');
            }
        } else {
            alert('Registration successful! Please login.');
            isLoginMode = true;
            updateAuthPage();
        }

        // Clear form
        document.getElementById('email').value = '';
        document.getElementById('password').value = '';
        document.getElementById('name').value = '';
        document.getElementById('phone').value = '';
        document.getElementById('address').value = '';
        document.getElementById('chef-code').value = '';

    } catch (error) {
        console.error('Auth error:', error);
        alert('An error occurred. Please try again.');
    }
}

// Load Chefs
async function loadChefs(searchQuery = '') {
    try {
        const url = searchQuery 
            ? `${API_URL}/chefs?search=${encodeURIComponent(searchQuery)}`
            : `${API_URL}/chefs`;

        const response = await fetch(url);
        const chefs = await response.json();

        const chefsGrid = document.getElementById('chefs-grid');
        
        if (chefs.length === 0) {
            chefsGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                    <p style="font-size: 1.1rem; color: #666;">No chefs found for "${searchQuery}"</p>
                    <p style="color: #999; margin-top: 0.5rem;">Try searching for "Biryani", "South Indian", or "Continental"</p>
                </div>
            `;
            return;
        }

        chefsGrid.innerHTML = chefs.map(chef => `
            <div class="chef-card">
                <div class="chef-header">
                    <div class="chef-image">👨‍🍳</div>
                    <h3 class="chef-name">${chef.name}</h3>
                    <p class="chef-specialty">${chef.specialty}</p>
                    <div class="chef-location">
                        📍 ${chef.location}
                    </div>
                </div>

                <div class="chef-rating">
                    <span>⭐</span>
                    <span style="font-weight: bold;">${chef.rating.toFixed(1)}</span>
                    <span style="color: #666;">• ${chef.experience}</span>
                </div>

                <div class="reviews-toggle">
                    <button onclick="toggleReviews('${chef._id}')">
                        View Reviews (${chef.reviews.length})
                    </button>
                </div>

                <div id="reviews-${chef._id}" class="reviews-container" style="display: none;">
                    ${chef.reviews.map(review => `
                        <div class="review-item">
                            <div class="review-header">
                                <span class="review-name">${review.name}</span>
                                <span class="review-stars">${'⭐'.repeat(review.rating)}</span>
                            </div>
                            <p class="review-comment">${review.comment}</p>
                            <span class="review-date">${new Date(review.date).toLocaleDateString()}</span>
                        </div>
                    `).join('')}
                </div>

                <p class="chef-description">${chef.description}</p>

                <div class="chef-price">${chef.price}</div>

                <button class="btn btn-primary btn-full" onclick='bookChef(${JSON.stringify(chef)})'>
                    Book Now
                </button>
            </div>
        `).join('');

    } catch (error) {
        console.error('Error loading chefs:', error);
        alert('Error loading chefs. Please try again.');
    }
}

// Toggle Reviews
function toggleReviews(chefId) {
    const reviewsDiv = document.getElementById(`reviews-${chefId}`);
    const button = event.target;
    
    if (reviewsDiv.style.display === 'none') {
        reviewsDiv.style.display = 'block';
        button.textContent = button.textContent.replace('View', 'Hide');
    } else {
        reviewsDiv.style.display = 'none';
        button.textContent = button.textContent.replace('Hide', 'View');
    }
}

// Search Chefs
function searchChefs() {
    const searchQuery = document.getElementById('search-input').value;
    loadChefs(searchQuery);
}

// Book Chef
function bookChef(chef) {
    selectedChefForBooking = chef;
    
    const chefInfo = document.getElementById('selected-chef-info');
    chefInfo.innerHTML = `
        <div class="chef-info-image">👨‍🍳</div>
        <div class="chef-info-details">
            <h3>${chef.name}</h3>
            <p style="color: #ea580c;">${chef.specialty}</p>
            <p style="color: #666;">${chef.price}</p>
        </div>
    `;

    showPage('booking-page');
}

// Confirm Booking
async function confirmBooking() {
    const date = document.getElementById('booking-date').value;
    const time = document.getElementById('booking-time').value;
    const cuisine = document.getElementById('booking-cuisine').value;
    const guests = document.getElementById('booking-guests').value;
    const customerLocation = document.getElementById('booking-location').value;

    if (!date || !time || !cuisine || !guests || !customerLocation) {
        alert('Please fill in all fields including your location');
        return;
    }

    // Validate that the date is not in the past
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time part for comparison
    
    if (selectedDate < today) {
        alert('Please select a date that is today or in the future');
        return;
    }

    try {
        const token = localStorage.getItem('authToken');
        
        const response = await fetch(`${API_URL}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                chefId: selectedChefForBooking._id,
                date,
                time,
                cuisine,
                guests: parseInt(guests),
                customerLocation // Include customer location in booking
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || 'Booking failed');
            return;
        }

        // Show confirmation
        const bookingDetails = document.getElementById('booking-details');
        bookingDetails.innerHTML = `
            <h3>Booking Details</h3>
            <p><span>Chef:</span><span>${selectedChefForBooking.name}</span></p>
            <p><span>Date:</span><span>${date}</span></p>
            <p><span>Time:</span><span>${time}</span></p>
            <p><span>Cuisine:</span><span>${cuisine}</span></p>
            <p><span>Guests:</span><span>${guests}</span></p>
            <p><span>Your Location:</span><span>${customerLocation}</span></p>
        `;

        // Clear form
        document.getElementById('booking-date').value = '';
        document.getElementById('booking-time').value = '';
        document.getElementById('booking-cuisine').value = '';
        document.getElementById('booking-guests').value = '';
        document.getElementById('booking-location').value = '';

        showPage('confirmation-page');

    } catch (error) {
        console.error('Booking error:', error);
        alert('Error creating booking. Please try again.');
    }
}

// Global variable to store all bookings
let allChefBookings = [];
let currentFilter = 'all';

// Load Chef Dashboard
async function loadChefDashboard() {
    try {
        const token = localStorage.getItem('authToken');

        // Load stats
        const statsResponse = await fetch(`${API_URL}/chef/stats`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        const stats = await statsResponse.json();

        document.getElementById('total-bookings').textContent = stats.totalBookings;
        document.getElementById('month-bookings').textContent = stats.thisMonthBookings;
        document.getElementById('chef-rating').textContent = stats.rating.toFixed(1);

        // Load bookings
        const bookingsResponse = await fetch(`${API_URL}/bookings/chef`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        allChefBookings = await bookingsResponse.json();
        
        // Display bookings with current filter
        displayBookings();
        
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

// Display bookings based on current filter
function displayBookings() {
    const bookingsList = document.getElementById('chef-bookings');
    
    if (allChefBookings.length === 0) {
        bookingsList.innerHTML = '<p style="text-align: center; color: #666;">No bookings yet</p>';
        return;
    }
    
    let filteredBookings = allChefBookings;
    
    if (currentFilter !== 'all') {
        filteredBookings = allChefBookings.filter(booking => booking.status === currentFilter);
    }
    
    if (filteredBookings.length === 0) {
        bookingsList.innerHTML = `<p style="text-align: center; color: #666;">No ${currentFilter} bookings found</p>`;
        return;
    }
    
    bookingsList.innerHTML = filteredBookings.map(booking => {
        // Format date
        const bookingDate = new Date(booking.date);
        const formattedDate = bookingDate.toLocaleDateString();
        
        // Status badge
        const statusClass = booking.status;
        const statusText = booking.status.charAt(0).toUpperCase() + booking.status.slice(1);
        
        // For pending bookings, show action buttons
        if (booking.status === 'pending') {
            return `
                <div class="booking-item">
                    <div class="booking-info">
                        <h3>${booking.customerId.name}</h3>
                        <p>${booking.cuisine} • ${booking.guests} guests</p>
                        <p class="booking-time">${formattedDate} at ${booking.time}</p>
                        <p class="booking-location">📍 ${booking.customerLocation}</p>
                        <div class="booking-status ${statusClass}">${statusText}</div>
                    </div>
                    <div class="booking-actions">
                        <button class="btn-accept" onclick="acceptBooking('${booking._id}')">
                            Accept
                        </button>
                        <button class="btn-reject" onclick="rejectBooking('${booking._id}')">
                            Reject
                        </button>
                    </div>
                </div>
            `;
        } else {
            // For accepted/rejected/completed bookings, just show status
            return `
                <div class="booking-item">
                    <div class="booking-info">
                        <h3>${booking.customerId.name}</h3>
                        <p>${booking.cuisine} • ${booking.guests} guests</p>
                        <p class="booking-time">${formattedDate} at ${booking.time}</p>
                        <p class="booking-location">📍 ${booking.customerLocation}</p>
                        <div class="booking-status ${statusClass}">${statusText}</div>
                    </div>
                    <div class="booking-actions">
                        <!-- No actions for ${booking.status} bookings -->
                    </div>
                </div>
            `;
        }
    }).join('');
}

// Filter bookings
function filterBookings(filter) {
    currentFilter = filter;
    
    // Update active button
    document.querySelectorAll('.btn-filter').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Display filtered bookings
    displayBookings();
}

// Accept Booking
async function acceptBooking(bookingId) {
    try {
        const token = localStorage.getItem('authToken');

        const response = await fetch(`${API_URL}/bookings/${bookingId}/status`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status: 'accepted' })
        });

        if (response.ok) {
            alert('Booking accepted!');
            loadChefDashboard();
        }

    } catch (error) {
        console.error('Error accepting booking:', error);
        alert('Error accepting booking. Please try again.');
    }
}

// Reject Booking
async function rejectBooking(bookingId) {
    try {
        const token = localStorage.getItem('authToken');

        const response = await fetch(`${API_URL}/bookings/${bookingId}/status`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status: 'rejected' })
        });

        if (response.ok) {
            alert('Booking rejected!');
            loadChefDashboard();
        }

    } catch (error) {
        console.error('Error rejecting booking:', error);
        alert('Error rejecting booking. Please try again.');
    }
}

// Load Customer Bookings
async function loadCustomerBookings() {
    try {
        const token = localStorage.getItem('authToken');
        
        const response = await fetch(`${API_URL}/bookings/customer`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        const bookings = await response.json();
        
        const bookingsList = document.getElementById('customer-bookings-list');
        bookingsList.innerHTML = bookings.map(booking => `
            <div class="customer-booking-item">
                <div class="customer-booking-header">
                    <div class="customer-booking-chef">
                        <div class="customer-booking-chef-image">👨‍🍳</div>
                        <div class="customer-booking-chef-info">
                            <h3>${booking.chefId.name}</h3>
                            <p>${booking.chefId.specialty}</p>
                        </div>
                    </div>
                    <div class="customer-booking-status ${booking.status}">
                        ${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </div>
                </div>
                
                <div class="customer-booking-details">
                    <div class="customer-booking-detail">
                        <span class="customer-booking-detail-label">Date</span>
                        <span class="customer-booking-detail-value">${new Date(booking.date).toLocaleDateString()}</span>
                    </div>
                    <div class="customer-booking-detail">
                        <span class="customer-booking-detail-label">Time</span>
                        <span class="customer-booking-detail-value">${booking.time}</span>
                    </div>
                    <div class="customer-booking-detail">
                        <span class="customer-booking-detail-label">Cuisine</span>
                        <span class="customer-booking-detail-value">${booking.cuisine}</span>
                    </div>
                    <div class="customer-booking-detail">
                        <span class="customer-booking-detail-label">Guests</span>
                        <span class="customer-booking-detail-value">${booking.guests}</span>
                    </div>
                </div>
                
                <div class="customer-booking-location">
                    📍 ${booking.customerLocation}
                </div>
                
                ${booking.status === 'accepted' ? `
                    <div class="customer-booking-actions">
                        <button class="btn-primary" onclick="toggleReviewForm('${booking._id}')">Leave a Review</button>
                    </div>
                    <div id="review-form-${booking._id}" class="review-form" style="display: none;">
                        <h3>Rate Your Experience</h3>
                        <div>
                            <label for="rating-${booking._id}">Rating:</label>
                            <select id="rating-${booking._id}">
                                <option value="">Select a rating</option>
                                <option value="5">5 - Excellent</option>
                                <option value="4">4 - Good</option>
                                <option value="3">3 - Average</option>
                                <option value="2">2 - Poor</option>
                                <option value="1">1 - Very Poor</option>
                            </select>
                        </div>
                        <div>
                            <label for="comment-${booking._id}">Comment:</label>
                            <textarea id="comment-${booking._id}" placeholder="Share your experience..."></textarea>
                        </div>
                        <div class="review-form-actions">
                            <button class="btn btn-primary" onclick="submitReview('${booking.chefId._id}', '${booking._id}')">Submit Review</button>
                            <button class="btn btn-cancel" onclick="toggleReviewForm('${booking._id}')">Cancel</button>
                        </div>
                    </div>
                ` : ''}

                ${booking.status === 'pending' ? `
                    <div class="customer-booking-actions">
                        <button class="btn-cancel" onclick="cancelBooking('${booking._id}')">Cancel Booking</button>
                    </div>
                ` : ''}
            </div>
        `).join('');
        
        showPage('customer-bookings-page');
        
    } catch (error) {
        console.error('Error loading customer bookings:', error);
        alert('Error loading bookings. Please try again.');
    }
}

// Cancel Booking
async function cancelBooking(bookingId) {
    try {
        const token = localStorage.getItem('authToken');
        
        const response = await fetch(`${API_URL}/bookings/${bookingId}/status`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status: 'rejected' })
        });
        
        if (response.ok) {
            alert('Booking cancelled successfully!');
            loadCustomerBookings();
        } else {
            alert('Error cancelling booking. Please try again.');
        }
        
    } catch (error) {
        console.error('Error cancelling booking:', error);
        alert('Error cancelling booking. Please try again.');
    }
}

// Submit Review for a Chef
async function submitReview(chefId, bookingId) {
    try {
        const rating = document.getElementById(`rating-${bookingId}`).value;
        const comment = document.getElementById(`comment-${bookingId}`).value;
        
        if (!rating) {
            alert('Please provide a rating');
            return;
        }
        
        const token = localStorage.getItem('authToken');
        
        const response = await fetch(`${API_URL}/chefs/${chefId}/reviews`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ rating: parseInt(rating), comment })
        });
        
        if (response.ok) {
            alert('Thank you for your review!');
            // Hide the review form after submission
            document.getElementById(`review-form-${bookingId}`).style.display = 'none';
            // Update the booking status to "completed"
            updateBookingStatus(bookingId, 'completed');
        } else {
            const error = await response.json();
            alert(`Error submitting review: ${error.message}`);
        }
    } catch (error) {
        console.error('Error submitting review:', error);
        alert('Error submitting review. Please try again.');
    }
}

// Update Booking Status
async function updateBookingStatus(bookingId, status) {
    try {
        const token = localStorage.getItem('authToken');
        
        const response = await fetch(`${API_URL}/bookings/${bookingId}/status`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status })
        });
        
        if (!response.ok) {
            console.error('Error updating booking status');
        }
    } catch (error) {
        console.error('Error updating booking status:', error);
    }
}

// Toggle Review Form Visibility
function toggleReviewForm(bookingId) {
    const form = document.getElementById(`review-form-${bookingId}`);
    if (form.style.display === 'none') {
        form.style.display = 'block';
    } else {
        form.style.display = 'none';
    }
}

// Logout
function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userType');
    authToken = null;
    showPage('landing-page');
}

// Check if user is already logged in
window.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('authToken');
    const userType = localStorage.getItem('userType');

    if (token && userType) {
        authToken = token;
        if (userType === 'customer') {
            loadChefs();
            showPage('browse-page');
        } else {
            loadChefDashboard();
            showPage('chef-dashboard');
        }
    }
});