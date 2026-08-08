import { Project } from '../types';

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'The Whimsical Wonder Hallway',
    category: 'elementary',
    categoryLabel: 'Elementary School',
    location: 'Oakridge Primary School, CA',
    clientType: 'Public Elementary School',
    imageUrl: 'https://lh3.googleusercontent.com/d/1CWuG-bgUPuZet9n9xg2GS8yHYmM2TqxS',
    dimensions: '45ft x 12ft (540 sq ft)',
    completionDays: 3,
    description: 'A vibrant 45-foot hallway transformation filled with curious wild animals, floating planets, math symbols, and motivational growth mindset quotes painted in non-toxic acrylics.',
    highlights: [
      'Interactive height measurement tree up to 6 feet',
      'Integrated alphabet and number game path for kindergarteners',
      'Non-toxic zero-VOC certified interior wall paint',
      'Includes anti-fade UV clear sealant'
    ],
    colorsUsed: ['#f7cb1a', '#ca6ddd', '#45204c', '#010101', '#27ae60'],
    interactiveElements: ['Tree Growth Chart', 'Solar System Hopscotch', 'Mascot Search & Find'],
    studentInvolvement: true,
    testimonial: {
      quote: "The hallway used to be dull grey concrete. Now kids run to school every morning excited to measure themselves against the giant giraffe! The colors are breath-taking.",
      author: "Dr. Elena Rostova",
      role: "Principal, Oakridge Primary"
    }
  },
  {
    id: 'proj-2',
    title: 'Playground Energy & Action Wall',
    category: 'playground',
    categoryLabel: 'gym interior wall',
    location: 'Sunrise Academy Playground',
    clientType: 'Private School & Daycare',
    imageUrl: 'https://lh3.googleusercontent.com/d/1neSYQruq6FO0C6TeL3uZYPERAIisfREQ',
    dimensions: '60ft x 14ft (840 sq ft)',
    completionDays: 4,
    description: 'An expansive weather-resistant outdoor brick wall mural celebrating physical motion, teamwork, and joy. Features sports silhouettes, energetic geometric swirls, and bright yellow & lilac splashes.',
    highlights: [
      '10-Year Anti-Weather & Anti-UV coating',
      'Integrated four-square and hopscotch activity targets',
      'Student Paint Day session with 40 5th graders',
      'Vandals-resistant clear glaze layer'
    ],
    colorsUsed: ['#f7cb1a', '#ca6ddd', '#45204c', '#010101', '#e74c3c'],
    interactiveElements: ['Activity Target Walls', 'Color Coordination Markers', 'Student Handprint Sunburst'],
    studentInvolvement: true,
    testimonial: {
      quote: "Creative Wall Art transformed our bleak brick courtyard into the heart of our school campus. The kids even helped paint the lower sunburst section!",
      author: "Marcus Vance",
      role: "Facility & Operations Director"
    }
  },
  {
    id: 'proj-3',
    title: 'STEM & Robotics Wonder Wing',
    category: 'stem',
    categoryLabel: 'hotel wall',
    location: 'St. Jude Innovation Center',
    clientType: 'K-8 STEM Academy',
    imageUrl: 'https://lh3.googleusercontent.com/d/1M0unjBd8URm5ms1X5vm_vh223XKAnJ9q',
    dimensions: '30ft x 10ft (300 sq ft)',
    completionDays: 2,
    description: 'Futuristic sci-fi murals highlighting robotics, circuit patterns, rocket trajectories, and famous innovators painted with glowing metallic accents and electric lilac lines.',
    highlights: [
      'Glow-in-the-dark galaxy constellations',
      '3D illusion optical gear artworks',
      'Interactive QR codes leading to science trivia',
      'Easy wipe-clean protective surface'
    ],
    colorsUsed: ['#f7cb1a', '#ca6ddd', '#45204c', '#010101', '#3498db'],
    interactiveElements: ['Glow Constellations', '3D Gear Spin Visuals', 'QR Trivia Triggers'],
    studentInvolvement: false,
    testimonial: {
      quote: "Our robotics students take their team photos right in front of this mural. It creates an atmosphere of innovation the moment you step into the science wing.",
      author: "Sarah Lin, M.Ed.",
      role: "Head of Science & Tech"
    }
  },
  {
    id: 'proj-4',
    title: 'Enchanted Storybook Reading Haven',
    category: 'library',
    categoryLabel: 'Library & Reading Nook',
    location: 'Maplewood Public Library Youth Wing',
    clientType: 'Public Library',
    imageUrl: 'https://lh3.googleusercontent.com/d/1FRTCuwEB_rq60GXNGkKKKc5WrglgCGXz',
    dimensions: '35ft x 11ft (385 sq ft)',
    completionDays: 3,
    description: 'A soothing fairytale library mural where giant book pages transform into flying birds, enchanted forests, and quiet castle balconies where kids curl up to read.',
    highlights: [
      'Calming color scheme optimized for quiet reading',
      'Acoustic damper paint compatibility',
      '3D raised book spine wood cutouts',
      'Zero glare matte protective seal'
    ],
    colorsUsed: ['#ca6ddd', '#45204c', '#f7cb1a', '#010101', '#16a085'],
    interactiveElements: ['Book Tree Wall', 'Reading Corner Nook Backdrop'],
    studentInvolvement: true,
    testimonial: {
      quote: "Children's library attendance jumped by 35% after the new mural was unveiled! It feels like stepping right into a magic storybook.",
      author: "Patricia Thorne",
      role: "Chief Children's Librarian"
    }
  },
  {
    id: 'proj-5',
    title: 'Little Explorers Preschool Adventure',
    category: 'kindergarten',
    categoryLabel: 'Kindergarten & Daycare',
    location: 'Tiny Steps Early Learning Center',
    clientType: 'Private Preschool',
    imageUrl: 'https://lh3.googleusercontent.com/d/1NLGzyMa8x32CsUqKrZefjHa9cpXUON4A',
    dimensions: '25ft x 9ft (225 sq ft)',
    completionDays: 2,
    description: 'Soft, playful animal characters introducing colors, shapes, emotional learning expressions, and sensory touch textures for toddler development.',
    highlights: [
      'Ultra-low chemical 100% Zero-VOC non-toxic paint',
      'Tactile textured sensory panels',
      'Disinfectant-washable coating for high hygiene',
      'Rounded, soothing design shapes'
    ],
    colorsUsed: ['#f7cb1a', '#ca6ddd', '#45204c', '#010101', '#f39c12'],
    interactiveElements: ['Sensory Texture Touch Wall', 'Emotion Expression Faces'],
    studentInvolvement: false,
    testimonial: {
      quote: "Parents rave during school tours! The murals give our daycare a warm, world-class, premium feel that instantly puts toddlers at ease.",
      author: "Rachel Martinez",
      role: "Founder & Director"
    }
  },
  {
    id: 'proj-6',
    title: 'Pediatric Clinic & Play Lounge',
    category: 'commercial',
    categoryLabel: 'Commercial & Youth Center',
    location: 'Sunshine Children Hospital',
    clientType: 'Healthcare & Commercial',
    imageUrl: 'https://lh3.googleusercontent.com/d/1B6wzpVARlL5HrmzVnbSu3avX-CwZi0g2',
    dimensions: '50ft x 10ft (500 sq ft)',
    completionDays: 4,
    description: 'An uplifting sea-adventure and hot-air balloon sky panorama designed to soothe young patients, reduce medical anxiety, and bring smiles to waiting rooms.',
    highlights: [
      'Hospital-grade anti-microbial wall finish',
      'Anxiety-reducing warm palette',
      'Includes hidden friendly animals game',
      'Installed during non-peak weekend hours'
    ],
    colorsUsed: ['#f7cb1a', '#ca6ddd', '#45204c', '#010101'],
    interactiveElements: ['Find 20 Hidden Sea Creatures', 'Interactive Cloud Shapes'],
    studentInvolvement: false,
    testimonial: {
      quote: "The mural turned a stressful waiting room into a joyful experience. Kids actually look forward to visiting the doctor now!",
      author: "Dr. James Sterling, MD",
      role: "Chief of Pediatrics"
    }
  }
];

export const SERVICE_THEMES = [
  {
    id: 'theme-1',
    name: 'Jungle & Safari Wildlife',
    icon: '🦁',
    description: 'Playful giraffes, friendly lions, tropical toucans, and lush jungle trees bringing nature indoors.',
    bestFor: 'Primary Schools, Daycares, Hallways',
    colorFocus: '#f7cb1a'
  },
  {
    id: 'theme-2',
    name: 'Cosmic Space & Solar System',
    icon: '🚀',
    description: 'Glowing planets, floating astronaut kids, shooting stars, and constellation maps.',
    bestFor: 'STEM Labs, Science Wings, Middle Schools',
    colorFocus: '#ca6ddd'
  },
  {
    id: 'theme-3',
    name: 'Under the Sea Aquatic World',
    icon: '🐋',
    description: 'Gentle blue whales, colorful coral reefs, friendly dolphins, and sunken treasure maps.',
    bestFor: 'Swimming Centers, Cafeterias, Libraries',
    colorFocus: '#45204c'
  },
  {
    id: 'theme-4',
    name: 'Whimsical Literacy & Fairytale',
    icon: '📚',
    description: 'Giant floating books, storybook castles, magical dragon friends, and quote banners.',
    bestFor: 'Libraries, Reading Nooks, English Classrooms',
    colorFocus: '#f7cb1a'
  },
  {
    id: 'theme-5',
    name: 'Growth Mindset & Sports Action',
    icon: '⚡',
    description: 'Dynamic athletic silhouettes, empowering words, goal setting trees, and vibrant shapes.',
    bestFor: 'Gymnasiums, Playgrounds, Sports Complex',
    colorFocus: '#ca6ddd'
  },
  {
    id: 'theme-6',
    name: 'Custom School Mascot & Heritage',
    icon: '🎨',
    description: 'Tailored school mascot illustrations, values wall, community history, and student handprints.',
    bestFor: 'Main Entrances, Assembly Halls, Courtyards',
    colorFocus: '#45204c'
  }
];

export const FAQS = [
  {
    q: 'What kind of paint do you use on school walls?',
    a: 'We strictly use 100% Zero-VOC, odorless, non-toxic, eco-friendly acrylic wall paints that are certified safe for children, pets, and indoor school air quality. All coatings dry rapidly and pass strict health standards.'
  },
  {
    q: 'Can painting be done during school hours without noise disruption?',
    a: 'Yes! We offer flexible scheduling, including after-hours, weekend, and school holiday painting sessions to eliminate noise or classroom interruption. Our team works cleanly and quietly.'
  },
  {
    q: 'What is a "School Student Paint Day"?',
    a: 'A Student Paint Day is an interactive workshop where students, under our master muralist supervision, safely paint pre-sketched sections (like handprint leaves, stars, or border tiles). It fosters immense pride and school ownership!'
  },
  {
    q: 'How long do the wall murals last?',
    a: 'Our murals are sealed with a commercial-grade, UV-protected, scuff-resistant clear topcoat. Indoor murals last 15+ years with zero fading; outdoor murals are guaranteed anti-weather for 10 years.'
  },
  {
    q: 'How do you calculate the price for a custom wall art project?',
    a: 'Pricing is based on wall square footage, surface texture (smooth drywall vs. brick), indoor vs. outdoor, design complexity, and optional interactive add-ons. Use our Instant Quote Calculator for an immediate estimate!'
  }
];

export const COLOR_THEME = {
  yellow: '#f7cb1a',
  lilac: '#ca6ddd',
  plum: '#45204c',
  main: '#010101'
};
