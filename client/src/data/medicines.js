async function fetchMedicines() {
  const data = await fetch("http://localhost:3000/api/get-medicines")
  console.log(data)
  return data.json()
}

const medicines = await fetchMedicines()
const capsules = medicines.filter(med => med.type === "Capsule")
const tablets = medicines.filter(med => med.type === "Tablet")
const syrups = medicines.filter(med => med.type === "Syrup")

export { capsules, tablets, syrups, medicines }