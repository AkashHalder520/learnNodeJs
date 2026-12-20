console.log("Try clicking the Run button.");
type Product = {
  sku: string;
  name: string;
  price: number;
  specialPrice?: number; // optional field
};
const cart: Product[] = [ //Array<Product>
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

//generics

const employees = [
  {
    id: 1,
    name: "Akash",
    age: 26,
    isDeveloper: true
  },
  {
    id: 2,
    name: "Rahul",
    age: 25,
    isDeveloper: false
  },
  {
    id: 3,
    name: "Sourav",
    age: 28,
    isDeveloper: true
  }
];


function getfirstEmployee<T>(employees: T[]): T {
  return employees[0];
}

const firstEmployee = getfirstEmployee(employees);
console.log(firstEmployee);

const demoArray = [1, 2, 3, 4, "string", true, false, { name: "Akash" }];

function getLength<T>(array: T[]): number {
  return array.length;
}

const lengthOfDemoArray = getLength(demoArray);
console.log(lengthOfDemoArray);