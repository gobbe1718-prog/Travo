const form = document.getElementById("bookingForm"),
msg = document.getElementById("formMessage");

form.onsubmit = e => {
  e.preventDefault();

  let name = document.getElementById("username").value.trim(),
      destination = document.getElementById("destination").value.trim(),
      checkin = document.getElementById("checkin").value,
      checkout = document.getElementById("checkout").value,
      travelers = document.getElementById("travelers").value;

  if (!name || !destination || !checkin || !checkout || !travelers)
    return msg.textContent = "Please fill all details.";

  if (checkout <= checkin)
    return msg.textContent = "Check-out must be after check-in.";

  msg.textContent = "Booking successful! PDF downloading...";


  let bookingId = "TRV" + Math.floor(Math.random() * 900000 + 100000),
      { jsPDF } = window.jspdf,
      doc = new jsPDF();

  doc.text("Travo Travel Ticket", 20, 20);
  doc.rect(15, 30, 180, 90);
  doc.text(`Booking ID: ${bookingId}`, 20, 45);
  doc.text(`Name: ${name}`, 20, 55);
  doc.text(`Destination: ${destination}`, 20, 65);
  doc.text(`Check-in: ${checkin}`, 20, 75);
  doc.text(`Check-out: ${checkout}`, 20, 85);
  doc.text(`Travelers: ${travelers}`, 20, 95);
  doc.text("Happy Journey!!!", 20, 105);
  doc.save(`${destination}-ticket.pdf`);

  form.reset();
};
