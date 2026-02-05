window.addEventListener('DOMContentLoaded', () => {
    const dateDisplay = document.getElementById('date-display');
    const now = new Date();

    // Format date based on user's locale
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    const formattedDate = now.toLocaleDateString(undefined, options);

    // Capitalize first letter
    const capitalizedDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

    dateDisplay.textContent = capitalizedDate;
});
