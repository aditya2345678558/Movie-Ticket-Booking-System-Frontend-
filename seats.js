const seats = document.querySelectorAll('.seat');
const totalDisplay = document.getElementById('total');
const confirmBtn = document.getElementById('confirmBtn');

let totalPrice = 0;

seats.forEach(seat => {
  seat.addEventListener('click', () => {
    const price = parseInt(seat.getAttribute('data-price'));

    if (seat.classList.contains('selected')) {
      seat.classList.remove('selected');
      totalPrice -= price;
    } else {
      seat.classList.add('selected');
      totalPrice += price;
    }

    totalDisplay.textContent = totalPrice;
  });
});

// When user clicks Confirm button
confirmBtn.addEventListener('click', () => {
  if (totalPrice === 0) {
    alert("Please select at least one seat!");
  } else {
    // Save selected seats and price in localStorage (temporary storage)
    const selectedSeats = Array.from(document.querySelectorAll('.seat.selected'))
                              .map(seat => seat.textContent);

    localStorage.setItem('selectedSeats', JSON.stringify(selectedSeats));
    localStorage.setItem('totalPrice', totalPrice);

    // Go to movie selection page
    window.location.href = 'movie.html';
  }
});
