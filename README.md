# Cartiva

[Open the live storefront](https://cartiva-gules.vercel.app) · [GitHub repository](https://github.com/ananya-ag286/Cartiva)

Cartiva is a responsive storefront built for Milestone Project 2. Browse the Fake Store catalog, save items for later and review a cart in INR. The checkout is a client-side demonstration. It never submits customer data, creates orders or processes payments.

## Features

- Search titles as you type, filter by category and sort prices in either direction. The URL remembers these choices.
- Open a product for its full description, image, rating and review count.
- Add from the grid or details page. Repeated additions increase quantity. The navigation badge counts units.
- Change quantities, remove products and review line totals and the grand total. Cart calculations use integer USD cents. Prices display in INR using the fixed demo rate of ₹85 per USD configured in `src/format.js`. This rate is illustrative and does not update live.
- Save a wishlist and cart in localStorage on the current browser and origin. If storage is blocked, changes last for the current session in memory.
- Retry failed requests and recover from empty results, unknown products and missing routes.
- Try the checkout with sample details. Browser validation checks required fields and email format.

## Screenshots

Captured from the live storefront in Microsoft Edge.

### Desktop

![Cartiva product listing at 1440 pixels](docs/1440.png)

### Mobile

<img src="docs/375.png" width="375" alt="Cartiva mobile product listing with search, filters and cart controls">

## Run locally

Use Node.js 22.12+ or a current LTS release with npm. From the repository folder run

```sh
npm install
npm run dev
```

Open the local address printed by Vite. No API key or environment file is needed. Internet access is required for catalog data and images.

| Command           | Purpose                              |
| ----------------- | ------------------------------------ |
| `npm run lint`    | Check application code with ESLint   |
| `npm run build`   | Create the production bundle in dist |
| `npm run preview` | Serve the built bundle locally       |

## Implementation

React functional components use JavaScript, JSX and plain CSS. Vite builds the app. React Router DOM maps `/`, `/product/:id`, `/cart` and `/wishlist` to pages and catches unmatched paths. Cart and wishlist providers share state across routes. The fetch hook cancels obsolete requests, and the storage hook validates restored records before exposing them to components.

```text
docs/             Desktop and mobile captures
public/           Cartiva bag icon
src/
  components/     Product cards, actions, rating, request status and checkout
  context/        Cart and wishlist providers
  hooks/          Request lifecycle and local storage
  pages/          Home, ProductDetails, Cart, Wishlist and NotFound
  services/       Fake Store API client
  App.jsx         Navigation, routes and footer
  format.js       Currency and category display
  index.css       Shared and responsive styles
  main.jsx        React entry point and providers
vercel.json       SPA route fallback
```

## Product data

The browser uses Fetch to read [Fake Store API](https://fakestoreapi.com). The API supplies all products, prices, ratings and image URLs. Availability depends on that external service.

| GET path                           | Use                                   |
| ---------------------------------- | ------------------------------------- |
| `/products`                        | Full catalog                          |
| `/products/categories`             | Category controls                     |
| `/products/category/:categoryName` | Products for an encoded category name |
| `/products/:id`                    | Single product                        |

## Testing and deployment

Browser checks used Edge through Playwright in both themes at 375, 768, 1024, 1440 and 1920 pixels. To repeat the main flow, filter Electronics by “sSd”, switch both price directions, open a result and refresh. Add the same product from two pages, check the quantity and totals, reload the cart, then remove it. Also check wishlist persistence, invalid checkout input, `/product/abc` and an unknown route. To test recovery, take the browser offline after loading the app, change category, reconnect and retry.

Vercel is connected to the GitHub repository. The Vite project uses `npm run build` and serves `dist`. The rewrite in `vercel.json` lets React Router handle direct visits and refreshes. For a separate deployment, import the repository into Vercel, select Vite and deploy from the repository root.

## AI assistance

OpenAI Codex inspected the starting repository, planned the work, wrote the React components and CSS, ran lint and build checks, and automated browser tests. It also debugged the sorting controls, browser checks and deployment configuration, captured the screenshots, deployed the app and drafted this README. The browser checks ran from temporary scripts outside this repository.

## License

[MIT](LICENSE) © 2026 ananya-ag286
