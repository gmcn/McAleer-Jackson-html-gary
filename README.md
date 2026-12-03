# McAleer Jackson front end

Local HTML and Sass prototype built from the supplied Figma homepage. `index.html` lists available templates; `home.html` is the homepage.

## Run

```sh
npm install
npm run dev
```

For a production bundle, run `npm run build`. The static output is in `dist/`.

## Structure

- `assets/scss/main.scss` imports selected Bootstrap 5.3.9 Sass modules and section partials.
- `assets/js/main.js` handles the menus, service state, support selector, Swiper carousels, Lenis scrolling and GSAP opacity reveals.
- `public/assets/images/` contains local exports and source images from the Figma file. `public/llms.txt` and `public/robots.txt` are copied into the build.

The Adobe Fonts kit `kwz2ary` includes Urbane Light, Medium, Medium Italic, Demi Bold and Bold styles. The content links on this one-page prototype point to the matching section; replace them with CMS routes when the remaining templates are designed. The testimonial carousel reuses the one supplied client story for its second slide. Set the production domain before adding a canonical URL or sitemap.
