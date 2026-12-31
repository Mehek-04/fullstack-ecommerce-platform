# Commerce Studio — E-Commerce Storefront

A responsive storefront prototype demonstrating product discovery, cart state and checkout-summary UX using **HTML, CSS and JavaScript**.

**Live demo:** https://fullstack-ecommerce-platform-self.vercel.app  
**Source:** https://github.com/Mehek-04/fullstack-ecommerce-platform

## Product capabilities
- Browse a sample product catalogue.
- Search products and filter by category.
- Add and remove cart items and change quantities.
- Calculate subtotal and a shipping estimate.
- View an empty-cart state and checkout summary.
- Use the storefront on desktop and mobile screens.

## Engineering highlights
- DOM rendering driven by a single cart state.
- Event-based search, filtering and cart interactions.
- Clear separation of markup, styling and application logic.
- Responsive CSS and automated Node.js smoke checks.

## Run locally
Open `index.html` in a modern browser, or serve the project with a static web server.

## Quality checks
With Node.js installed:
```bash
npm test
npm run check
```

## Scope and security
This is a frontend portfolio demo with fictional catalogue data. Checkout is simulated: it does not collect card details, process payments or transmit orders. Do not enter real payment information.

## Production engineering roadmap
A real commerce service would require a trusted backend, product and inventory persistence, server-side price validation, authenticated customer sessions, order lifecycle handling, payment-provider-hosted checkout, idempotency and audit-friendly order records. None of those production services are claimed as implemented here.

## Interview discussion
Explain why totals must be recalculated and validated on the server in a real store, rather than trusting values sent by a browser.
