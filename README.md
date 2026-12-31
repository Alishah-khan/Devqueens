# DevQueens Season 2 website

    npm install
    npm run dev      # preview on your computer
    npm run build    # output in dist/

## Add the Devfolio button
Put your hackathon slug in `devfolioSlug` in `src/config.js`, rebuild and deploy.
Then save your live https address in Devfolio (Brand integration > Verify), or the button stays hidden.

## Partnership enquiry form (optional database)
Text, FAQs, team, awards and logo lists are in `src/content.js`.
1. Create a Supabase project and run `supabase.sql`.
2. Add the project URL and anon key in `src/config.js`.
Without this, the form opens the visitor's email app instead.
The form has no spam protection; add a captcha if you get junk entries.

## Deploy
Import the folder into Vercel or Netlify (build: `npm run build`, output: `dist`),
then connect devqueens.tech under Domains.

## Replace images
All images are in `public/img/`. Keep the same file names.
`hero.png` is the picture inside the hero circle: replace it with a square image of the same name.
