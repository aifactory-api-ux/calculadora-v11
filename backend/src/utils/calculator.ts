function add(a: number, b: number): number {
  const result = a + b;
  const decimalPlaces = Math.max(
    (String(a).includes('.') ? String(a).split('.')[1].length : 0),
    (String(b).includes('.') ? String(b).split('.')[1].length : 0)
  );
  if (decimalPlaces > 0) {
    return Number(result.toFixed(decimalPlaces));
  }
  return result;
}

function subtract(a: number, b: number): number {
  const result = a - b;
  const decimalPlaces = Math.max(
    (String(a).includes('.') ? String(a).split('.')[1].length : 0),
    (String(b).includes('.') ? String(b).split('.')[1].length : 0)
  );
  if (decimalPlaces > 0) {
    return Number(result.toFixed(decimalPlaces));
  }
  return result;
}

export { add, subtract };