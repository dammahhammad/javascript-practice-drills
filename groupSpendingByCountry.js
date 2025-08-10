const customers = [
  {
    name: "Alice",
    country: "USA",
    orders: [
      { product: "Laptop", price: 1000 },
      { product: "Mouse", price: 50 }
    ]
  },
  {
    name: "Bob",
    country: "Canada",
    orders: [
      { product: "Keyboard", price: 80 }
    ]
  },
  {
    name: "Charlie",
    country: "USA",
    orders: [
      { product: "Monitor", price: 300 }
    ]
  }
];

// ---------------------------------------EXPECTED OUTPUT-----------------------------------------//

// {
//   USA: 1350,
//   Canada: 80
// }

// ---------------------------------------*************-----------------------------------------//

function groupSpendingByCustomer(customers) {
    const result = {};
    for (let i = 0; i < customers.length; i++) {
        let sum = 0;
        const customer = customers[i];
        for (let j = 0; j < customer.orders.length; j++) {
            const order = customer.orders[j];
            sum = sum + order.price;
        }
        if (customer.country in result) {
            result[customer.country] = sum + result[customer.country];
        } else {
            result[customer.country] = sum;
        }
    }
    return result;
}



// ----------------------------------------REDUCE METHOD----------------------------------------//

function totalSpendingByCustomerReduce(customers){
    return customers.reduce((acc, customer) => {
        const totalSpent = customer.orders.reduce((sum, order) => sum + order.price, 0);
        
        acc[customer.country] = (acc[customer.country] || 0) + totalSpent;
        
        return acc;
    }, {});
}

var result = totalSpendingByCustomerReduce(customers);
console.log(result);