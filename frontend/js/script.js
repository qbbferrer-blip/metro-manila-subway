document.addEventListener('DOMContentLoaded', function() {
    // Booking form submission
    const bookingForm = document.getElementById('bookingForm');
    const bookingMessage = document.getElementById('bookingMessage');

    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const bookingData = {
            fromStation: document.getElementById('fromStation').value,
            toStation: document.getElementById('toStation').value,
            date: document.getElementById('bookingDate').value,
            passengers: document.getElementById('passengers').value
        };

        fetch('http://localhost:3000/api/bookings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bookingData)
        })
        .then(response => response.json())
        .then(data => {
            bookingMessage.innerHTML = `<div class="alert alert-success alert-dismissible fade show" role="alert">
                <i class="fas fa-check-circle me-2"></i><strong>Booking Successful!</strong> Your booking ID is ${data.id}. A confirmation email has been sent.
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>`;
            bookingForm.reset();
        })
        .catch(error => {
            bookingMessage.innerHTML = `<div class="alert alert-danger alert-dismissible fade show" role="alert">
                <i class="fas fa-exclamation-triangle me-2"></i><strong>Error!</strong> Unable to create booking. Please try again.
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>`;
            console.error('Error:', error);
        });
    });

    // Ticketing form submission
    const ticketingForm = document.getElementById('ticketingForm');
    const ticketingMessage = document.getElementById('ticketingMessage');

    ticketingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const ticketData = {
            type: document.getElementById('ticketType').value,
            quantity: document.getElementById('ticketQuantity').value,
            customerName: document.getElementById('customerName').value,
            customerEmail: document.getElementById('customerEmail').value
        };

        fetch('http://localhost:3000/api/tickets', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(ticketData)
        })
        .then(response => response.json())
        .then(data => {
            ticketingMessage.innerHTML = `<div class="alert alert-success alert-dismissible fade show" role="alert">
                <i class="fas fa-check-circle me-2"></i><strong>Ticket Purchased!</strong> Your ticket ID is ${data.id}. Check your email for details.
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>`;
            ticketingForm.reset();
        })
        .catch(error => {
            ticketingMessage.innerHTML = `<div class="alert alert-danger alert-dismissible fade show" role="alert">
                <i class="fas fa-exclamation-triangle me-2"></i><strong>Error!</strong> Unable to purchase ticket. Please try again.
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>`;
            console.error('Error:', error);
        });
    });

    // Add smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add fade-in animation to sections on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});
