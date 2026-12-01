# TypeScript Type Hierarchy: `any`, `unknown`, and `never`

## Type Hierarchy

In TypeScript’s type system:

- **`any`** is a special *top type*
  Everything is assignable *to* `any`, and `any` is assignable *to* almost everything.

- **`unknown`** is the *top type*  
  Every type is assignable *to* `unknown`.
  And `unknown` value is *not* assignable to any other type without narrowing.

- **`never`** is the *bottom type*  
  It is a subtype of every other type.
  No value can be assigned *to* `never` (except another `never`).  
  It represents values that never occur.

## Why Prefer `unknown` over `any`

- `unknown` forces **explicit type narrowing** before the value can be used → catches errors at compile time.
- `any` silently allows any operation and propagates the lack of checking → often leads to runtime bugs.
That's why unknown is safe and preferable.
### Example

function process(value: unknown) {
  // Error: Object is of type 'unknown'
  // console.log(value.toUpperCase());

  if (typeof value === "string") {
    console.log(value.toUpperCase()); // OK after narrowing
  }
}

function processAny(value: any) {
  console.log(value.toUpperCase()); // No error — dangerous!
}
```