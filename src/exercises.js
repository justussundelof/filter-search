// ====== Higher-order functions ======
export function hasOutOfStock(items) {
  // return Boolean – true om någon produkt är slut i lager
  // använd some()
  return items.some((item) => !item.inStock);
}

export function allAffordable(items, max) {
  // return Boolean – true om alla produkter har pris <= max
  // använd every()
  return items.every((item) => item.price <= max);
}

export function findByTag(items, tag) {
  // return Object | undefined – den första produkt som innehåller taggen, annars undefined
  // använd find()
  return items.find((item) => item.tags.includes(tag));
}

export function totalPrice(items) {
  // return Number – summan av alla product.price
  // använd reduce()
  return items.reduce((sum, item) => sum + item.price, 0);
}

export function sortByName(items, direction = "asc") {
  // return Array – NY array av produkter sorterad på name (asc/desc)
  // använd sort() på en kopia
  const copy = [...items];
  return copy.sort((a, b) => {
    if (direction === "asc") {
      return a.name.localeCompare(b.name);
    } else {
      return b.name.localeCompare(a.name);
    }
  });
}

// ====== Regex ======
export function extractHashtags(text) {
  // return Array – alla hashtags i texten, t.ex. ["#chas", "#frontend"]
  // använd regex för att hitta hashtags
  const regex = /#\w+/g;
  const matches = text.match(regex);
  return matches || [];
}

export function isValidSwedishZip(code) {
  // return Boolean – true om koden är giltigt svenskt postnummer ("12345" eller "123 45")
  // använd regex
  const regex = /^\d{5}$|^\d{3}\s\d{2}$/;
  return regex.test(code);
}

export function maskEmails(text) {
  // return String – samma text men med maskerade e-postadresser
  // använd regex för att maskera användardelen (t.ex. u***@chas.se)
  const regex = /(\w)\w*(\w)@/g;
  return text.replace(regex, "$1***$2@");
}

// ====== Rekursion ======
export function deepCountTags(items) {
  // return Number – antal taggar totalt, beräknat rekursivt
  if (items.length === 0) {
    return 0;
  }
  const [first, ...rest] = items;
  return first.tags.length + deepCountTags(rest);
}

export function factorial(n) {
  // return Number – n! (fakultet av n), beräknat rekursivt
  if (n <= 1) {
    return 1;
  }
  return n * factorial(n - 1);
}

export function findByIdRecursive(items, id) {
  // return Object | undefined – produkten med matchande id, annars undefined
  // sök rekursivt
  if (items.length === 0) {
    return undefined;
  }
  const [first, ...rest] = items;
  if (first.id === id) {
    return first;
  }
  return findByIdRecursive(rest, id);
}

// ====== Functional programming ======
export function setInStock(items, id, value) {
  // return Array – NY array med produkten uppdaterad (pure function)
  return items.map((item) => {
    if (item.id === id) {
      return { ...item, inStock: value };
    }
    return item;
  });
}

export function curry(fn) {
  // return Function – curried version av en funktion
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }
    return (...nextArgs) => curried(...args, ...nextArgs);
  };
}

export const priceAtMost = (max) => (item) => item.price <= max;
// return Function – en predikatfunktion som kan användas i filter()
