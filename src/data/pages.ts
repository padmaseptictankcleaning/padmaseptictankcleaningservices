export interface AreaPageConfig {
  slug: string;
  areaName: string;
  title: string;
  subtitle: string;
  description: string;
  landmarks: string[];
}

export const AREA_PAGES: AreaPageConfig[] = [
  {
    slug: '/hyderabad-septic-tank-cleaning',
    areaName: 'Hyderabad',
    title: 'Hyderabad Septic Tank Cleaning',
    subtitle: '24/7 Vacuum Tanker & High-Pressure Jetting Across Greater Hyderabad',
    description:
      'Padma Septic Tank Cleaners provides fast, hygienic septic tank cleaning, sludge removal, vacuum suction, and high-pressure water jetting across all zones of Hyderabad for independent homes, gated communities, apartments, and commercial properties.',
    landmarks: ['Saidabad', 'Dilsukhnagar', 'LB Nagar', 'Malakpet', 'Santosh Nagar', 'Charminar', 'Banjara Hills', 'Secunderabad'],
  },
  {
    slug: '/saidabad-septic-tank-cleaning',
    areaName: 'Saidabad',
    title: 'Saidabad Septic Tank Cleaning',
    subtitle: 'Our Headquarters — Fastest Dispatch in Saidabad (500059)',
    description:
      'Located right in Singareni Colony, Saidabad, our vacuum tankers and jetting crew reach homes, apartments, and commercial establishments in Saidabad within minutes for complete sludge removal and drainage clearing.',
    landmarks: ['Singareni Colony', 'IS Sadan', 'Saidabad Main Road', 'Dhobighat', 'Madannapet', 'Champapet'],
  },
  {
    slug: '/singareni-colony-septic-tank-cleaning',
    areaName: 'Singareni Colony',
    title: 'Singareni Colony Septic Tank Cleaning',
    subtitle: 'Local Sanitation Specialists Based at 17-1-391/IP/4, Singareni Colony',
    description:
      'As your neighborhood sanitation partner in Singareni Colony, we offer immediate response for overflowing septic tanks, choked drainage lines, and scheduled apartment tank desludging.',
    landmarks: ['Singareni Colony Main Road', 'Saidabad', 'Saroornagar', 'IS Sadan X Roads'],
  },
  {
    slug: '/santosh-nagar-septic-tank-cleaning',
    areaName: 'Santosh Nagar',
    title: 'Santosh Nagar Septic Tank Cleaning',
    subtitle: 'Odor-Controlled Vacuum Cleaning & Jetting in Santosh Nagar',
    description:
      'Serving residential colonies, schools, hospitals, and commercial complexes across Santosh Nagar with modern vacuum tankers and high-pressure water jetting equipment.',
    landmarks: ['Santosh Nagar X Roads', 'Owaisi Hospital Area', 'Kanchanbagh', 'Midhani', 'IS Sadan'],
  },
  {
    slug: '/dilsukhnagar-septic-tank-cleaning',
    areaName: 'Dilsukhnagar',
    title: 'Dilsukhnagar Septic Tank Cleaning',
    subtitle: 'Rapid Septic, STP & Drainage Clearing in Dilsukhnagar',
    description:
      'Quick-dispatch septic tank cleaning, commercial STP maintenance, and blocked pipeline jetting for hostels, apartments, shops, and homes in Dilsukhnagar and surrounding colonies.',
    landmarks: ['Dilsukhnagar Metro', 'Chaitanyapuri', 'Moosarambagh', 'Gaddiannaram', 'P&T Colony'],
  },
  {
    slug: '/malakpet-septic-tank-cleaning',
    areaName: 'Malakpet',
    title: 'Malakpet Septic Tank Cleaning',
    subtitle: 'Hygienic Sludge Removal & Pipeline Jetting in Malakpet',
    description:
      'Reliable septic tank pumping, manhole desilting, and high-pressure drainage cleaning throughout Malakpet, Chaderghat, and Amberpet.',
    landmarks: ['Malakpet X Roads', 'Chaderghat', 'Asmangadh', 'Moosarambagh', 'Saleem Nagar'],
  },
  {
    slug: '/lb-nagar-septic-tank-cleaning',
    areaName: 'LB Nagar',
    title: 'LB Nagar Septic Tank Cleaning',
    subtitle: 'Complete Septic Tank & STP Solutions in LB Nagar',
    description:
      'Dedicated vacuum tanker and high-pressure jetting services for residential layouts, apartments, and commercial hubs in LB Nagar, Kothapet, and Nagole.',
    landmarks: ['LB Nagar Ring Road', 'Kothapet', 'Mansoorabad', 'Vanasthalipuram', 'Nagole'],
  },
];
