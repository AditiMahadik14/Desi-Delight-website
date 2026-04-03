document.addEventListener('DOMContentLoaded', () => {
    // Booking Form Alert
    const bookingForm = document.querySelector('.booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Table Booked Successfully! We look forward to serving you.');
            bookingForm.reset();
        });
    }

    // Feedback Alert
    const feedbackForm = document.querySelector('.feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your feedback!');
            feedbackForm.reset();
        });
    }
});