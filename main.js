const form = document.getElementById('booking-form');
const bookingList = document.getElementById('booking-list');
const confirmation = document.getElementById('confirmation');
const downloadBtn = document.getElementById('download-receipt');
const shareBtn = document.getElementById('share-ticket');
const bookings = [];
let lastReceipt = '';

form.onsubmit = function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const contact = document.getElementById('contact').value.trim();
    const event = document.getElementById('event').value;
    const tickets = document.getElementById('tickets').value;
    if (name && contact && event && tickets > 0) {
        const booking = { name, contact, event, tickets };
        bookings.push(booking);
        const receipt = 
`Event Booking Receipt

Name: ${name}
Contact: ${contact}
Event: ${event}
Tickets: ${tickets}
Date: ${new Date().toLocaleString()}

Thank you for booking!`;
        lastReceipt = receipt;
        confirmation.textContent = `Thank you, ${name}! Your booking for ${tickets} ticket(s) to "${event}" is confirmed.`;
        downloadBtn.style.display = 'inline-block';
        shareBtn.style.display = 'inline-block';
        updateBookingList();
        form.reset();
    }
};

downloadBtn.onclick = function() {
    const blob = new Blob([lastReceipt], {type: 'text/plain'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'event_receipt.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

shareBtn.onclick = function() {
    const encoded = encodeURIComponent(lastReceipt);
    const contact = bookings.length ? bookings[bookings.length - 1].contact : '';
    // WhatsApp sharing link (user must have WhatsApp installed)
    window.open(`https://wa.me/${contact}?text=${encoded}`, '_blank');
};

function updateBookingList() {
    bookingList.innerHTML = '';
    bookings.forEach(b => {
        const li = document.createElement('li');
        li.textContent = `${b.name} booked ${b.tickets} ticket(s) for "${b.event}"`;
        bookingList.appendChild(li);
    });
}
