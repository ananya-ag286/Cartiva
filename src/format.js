const demoInrPerUsd = 85
const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
})
export const money = (usd) =>
  inr.format((Math.round(usd * 100) * demoInrPerUsd) / 100)
export const categoryName = (name) =>
  name === 'jewelery'
    ? 'Jewelry'
    : name.replace(/(^| )\w/g, (letter) => letter.toUpperCase())
