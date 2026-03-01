# House of Asura

## Current State
- Backend: Motoko actor with `Product` type that has a single `imageUrl` field.
- Frontend: `ProductCard` component showing one image per product with 3D tilt. No click-through gallery.
- `CollectionSection` renders a grid of `ProductCard` components.

## Requested Changes (Diff)

### Add
- `additionalImages : [Text]` field to the `Product` type in the backend (up to 4 extra images per product, in addition to the main `imageUrl`).
- `addProduct` and `updateProduct` to accept an `additionalImages` parameter.
- A full-screen image gallery/lightbox modal that opens when the user clicks a product card.
- The gallery shows up to 5 images total (main image + up to 4 additional), with thumbnail strip navigation and a large main view.
- Close button (X) and keyboard ESC to dismiss.
- Swipe/arrow navigation between images.
- Upload-ready: each slot shows a placeholder if no image URL is provided.

### Modify
- `Product` type in `main.mo`: add `additionalImages : [Text]`.
- `backend.d.ts`: add `additionalImages` to `Product` interface, update method signatures.
- `ProductCard`: clicking the card opens the gallery modal (instead of just hover tilt).
- Seed/initial products: pass empty `additionalImages` array.

### Remove
- Nothing removed.

## Implementation Plan
1. Update `main.mo` `Product` type to include `additionalImages : [Text]`.
2. Update `addProduct` and `updateProduct` signatures and logic to accept `additionalImages`.
3. Update `backend.d.ts` to reflect new type and signatures.
4. Create `ProductGalleryModal` component: full-screen overlay, main image viewer, thumbnail strip (5 slots), arrow navigation, ESC key close.
5. Update `ProductCard` to call `onClick` prop to open the gallery.
6. Wire modal state in `CollectionSection` (or inside `ProductCard` itself).
