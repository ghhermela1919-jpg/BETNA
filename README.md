# BETNA Restaurant Website

A five-page responsive static website built with HTML5, CSS3 and vanilla JavaScript.

## Pages
- `index.html` — homepage
- `about.html` — about BETNA
- `menu.html` — menu with category filters
- `reviews.html` — demonstration testimonials and session-only review form
- `contact.html` — editable contact details, map and validated demo contact form

## Run locally
Open `index.html` in a browser, or use VS Code Live Server for a local preview.

## Before publishing
1. Replace the sample phone number, email, and exact Mekelle street address.
2. Verify all menu items, prices, ingredients, and opening hours.
3. Replace the map with BETNA's exact verified Google Maps pin.
4. Connect the contact form to a backend or form service if messages must be delivered.
5. Reviews are not saved permanently; new reviews only appear in the current page session.
6. Food photographs are loaded from Wikimedia Commons. Review each image's file page and license/attribution requirements before public use. The `images/README.txt` file explains this. Images can be downloaded into `images/` and local paths substituted if desired.

## Assignment note
The assignment asks for at least five pages and your full name, student ID, and section at the bottom of the homepage. The homepage footer currently includes:
Hermela Gebreegziabher · UGR20668017 · Section 2

The assignment also requires free hosting and submission of the working website URL. This project is the website source; hosting must be completed separately.


## Visual and image-loading updates
- Updated the cream surfaces to a warmer ivory/sand tone and removed the header blur effect.
- Added early connection hints and homepage hero-image preloading.
- Prioritized the first six menu photos and deferred images further down the menu.
- Added a branded local fallback graphic if a remote image cannot be reached.
- Food photos still load from Wikimedia Commons, so an internet connection is required. For reliable offline display, download licensed photos into `images/` and update the image paths.
