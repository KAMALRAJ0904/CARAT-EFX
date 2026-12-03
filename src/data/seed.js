// Sample content. Everything here is editable from /#/admin and stored in the browser (see README).
const reel = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
export const seed = {
  settings: {
    logoText: 'CARAT EFX', logoImage: '',
    heroHeading: 'FRAMES THAT FEEL SOMETHING.',
    intro: 'Kamalraj edits films, reels and commercials with a colourist’s eye and a storyteller’s patience.',
    heroVideo: '', heroPoster: '', showreelUrl: reel, showreelPoster: '',
    available: true, availableText: 'Taking on new projects',
    instagram: 'https://instagram.com/caratefx', whatsapp: '919999999999', email: 'hello@caratefx.com',
    profileImage: '',
    about: 'I’m Kamalraj, a freelance video editor. I turn raw footage into pictures that hold a room still.',
    philosophy: 'Every cut should earn its place. I shape rhythm, sound and colour together so the audience feels the story before they understand it.',
    skills: 'Story editing\nColour grading\nSound design\nMotion graphics\nVertical-first edits',
    software: 'DaVinci Resolve\nFusion\nAfter Effects\nPremiere Pro'
  },
  projects: [
    { id: 'p1', title: 'Last Light', category: 'Cinematic Movie Edits', description: 'A short-film trailer cut built around silence and a slow push into the final scene.', videoUrl: reel, thumbnail: '', software: 'DaVinci Resolve, Fusion', featured: true },
    { id: 'p2', title: 'Aurum Watches', category: 'Commercial Videos', description: 'Product film for a luxury watch label, with macro detail and warm, controlled highlights.', videoUrl: reel, thumbnail: '', software: 'DaVinci Resolve, After Effects', featured: true },
    { id: 'p3', title: 'Street Rhythm', category: 'Instagram Reels', description: 'Beat-matched 30 second reel for a dance collective.', videoUrl: reel, thumbnail: '', software: 'DaVinci Resolve', featured: false },
    { id: 'p4', title: 'Launch Day', category: 'Promotional Videos', description: 'Launch promo for a new café, cut for both landscape and vertical.', videoUrl: reel, thumbnail: '', software: 'Premiere Pro', featured: false },
    { id: 'p5', title: 'Golden Hour Grade', category: 'Colour Grading', description: 'Full grade for a wedding film using a warm, soft-glow portrait look.', videoUrl: reel, thumbnail: '', software: 'DaVinci Resolve', featured: false },
    { id: 'p6', title: 'Title Sequence 01', category: 'Motion Graphics', description: 'Animated title design with light leaks and kinetic type.', videoUrl: reel, thumbnail: '', software: 'Fusion, After Effects', featured: false }
  ],
  services: [
    { id: 's1', title: 'Instagram Reels Editing', price: 1500, unit: 'per reel', description: 'Fast, beat-matched vertical edits made to hold attention.', features: ['Up to 60 seconds', 'Captions and sound design', 'Vertical 9:16 export'], delivery: '2 to 3 days', revisions: '2 revisions', visible: true },
    { id: 's2', title: 'Cinematic Video Editing', price: 12000, unit: 'per project', description: 'Story-led edits for films, trailers and event films.', features: ['Up to 5 minutes', 'Colour grade included', 'Sound mix and music sync'], delivery: '7 to 10 days', revisions: '3 revisions', visible: true },
    { id: 's3', title: 'YouTube Video Editing', price: 4000, unit: 'per video', description: 'Clean, well-paced edits for creators and channels.', features: ['Up to 15 minutes', 'Cuts, B-roll and captions', 'Thumbnail-ready stills'], delivery: '4 to 5 days', revisions: '2 revisions', visible: true },
    { id: 's4', title: 'Commercial / Promotional Editing', price: 20000, unit: 'per project', description: 'Brand films and ads with polished motion graphics.', features: ['Up to 90 seconds', 'Motion graphics', 'Multi-format delivery'], delivery: '10 to 14 days', revisions: '3 revisions', visible: true },
    { id: 's5', title: 'Colour Grading', price: 6000, unit: 'per project', description: 'A consistent look across your footage, finished in DaVinci Resolve.', features: ['Shot matching', 'Custom look', 'Delivery in any format'], delivery: '3 to 5 days', revisions: '2 revisions', visible: true }
  ]
}
export const CATEGORIES = ['Cinematic Movie Edits', 'Commercial Videos', 'Instagram Reels', 'Promotional Videos', 'Colour Grading', 'Motion Graphics']
