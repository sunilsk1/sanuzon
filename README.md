# Sanuzon

A cheerful, static storefront built with HTML, CSS, and vanilla JavaScript.

## Run locally

Open `index.html` in a browser. Products and the basket are saved to that browser's local storage.

## Publish with GitHub Pages

1. Push these site files to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select the `main` branch and `/ (root)`, then save.

## Demo limitations

This site has no database or payment processor. The admin prompt uses the demo password `admin`, which is embedded in the frontend and can be discovered or bypassed; it is not real authentication. Product edits, hide/restore actions, and stock status only affect the current browser; orders are not saved or sent to a store. Hidden products remain in admin and can be restored. The online-payment choice is a demonstration only and does not charge a customer. Real shared inventory, protected admin access, and online payments require a backend and a payment provider.
