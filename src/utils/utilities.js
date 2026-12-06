export const todayDate = new Date();
export const yesterdayDate = new Date();
yesterdayDate.setDate(yesterdayDate.getDate() - 1);
function formatDateToString(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}
export const todayDateString = formatDateToString(todayDate);
export const yesterdayDateString = formatDateToString(yesterdayDate);

export function getDeliveriesByDate(deliveries, dateString = todayDateString) {
  return deliveries.filter((delivery) => delivery.date === dateString);
}

// export function getCustomerdeliveries(userId) {
//   return deliveries.filter((e) => (e.userId = userId));
// }
export function getTotalSeasonNetWeight(deliveries) {
  return deliveries.reduce((acc, delivery) => acc + (delivery.netWeight ?? 0), 0);
}

// gets date strings and returns sum of weights in that date
export function getTotalNetWeightByDate(deliveries, dateString) {
  return getDeliveriesByDate(deliveries, dateString).reduce((total, delivery) => total + (delivery.netWeight ?? 0), 0);
}
export function getCustomerNetWeightTotals(deliveries) {
  return Object.values(
    deliveries.reduce((acc, delivery) => {
      const { userId, customerName, netWeight } = delivery;

      if (!acc[userId]) {
        acc[userId] = {
          userId,
          customerName,
          totalSeasonNetWeight: 0,
        };
      }

      acc[userId].totalSeasonNetWeight += netWeight ?? 0;

      return acc;
    }, {}),
  );
}

export function getTodayWeightChangePercent(deliveries) {
  const todayWeights = getTotalNetWeightByDate(deliveries, todayDateString);
  const yesterdayWeights = getTotalNetWeightByDate(deliveries, yesterdayDateString);
  return yesterdayWeights === 0
    ? null
    : Number((((todayWeights - yesterdayWeights) / yesterdayWeights) * 100).toFixed(2));
}

export function findCustomer(customers, id) {
  console.log(customers, id);
  console.log(customers.find((customer) => customer.id === id));
  return customers.find((customer) => customer.id === id);
}

export function findDelivery(deliveries, id) {
  console.log('a', deliveries, id);
  console.log(
    'xd',
    deliveries.find((delivery) => delivery.id === +id),
  );
  return deliveries.find((delivery) => delivery.id === +id);
}
