console.log("Try clicking the Run button.");
type Product = {
  sku: string;
  name: string;
  price: number;
  specialPrice?: number; // optional field
};
const cart: Product[] = [
  { sku: "VTX-01", name: "Vertuo Next", price: 2500000, specialPrice: 1999000 },
  { sku: "CAP-10", name: "Ispirazione Roma", price: 85000 },
  { sku: "ACC-05", name: "Aeroccino", price: 1200000, specialPrice: 0 },
];
let totalPrice = 0;
cart.map((product) => {
  const price = product.specialPrice ?? product.price; // if specialPrice is undefined, use price
    totalPrice = totalPrice + price;
})
console.log(`Total price: ${totalPrice}`);

console.log("Now try using Reducer Funtion");

const totalprice :number=cart.reduce((total :number, product :Product) => {
    const price :number = product.specialPrice ?? product.price;
    return total + price;
}, 0);
console.log(`Total price: ${totalprice}`);
//cleaner way using function

function getPrice(product: Product): number {
    return product.specialPrice ?? product.price;
}
// const totalPriceUsingFunction :number= cart.reduce((total , product) =>{
//     return total + getPrice(product);
// },0)

function cartTotal(cart :Product[]): number{
const totalPricing = cart.reduce((total , product) =>{
    return total + getPrice(product);
},0)
return totalPricing;
} 
console.log (cartTotal(cart));