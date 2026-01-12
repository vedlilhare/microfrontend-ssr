export interface Product {
    id: number;
    name: string;
    price: number;
  }
  
  export function getProducts(): Product[] {
    return [
      { id: 1, name: "Laptop", price: 1200 },
      { id: 2, name: "Phone", price: 800 },
      { id: 3, name: "Headphones", price: 300 }
    ];
  }
  