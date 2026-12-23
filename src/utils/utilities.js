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

// export function getCustomerdeliveries(customerId) {
//   return deliveries.filter((e) => (e.customerId = customerId));
// }
export function getTotalSeasonNetWeight(deliveries) {
  return deliveries.reduce((acc, delivery) => acc + (delivery.netWeight ?? 0), 0);
}

// gets date strings and returns sum of weights in that date
export function getTotalNetWeightByDate(deliveries, dateString) {
  return getDeliveriesByDate(deliveries, dateString).reduce((total, delivery) => total + (delivery.netWeight ?? 0), 0);
}
export function getCustomerNetWeightTotals(customers, deliveries) {
  return Object.values(
    deliveries.reduce((acc, delivery) => {
      const { customerId, netWeight } = delivery;
      const customerName = getCustomerName(customers, customerId);

      if (!acc[customerId]) {
        acc[customerId] = {
          customerId,
          customerName,
          totalSeasonNetWeight: 0,
        };
      }

      acc[customerId].totalSeasonNetWeight += netWeight ?? 0;

      return acc;
    }, {}),
  );
}

export function getDeliveriesByCustomer(deliveries, customerId) {
  return deliveries
    .filter((delivery) => delivery.customerId === customerId)
    .reduce((acc, cur) => acc + cur.netWeight, 0);
}
export const paymentMethods = [
  { id: 1, name: 'card', persianName: 'کارتخوان' },
  { id: 2, name: 'transfer', persianName: 'واریزی' },
  { id: 3, name: 'cash', persianName: 'نقدی' },
];

export function getPersianPaymentName(name) {
  return paymentMethods.find((method) => method.name === name)?.persianName ?? '-';
}

export function getTodayWeightChangePercent(deliveries) {
  const todayWeights = getTotalNetWeightByDate(deliveries, todayDateString);
  const yesterdayWeights = getTotalNetWeightByDate(deliveries, yesterdayDateString);
  return yesterdayWeights === 0
    ? null
    : Number((((todayWeights - yesterdayWeights) / yesterdayWeights) * 100).toFixed(2));
}

export function findCustomer(customers, id) {
  return customers.find((customer) => customer.id === id);
}

export function getCustomerName(customers, id) {
  const customer = findCustomer(customers, id);
  if (!customer) return '-';
  return customer?.name;
}

export function findDelivery(deliveries, id) {
  return deliveries.find((delivery) => delivery.id === +id);
}

export function getPersianDateString(date) {
  return new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium' }).format(date);
}

export function getPersianNumber(num) {
  return new Intl.NumberFormat('fa-IR').format(num);
}
/*

*/
// eslint-disable-next-line no-unused-vars
export function getDailyDeliveryWeightData(deliveries = []) {
  //! this method is not complete
  return [
    {
      dateLabel: 'آبان ۴',
      netWeight: 27562,
    },
    {
      dateLabel: 'آبان ۵',
      netWeight: 24362,
    },
    {
      dateLabel: 'آبان ۶',
      netWeight: 12750,
    },
    {
      dateLabel: 'آبان ۷',
      netWeight: 34152,
    },
    {
      dateLabel: 'آبان ۸',
      netWeight: 30856,
    },
    {
      dateLabel: 'آبان ۹',
      netWeight: 24850,
    },
    {
      dateLabel: 'آبان ۱۰',
      netWeight: 12750,
    },
    {
      dateLabel: 'آبان ۱۱',
      netWeight: 34152,
    },
    {
      dateLabel: 'آبان ۱۲',
      netWeight: 30856,
    },
    {
      dateLabel: 'آبان ۱۳',
      netWeight: 24850,
    },
  ];
}
