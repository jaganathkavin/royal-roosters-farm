# Royal Roosters Farm

## Run locally

```bash
npm install
npm run dev
```

## Change rooster prices and details

Edit `data/products.ts`.

## Change rooster photos

1. Put your real image files in `public/products/`
2. Update the `image` field in `data/products.ts`

Example:

```ts
image: "/products/my-real-rooster.jpg"
```

## Change gallery photos

Replace the files in `public/gallery/` with your real images, or update the gallery paths in `data/site-content.ts`.

## Change WhatsApp number, UPI, contact info, delivery areas

Edit `data/site-content.ts`.
