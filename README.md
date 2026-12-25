# hw05-delivery
...

# HW05 - Delivery

This program calculates the delivery fee based on the order total, distance, and membership status.

## Delivery Rules

- Delivery is free for members.
- Delivery is free for orders of 50 GEL or more.
- Otherwise, delivery costs 3 GEL + 0.5 GEL per kilometer.

## Test Cases

| Test | Order Total | Distance | Member | Result |
|---|---:|---:|---|---|
| Member | 30 GEL | 4 km | true | Free delivery |
| Large order | 65 GEL | 8 km | false | Free delivery |
| Small order | 20 GEL | 10 km | false | 8 GEL delivery fee |

## Error and Fix

**Error type:** Logical Error.

I initially used the `&&` operator instead of `||` in the free delivery condition.

I fixed it by replacing `&&` with `||`, because delivery should be free if the customer is a member OR the order total is 50 GEL or more.
