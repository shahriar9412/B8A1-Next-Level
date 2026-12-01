# Type Narrowing in TypeScript

**Type Narrowing** is the process by which TypeScript narrows a broad type to a more specific type based on runtime checks. This allows safer type checking inside conditional blocks.

---

## 1. Using `typeof`

Best for primitive types (`string`, `number`, `boolean`, `symbol`, `bigint`, `undefined`).

```ts
function printValue(value: string | number) {
  if (typeof value === "string") {
    // TypeScript knows value is string here
    console.log(value.toUpperCase());
  } else {
    // TypeScript knows value is number here
    console.log(value.toFixed(2));
  }
}
```

---

## 2. Using `instanceof`

Used to check if an object is an instance of a particular class or constructor.

```ts
class Dog {
  bark() {
    console.log("Barks!");
  }
}

class Cat {
  meow() {
    console.log("Meows!");
  }
}

function makeSound(animal: Dog | Cat) {
  if (animal instanceof Dog) {
    // TypeScript knows animal is Dog
    animal.bark();
  } else {
    // TypeScript knows animal is Cat
    animal.meow();
  }
}
```

---

## 3. Using the `in` Operator

Checks whether a property exists on an object. Very useful for discriminating union types.

```ts
interface Bird {
  fly(): void;
  layEggs(): void;
}

interface Fish {
  swim(): void;
  layEggs(): void;
}

function move(animal: Bird | Fish) {
  if ("fly" in animal) {
    // TypeScript knows animal is Bird
    animal.fly();
  } else {
    // TypeScript knows animal is Fish
    animal.swim();
  }
}
```

---