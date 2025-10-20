document.getElementById('predictForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const furnishing = document.getElementById('furnishing').value;

  // Convert furnishing into one-hot encoding (3 categories)
  let furnishing_semi = 0, furnishing_unfurnished = 0;
  if (furnishing === "semi-furnished") furnishing_semi = 1;
  else if (furnishing === "unfurnished") furnishing_unfurnished = 1;

  const data = {
    area: parseFloat(document.getElementById('area').value),
    bedrooms: parseFloat(document.getElementById('bedrooms').value),
    bathrooms: parseFloat(document.getElementById('bathrooms').value),
    stories: parseFloat(document.getElementById('stories').value),
    mainroad: parseFloat(document.getElementById('mainroad').value),
    guestroom: parseFloat(document.getElementById('guestroom').value),
    basement: parseFloat(document.getElementById('basement').value),
    hotwaterheating: parseFloat(document.getElementById('hotwaterheating').value),
    airconditioning: parseFloat(document.getElementById('airconditioning').value),
    parking: parseFloat(document.getElementById('parking').value),
    prefarea: parseFloat(document.getElementById('prefarea').value),
    furnishing_semi: furnishing_semi,
    furnishing_unfurnished: furnishing_unfurnished
  };

  try {
    const res = await fetch('http://127.0.0.1:5000/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const result = await res.json();
    const resultCard = document.getElementById('result-card');
    document.getElementById('result').textContent =
      `₹ ${result.predicted_price} Lakhs`;
    resultCard.classList.remove('hidden');
  } catch (error) {
    alert("Something went wrong! Check if the Flask server is running.");
  }
});
