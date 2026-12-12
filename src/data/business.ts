export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  iconName: 'droplets' | 'truck' | 'waves' | 'building' | 'wrench' | 'leaf';
}

export interface MediaItem {
  id: string;
  type: 'photo' | 'video';
  src: string;
  title: string;
  caption: string;
  cropBottom?: boolean;
}

export const BUSINESS = {
  name: 'Padma Septic Tank Cleaners',
  shortName: 'Padma STC',
  tagline: 'Septic Tank Cleaning, Vacuum Cleaning & Jetting Services',
  about:
    'We provide professional septic tank cleaning, sludge removal, vacuum cleaning, and high-pressure water jetting services. We ensure hygienic, safe, reliable, and environmentally responsible sanitation services with quality workmanship and customer satisfaction.',
  phones: {
    mobilePrimary: {
      display: '79890 37562',
      raw: '7989037562',
      href: 'tel:+917989037562',
      whatsapp: 'https://wa.me/917989037562',
    },
    mobileSecondary: {
      display: '77300 66378',
      raw: '7730066378',
      href: 'tel:+917730066378',
    },
    landline: {
      display: '99122 18894',
      raw: '9912218894',
      href: 'tel:+919912218894',
    },
  },
  emailPlaceholder: 'Email address will be updated shortly — please call for immediate dispatch.',
  address: {
    line1: '17-1-391/IP/4, Saroornagar, Singareni Colony',
    line2: 'Saroor Nagar East, Saidabad, Hyderabad, Telangana 500059',
    full: '17-1-391/IP/4, Saroornagar, Singareni Colony, Saroor Nagar East, Saidabad, Hyderabad, Telangana 500059',
    coordinates: '17.3554° N, 78.5202° E',
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=17-1-391%2FIP%2F4%2C+Saroornagar%2C+Singareni+Colony%2C+Saroor+Nagar+East%2C+Saidabad%2C+Hyderabad%2C+Telangana+500059',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=17-1-391%2FIP%2F4%2C+Saroornagar%2C+Singareni+Colony%2C+Saroor+Nagar+East%2C+Saidabad%2C+Hyderabad%2C+Telangana+500059&t=&z=17&ie=UTF8&iwloc=A&output=embed',
    googleReviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=Padma+Septic+Tank+Cleaners+Singareni+Colony+Saroornagar+Saidabad+Hyderabad+500059',
  },
  driveFolderUrl: 'https://drive.google.com/drive/folders/1VuP0vqBmpE_43xAbcskrZWqwUcucAMW5',
  serviceAreas: [
    'Singareni Colony',
    'Saidabad',
    'Santosh Nagar',
    'Dilsukhnagar',
    'Malakpet',
    'Champapet',
    'LB Nagar',
    'Chaderghat',
    'Kothapet',
    'Saroornagar',
    'IS Sadan',
    'Greater Hyderabad',
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'septic-cleaning',
    title: 'Septic Tank Cleaning & Sludge Removal',
    tagline: 'Deep Desludging',
    description:
      'Thorough extraction of accumulated sludge, scum, and liquid waste from residential, apartment, and commercial septic tanks.',
    highlights: ['Complete sludge & sediment removal', 'Odor-controlled pumping', 'Prevents overflow & backflow'],
    iconName: 'droplets',
  },
  {
    id: 'vacuum-cleaning',
    title: 'Vacuum Tanker Cleaning',
    tagline: 'High-Suction Fleet',
    description:
      'Modern vacuum suction tankers engineered for fast, spill-free, and hygienic waste extraction even in tight residential lanes.',
    highlights: ['Heavy-duty vacuum pumps', 'Long-reach suction hoses', 'Clean, mess-free site handover'],
    iconName: 'truck',
  },
  {
    id: 'water-jetting',
    title: 'High-Pressure Water Jetting',
    tagline: 'Precision Unblocking',
    description:
      'High-pressure water jetting clears hardened grease, silt, tree roots, and stubborn blockages inside drainage and sewer pipelines.',
    highlights: ['Restores full pipe flow', 'Safe for PVC & concrete lines', 'Clears deep line chokes'],
    iconName: 'waves',
  },
  {
    id: 'stp-cleaning',
    title: 'STP & Commercial Tank Maintenance',
    tagline: 'Apartments & Institutions',
    description:
      'Scheduled cleaning and desludging for Sewage Treatment Plants (STPs), gated communities, hospitals, schools, and commercial complexes.',
    highlights: ['Routine preventive contracts', 'Minimal operational disruption', 'Safety-first crew protocols'],
    iconName: 'building',
  },
  {
    id: 'drainage-lines',
    title: 'Drainage & Pipeline Cleaning',
    tagline: 'Mainline & Manhole Care',
    description:
      'Rapid clearing of choked drainage lines, inspection chambers, and manholes to keep your property’s sanitation system running smoothly.',
    highlights: ['Chamber & manhole desilting', 'Stormwater & sewer lines', 'Fast emergency response'],
    iconName: 'wrench',
  },
  {
    id: 'eco-disposal',
    title: 'Safe & Eco-Responsible Disposal',
    tagline: 'Compliant Sanitation',
    description:
      'Every load is transported securely and disposed of responsibly in accordance with municipal and environmental sanitation standards.',
    highlights: ['Zero illegal dumping', 'Leak-proof sealed tankers', 'Environmentally safe process'],
    iconName: 'leaf',
  },
];

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'stp-crew',
    type: 'photo',
    src: '/media/gallery-stp-crew.jpg',
    title: 'STP Crew & Valve Inspection',
    caption: 'Trained technicians in safety helmets servicing commercial STP chambers and valves.',
    cropBottom: false,
  },
  {
    id: 'video-1',
    type: 'video',
    src: '/media/video-1.mp4',
    title: 'Field Operation — Vacuum Suction & Tank Clearing',
    caption: 'On-site septic tank desludging and vacuum extraction in Hyderabad.',
  },
  {
    id: 'video-2',
    type: 'video',
    src: '/media/video-2.mp4',
    title: 'High-Capacity Tanker & Hose Setup',
    caption: 'Hygienic hose routing and sealed vacuum pumping in progress.',
  },
  {
    id: 'safety-fleet',
    type: 'photo',
    src: '/media/gallery-safety-fleet.jpg',
    title: 'High-Visibility Safety Operations',
    caption: 'PPE-equipped crew operating sealed vacuum tankers for clean site servicing.',
    cropBottom: false,
  },
  {
    id: 'video-3',
    type: 'video',
    src: '/media/video-3.mp4',
    title: 'Complete Septic Tank Desludging',
    caption: 'Continuous vacuum extraction clearing heavy accumulated sediment.',
  },
  {
    id: 'service-pumping',
    type: 'photo',
    src: '/media/service-pumping.jpg',
    title: 'Heavy-Duty Vacuum Tanker Pumping',
    caption: 'Direct suction line operating at residential and commercial sites across Hyderabad.',
    cropBottom: false,
  },
  {
    id: 'video-4',
    type: 'video',
    src: '/media/video-4.mp4',
    title: 'Drainage & Pipeline Flushing',
    caption: 'Clearing blockages and restoring smooth drainage flow.',
  },
  {
    id: 'video-5',
    type: 'video',
    src: '/media/video-5.mp4',
    title: 'On-Site Sanitation & Clean Finish',
    caption: 'Safe, reliable, and thorough site cleanup after tank servicing.',
  },
];
