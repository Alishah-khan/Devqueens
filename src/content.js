// ===== EDIT SITE CONTENT HERE (links are in config.js) =====
export const eventDate = '13 March 2027'

// Logos live in public/img. Please verify who was a sponsor and who was a community partner.
export const sponsors = [
  ['hackunion', 'HackUnion'], ['lords', 'Lords Skill Academy'], ['github', 'GitHub'],
  ['mlh', 'Major League Hacking'], ['gemini', 'Gemini'], ['elevenlabs', 'ElevenLabs'],
]
// This season's sponsors, shown under "Upcoming Sponsors"
export const newSponsors = [['lords', 'Lords Skill Academy']]
export const communities = [] // e.g. [['gdg', 'GDG Hyderabad']] with public/img/gdg.png

export const specialAwards = [ // TODO: confirm names
  ['Best First-Time Team', 'For an outstanding debut.'],
  ['Best Social Impact', 'For a solution that helps people.'],
  ['Best Design', 'For a thoughtful user experience.'],
]
// Meet the Crew. photo: an image link (https://...) or a file name inside public/img/team
export const team = [
  { name: 'Member 1', role: 'Role', photo: '', linkedin: '' },
  { name: 'Member 2', role: 'Role', photo: '', linkedin: '' },
  { name: 'Member 3', role: 'Role', photo: '', linkedin: '' },
  { name: 'Member 4', role: 'Role', photo: '', linkedin: '' },
  { name: 'Member 5', role: 'Role', photo: '', linkedin: '' },
  { name: 'Member 6', role: 'Role', photo: '', linkedin: '' },
  { name: 'Member 7', role: 'Role', photo: '', linkedin: '' },
  { name: 'Member 8', role: 'Role', photo: '', linkedin: '' },
]

// TODO: finalise these answers with your event policies.
const later = 'Details will be shared with registered participants. You can also email us.'
export const faqs = [
  ['General Information', [
    ['What is DevQueens?', 'A hackathon that encourages women developers to build technology solutions in a collaborative environment.'],
    ['When is it?', `${eventDate}.`], ['Where is it held?', later]]],
  ['Eligibility and Participation', [['Who can participate?', 'DevQueens is a women’s hackathon. Full eligibility rules will be shared with registration.'], ['Do I need experience?', 'Beginners are welcome to come and learn.']]],
  ['Team Formation', [['What is the team size?', later], ['Can I join without a team?', later]]],
  ['Registration', [['How do I register?', 'Use the Apply with Devfolio button.'], ['Is there a fee?', later]]],
  ['Hackathon Tracks', [['Which tracks are there?', 'Gen AI & ML, Sustainable Development, Open Innovation, Blockchain & Web 3, and IoT & Embedded Systems.']]],
  ['Project Submission', [['How and when do I submit?', later]]],
  ['Judging and Evaluation', [['How are projects judged?', 'On innovation, execution, usability, impact and presentation.']]],
  ['Prizes and Rewards', [['What is the prize pool?', '₹50,000: ₹25,000 first, ₹15,000 second and ₹10,000 third.']]],
  ['Food and Logistics', [['Will food be provided?', later], ['What should I bring?', 'Your laptop and charger. Anything else will be shared with registered participants.']]],
]
