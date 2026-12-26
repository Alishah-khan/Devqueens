// ===== EDIT SITE CONTENT HERE (links are in config.js) =====
export const eventDate = '13 March 2027'

// Logos live in public/img. Please verify who was a sponsor and who was a community partner.
export const sponsors = [
  ['hackunion', 'HackUnion'], ['lords', 'Lords Skill Academy'], ['github', 'GitHub'],
  ['mlh', 'Major League Hacking'], ['gemini', 'Gemini'], ['elevenlabs', 'ElevenLabs'],
]
export const communities = [] // e.g. [['gdg', 'GDG Hyderabad']] with public/img/gdg.png

export const specialAwards = [ // TODO: confirm names
  ['Best First-Time Team', 'For an outstanding debut.'],
  ['Best Social Impact', 'For a solution that helps people.'],
  ['Best Design', 'For a thoughtful user experience.'],
]
// Add a photo as a third item: ['Name', 'Role', 'team1.webp'] with the file in public/img
export const team = [ // TODO: replace with real names
  ['Team Member', 'Lead Organiser'], ['Team Member', 'Tech Lead'], ['Team Member', 'Design Lead'], ['Team Member', 'Community Lead'],
]

// TODO: finalise these answers with your event policies.
const later = 'Details will be shared with registered participants. You can also email us.'
export const faqs = [
  ['General Information', [
    ['What is DevQueens?', 'A hackathon that encourages women developers to build technology solutions in a collaborative environment.'],
    ['When is it?', `${eventDate}.`], ['Where is it held?', later]]],
  ['Eligibility and Participation', [['Who can participate?', 'DevQueens is a women’s hackathon. Full eligibility rules will be shared with registration.'], ['Do I need experience?', 'Beginners are welcome to come and learn.']]],
  ['Team Formation', [['What is the team size?', later], ['Can I join without a team?', later]]],
  ['Registration', [['How do I register?', 'Use the Register Now button to apply on Devfolio.'], ['Is there a fee?', later]]],
  ['Hackathon Tracks', [['Which tracks are there?', 'Gen AI & ML, Sustainable Development, Open Innovation, Blockchain & Web 3, and IoT & Embedded Systems.']]],
  ['Project Submission', [['How and when do I submit?', later]]],
  ['Judging and Evaluation', [['How are projects judged?', 'On innovation, execution, usability, impact and presentation.']]],
  ['Prizes and Rewards', [['What is the prize pool?', '₹50,000: ₹25,000 first, ₹15,000 second and ₹10,000 third.']]],
  ['Food and Logistics', [['Will food be provided?', later], ['What should I bring?', 'Your laptop and charger. Anything else will be shared with registered participants.']]],
]
