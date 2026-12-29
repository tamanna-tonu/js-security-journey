# Day 1 — Console, Variables & Type Coercion

## What I Learned

    Console methods: log, warn, error
    10 + 20 → 30, but "10" + 20 → "1020" (type coercion)
    let can be reassigned; const cannot
    const object properties can change, but the variable cannot be reassigned
    let is block-scoped; var leaks outside the block
    typeof null and typeof [] both return "object"
    == does type coercion; === is strict



## Security Takeaway

    Always use === for checks to avoid filter/authorization bypasses.
    Avoid var to prevent unintended global variables.
    Check null with === null.

