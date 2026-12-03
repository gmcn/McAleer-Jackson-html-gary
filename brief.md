- Create a folder structure for all the assets including, images, sass, css, js etc

- Setup a template listing page, like this https://frontend.zestydev.com/tus/ somewhat matching the branding of the Figma links below, call in index.html

- Use the latest version of Bootstrap css framework using it’s scss version, follow the industry standard structures of the frontend framework chosen to keep it clear, and turn off whats not needed, e.g. in bootstrap we may not need notification styles or other styles.

- Break the styling for each section into sass partials for scaleability and be easier to manage using nested css and bootstrap mixins

- reuse HTML and CSS where possible, for example the two industries sections headed with ‘The industries we work withThe industries we work with’ & ‘Helpful resources’, the styling of both of these could use the same css for heading tag and the cards, we don’t need to have a scss partial or entire html for every component but at the same time ensure each elements look exactly like in Figma 

- for Fonts, embedding via Adobe or Google Fonts, https://fonts.adobe.com/fonts/urbane, if you open Brave browser you will have access to my adobe fonts account, but here’s the link <link rel="stylesheet" href="https://use.typekit.net/kwz2ary.css”>, use brave to add any extra font wights needed.  use fonts as rendered to match Figma, sometimes the wight and size might look heavier/lighter or larger/smaller in the browser compared to Figma so match how they look in Figma rather than the value attached

- This page will be eventually be converted into a CMS theme, Wordpress or Statamic for example so giving every element a class for styling won’t be good practice

- Use lenses smoothscroll and gsap for fadein gracefully animations in components, do not use fadeinup, if there’s a row of cards add a +100ms delay to each, do not fadein the entire footer, this can cause issues

- Create a HTML page Implement this design from Figma. call this home.html
@https://www.figma.com/design/Qhe5pM5dp2YLMtA5hHikvh/McAleer-Jackson-website?node-id=214-2535&m=dev

- For the header, I’d like to Implement this design mega-menu layout that can be seen here;
@https://www.figma.com/design/Qhe5pM5dp2YLMtA5hHikvh/McAleer-Jackson-website?node-id=535-29557&m=dev

- Services section hover state should change to active link subtext and image
@https://www.figma.com/design/Qhe5pM5dp2YLMtA5hHikvh/McAleer-Jackson-website?node-id=214-2720&m=dev

- Industries & Testimonials are both carousel layout and should use swiperjs for these

- Mobile version should be considered as the visual from Figma.
@https://www.figma.com/design/Qhe5pM5dp2YLMtA5hHikvh/McAleer-Jackson-website?node-id=214-6508&m=dev

- add llms text file, and all that, as well as relevant rich snippets

- Also note that the example sites are just to see the index/template layouts of how we want to present. Once your done here, if you have any recomendations let me know.

- A note in general, avoid using raw js if an appropriate industry standard library exists. Thats why I want swiper rather than the framework slider for example.

- Dont worry about netlify forms, instead just make sure they are designed right, and will be flexible if we need to use Gravity forms or Craft or Statamic forms.

