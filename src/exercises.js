// ====== Higher-order functions ======
export function hasOutOfStock(items) {
  // TODO: använd some()
  return items.some((item) => !item.inStock);
}
export function allAffordable(items, max) {
  // TODO: använd every()
  return items.every((item) => item.price <= max);
}
export function findByTag(items, tag) {
  // TODO: använd find()
  return items.find((item) => item.tags.includes(tag));
}
export function totalPrice(items) {
  // TODO: använd reduce()
  return items.reduce((sum, item) => sum + item.price, 0);
}
export function sortByName(items, direction = "asc") {
  // TODO: använd sort() på en kopia
  const sorted = [...items].sort((a, b) => a.name.localeCompare(b.name));
  return direction === "desc" ? sorted.reverse() : sorted;
}

// ====== Regex ======
export function extractHashtags(text) {
  // TODO: använd regex för att hitta hashtags
  const regex = /#(\w+)/g;
  const matches = [...text.matchAll(regex)];
  return matches.map((match) => match[0]);
}
export function isValidSwedishZip(code) {
  // TODO: validera "12345" eller "123 45"
  const regex = /^\d{3}\s?\d{2}$/;
  return regex.test(code);
}
export function maskEmails(text) {
  // TODO: maskera e-postadresser
  const regex = /([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  return text.replace(regex, "***@$2");
}

// ====== Rekursion ======
export function deepCountTags(items) {
  // TODO: räkna alla taggar rekursivt
  if (!Array.isArray(items)) return 0;
  return items.reduce((sum, item) => {
    const tagCount = Array.isArray(item.tags) ? item.tags.length : 0;
    const childCount = item.children ? deepCountTags(item.children) : 0;
    return sum + tagCount + childCount;
  }, 0);
}
export function factorial(n) {
  // TODO: basfall + rekursion
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
export function findByIdRecursive(items, id) {
  // TODO: sök efter id rekursivt
  if (!Array.isArray(items)) return null;
  for (const item of items) {
    if (item.id === id) return item;
    if (Array.isArray(item.children)) {
      const found = findByIdRecursive(item.children, id);
      if (found) return found;
    }
  }
  return null;
}
export function flattenDeep(arr) {
  if (!Array.isArray(arr)) return [arr];
  return arr.reduce((flat, item) => flat.concat(flattenDeep(item)), []);
}

// ====== Functional programming ======
export function setInStock(items, id, value) {
  // TODO: pure function, returnera ny array
  return items.map((item) => {
    if (item.id === id) {
      return { ...item, inStock: value };
    }
    return item;
  });
}
export function curry(fn) {
  // TODO: implementera curry
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    } else {
      return (...nextArgs) => curried(...args, ...nextArgs);
    }
  };
}
export function compose(...fns) {
  return (x) => fns.reduceRight((v, fn) => fn(v), x);
}

export const priceAtMost = (max) => (item) => item.price <= max;
