const customers = [
  {
    name: "Alice",
    orders: [
      { id: 1, product: "Laptop", price: 1000 },
      { id: 2, product: "Mouse", price: 50 }
    ]
  },
  {
    name: "Bob",
    orders: [
      { id: 3, product: "Keyboard", price: 80 }
    ]
  }
];


function totalSpendingByCustomer(customers) {
    const result = {};
    for (let i = 0; i < customers.length; i++) {
        let sum = 0;
        const customer = customers[i];
        for (let j = 0; j < customer.orders.length; j++) {
            const order = customer.orders[j];
            sum = sum + order.price;
        }
        result[customer.name] = sum
    }
    return result;
}

function totalSpendingByCustomerReduce(customers){
    return customers.reduce((acc, customer) => {
        const totalSpent = customer.orders.reduce((acc, total) => acc + total.price, 0);
        acc[customer.name] = totalSpent;

        return acc;
    }, {})
}

var result = totalSpendingByCustomerReduce(customers);
console.log(result);