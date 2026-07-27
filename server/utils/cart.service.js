export const calculateSubtotal = (items) => {
  return items.reduce((subtotal, item) => {
    return subtotal + item.quantity * item.priceAtAddition;
  }, 0);
};