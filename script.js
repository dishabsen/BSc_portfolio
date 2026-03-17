const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // 🚨 stops page reload

  const name = document.querySelector('input[name="name"]').value;

  const formData = {
    name: name,
    email: document.querySelector('input[name="email"]').value,
    message: document.querySelector('textarea[name="message"]').value
  };

  try {
    // Send to Formspree
    await fetch("https://formspree.io/f/mreadvvo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    // Send to backend
    await fetch("http://localhost:5000/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    // ✅ SUCCESS MESSAGE
    alert(`Thank you for submitting the form, ${name}. You will be contacted soon.`);

    form.reset();

  } catch (err) {
    alert("Error sending message");
    console.error(err);
  }
});