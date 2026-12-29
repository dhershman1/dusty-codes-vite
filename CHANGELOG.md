# Changelog

## v1.7.1

### Fixed

- Link previews now include each page's address, which some apps look for
- Previews saved by apps before the new image now load it, instead of showing nothing

## v1.7.0

### New

- The heart in the footer is now a button, give it a click

## v1.6.1

### Changed

- Links to the site now show a proper preview image, with an ASCII logo and a certain kitten, now in loaf form
- The kitten on the 404 page now has its real colors, orange and white

## v1.6.0

An accessibility pass over the whole site

### New

- Added a "Skip to content" link for keyboard users

### Changed

- Adjusted the coral color and the header so text is easy to read in both light and dark mode
- The badges on the open source page are now made of real text instead of images, so they can be read out loud and resized
- The badge numbers now come straight from GitHub and npm

### Fixed

- Screen readers now hear when you move to a new page, and new pages always open at the top
- Every link and button now shows a clear outline when you reach it with a keyboard
- Every page now has a proper main heading
- Pages no longer scroll sideways on phones with very large text
- Screen readers now hear when a link opens in a new tab, on every page
- Cards and apps no longer animate in if your device is set to reduce motion
- The blinking cursor on the home page goes away after a few seconds

## v1.5.0

### New

- You can now try Vue Debounce right on the open source page, type in the box to see how often your code would run
- Added Pinet to the open source page
- Added a link preview description for the open source page
- Added a page for addresses that don't exist, blame the kitten
- Added a couple of surprises for the curious, check out that console

### Changed

- The open source page now lists my most downloaded libraries first, with clearer summaries
- Swapped the icons on the open source cards for "View source" and "Docs" buttons
- The home page has a new tagline, and buttons for both my apps and my open source work
- The home page tagline shows up right away if your device is set to reduce motion
- The heart in the footer is now a proper `<3`, hover over it to see it beat

### Fixed

- The typing animation on the home page now stops when it's done, instead of running in the background
- The open source badges now say what they are to screen readers
- Addresses that don't exist now tell browsers and search engines so, instead of loading an empty page

### Removed

- Vue Color Detect is no longer listed on the open source page

## v1.4.0

### New

- The experience page is now an interactive timeline you can click or use your keyboard to move through
- Every job now has highlights, the tech I used, and a short story from my time there
- Added a "Show everything" button to the experience page for a plain list of every job, the site remembers which view you picked
- Added a link preview description for the experience page

### Changed

- Moved Ruby and Python up to the skills I work with most, and added them to the about page
- Budget Dumpster is now listed under its new name, Dumpsters.com
- The timeline skips its motion if your device is set to reduce it

## v1.3.0

### New

- Skills I use most now show projects I've built with them, or where I've used them
- Added a link preview description for the skills page

### Changed

- Skills are now grouped by how I use them instead of rated with progress circles
- Swapped the skills page graphic for one that fits better, it also has a dark mode version
- Rewrote the about page, with more about what I care about and links to my apps and socials
- The about page graphic now has a dark mode version
- Updated the link preview description for the about page

### Removed

- JSON from skills
- Links to each skill's own website
- The progress circle component

## v1.2.0

### New

- Added an Apps page to show off full applications, starting with Con-Goer and Rebloom
- Added Tangled to socials

### Changed

- Projects is now called Open Source, the url is still `/projects`
- The footer is no longer fixed to the bottom on desktop, it was covering up text on longer pages
- Swapped most of our `px` styles over to `rem`, so text follows the browsers font size
- The timeline on the experience page goes to one side on small screens
- Rebuilt the mobile menu, making it 10x easier to use and more mobile standard
- The heading font is now served with the site instead of from Google Fonts

### Fixed

- Link previews and meta tags now work for each page
- Pages no longer scroll sideways on tablets, small phones, or with larger font sizes
- The closed mobile menu no longer leaves invisible links over the page
- Kyanite's stars badge now links to Kyanite

### Chore

- Upgraded to Vite 8, Vue Router 5, and ESLint 10
- Moved linting over to neostandard
- Moved vite-svg-loader to the dev dependencies

## v1.1.1

### New

- Added Ruby to skills
- Added a lint script

### Changed

- Skills and socials now use icons from dev.icons and devicon instead of images and feather icons
- Updated my work experience
- Bluesky now links to my dusty.codes profile

### Removed

- Google Analytics
- Twitter from socials

## v1.1.0

### New

- Added new branding svg
- Added vite-svg-loader to load in svgs
  - Might revisit the other svgs I'm using and use this loader


### Changed

- Made the landing page more minimal and removed the giant svg
- Restyled the footer so that its fixed to the bottom on desktop
  - It goes back to relative position on mobile as to not be in the way
- Updated the favicon to the new branding
- CTA now leads to projects instead of npm to keep them on the site

## v1.0.3

### New

- Added robots.txt file
- Added sitemap.xml file

### Changed

- Added Aria-labels to social links for accessibility
- Attempted to add meta content to routes for preview (I dont think its working so well)

## v1.0.2

### New

- Added Badge to README
- Documentation link added to projects when applicable
- Added bluesky to socials

### Changed

- About me text has been updated
- Get rid of some refs that were not needing to be refs

### Chore

- Changed internal Portfolio name to Projects

## v1.0.1

- Added new module to swap out svg as needed when in dark mode vs light mode
- Fixed some more dark mode vs light mode color differences
- Added new lib onto my projects page

## v1.0.0

- Initial Release
