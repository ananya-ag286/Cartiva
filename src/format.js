const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})
export const money = (value) => usd.format(value)
export const categoryName = (name) =>
  name === 'jewelery'
    ? 'Jewelry'
    : name.replace(/(^| )\w/g, (letter) => letter.toUpperCase())
