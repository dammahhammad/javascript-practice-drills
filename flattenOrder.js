const customers = [
  {
    name: "Alice",
    orders: [
      { id: 1, product: "Laptop" },
      { id: 2, product: "Mouse" }
    ]
  },
  {
    name: "Bob",
    orders: [
      { id: 3, product: "Keyboard" }
    ]
  }
];


function flattenOrders(customers) {
    const result = [];
    for (let i = 0; i < customers.length; i++) {
        const customer = customers[i];
        for (let j = 0; j < customer.orders.length; j++) {
            const order = customer.orders[j];
            result.push({...order, customerName: customer.name})
        }
        
    }

    return result;
}

var result = flattenOrders(customers);
console.log(result);