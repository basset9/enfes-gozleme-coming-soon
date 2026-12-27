// Photos of the events themselves (not of Enfes), for the galleries on /trusted-by.
// All are from Wikimedia Commons under free licences, and each one shows its author and licence
// as those licences ask. Checked on Commons on Dec 27, 2026. The photos are shown from Commons
// itself, unchanged. Where no free photo of an event exists, a photo of its venue is used and
// marked "venue"; where there is neither, the gallery is left out and the Enfes photo stays.

export type EventPhoto = {
  /** Path on upload.wikimedia.org after /wikipedia/commons/, e.g. "c/ca/Entrance_to_Gluttony_2026.jpg". */
  path: string;
  /** Width of the original file, so small files are not asked for a bigger thumbnail. */
  width: number;
  author: string;
  license: "CC0" | "CC BY 4.0" | "CC BY-SA 2.0" | "CC BY-SA 3.0" | "CC BY-SA 4.0";
  /** What the photo shows, used as its alt text. */
  alt: string;
  /** True when the photo shows the venue, not the event. */
  venue?: boolean;
};

const LICENSE_URLS: Record<EventPhoto["license"], string> = {
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};

export function photoSrc(p: EventPhoto, size = 960) {
  const name = p.path.split("/").pop()!;
  if (p.width <= size) return `https://upload.wikimedia.org/wikipedia/commons/${p.path}`;
  return `https://thumb.wikimedia.org/wikipedia/commons/thumb/${p.path}/${size}px-${name}`;
}

export function photoPage(p: EventPhoto) {
  const name = decodeURIComponent(p.path.split("/").pop()!);
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(name.replace(/ /g, "_"))}`;
}

export function licenseUrl(p: EventPhoto) {
  return LICENSE_URLS[p.license];
}

const showground = (path: string, width: number, alt: string): EventPhoto => ({
  path,
  width,
  author: "Yu Chu Chin",
  license: "CC BY-SA 4.0",
  alt,
  venue: true,
});

/** Galleries by event name, as the names are written in trustedBy.ts. */
export const EVENT_PHOTOS: Record<string, EventPhoto[]> = {
  "Groovin’ the Moo": [
    showground("7/70/The_main_arena_at_the_Adelaide_Showground%2C_June_2026_%28DSCF8203%29.jpg", 7584, "The main arena at Adelaide Showground"),
    showground("8/87/Hamilton_Boulevard_at_the_Adelaide_Showground%2C_June_2026_%28DSCF8211%29.jpg", 7521, "Hamilton Boulevard at Adelaide Showground"),
  ],
  "RNB Fridays Live": [
    showground("1/1b/The_West_Crescent_at_the_Adelaide_Showground%2C_June_2026_%28DSCF8205%29.jpg", 7511, "The West Crescent at Adelaide Showground"),
    showground("d/d7/The_atrium_of_the_Adelaide_Showground%2C_June_2026_%28DSCF8206%29.jpg", 7443, "The atrium at Adelaide Showground"),
  ],
  "Santos Tour Down Under": [
    { path: "e/ec/2026_Tour_Down_Under_-_Tour_Village%2C_Victoria_Square%2C_Adelaide_01.jpg", width: 5712, author: "DaHuzyBru", license: "CC BY-SA 4.0", alt: "The Tour Down Under village in Victoria Square, Adelaide" },
    { path: "e/e2/2026_Tour_Down_Under_-_Tour_Village%2C_Victoria_Square%2C_Adelaide_02.jpg", width: 5712, author: "DaHuzyBru", license: "CC BY-SA 4.0", alt: "Crowds at the Tour Down Under village" },
    { path: "9/94/2026_Tour_Down_Under_-_Tour_Village%2C_Victoria_Square%2C_Adelaide_03.jpg", width: 4032, author: "DaHuzyBru", license: "CC BY-SA 4.0", alt: "Stalls at the Tour Down Under village" },
    { path: "d/da/2026_Tour_Down_Under_-_Tour_Village%2C_Victoria_Square%2C_Adelaide_05.jpg", width: 4032, author: "DaHuzyBru", license: "CC BY-SA 4.0", alt: "The Tour Down Under village in Victoria Square" },
  ],
  "Adelaide Fringe: Gluttony": [
    { path: "c/ca/Entrance_to_Gluttony_2026.jpg", width: 2616, author: "Laterthanyouthink", license: "CC0", alt: "The entrance to Gluttony at the Adelaide Fringe, 2026" },
    { path: "e/ed/Posters_at_Adelaide_Fringe_2026.jpg", width: 4000, author: "Laterthanyouthink", license: "CC0", alt: "Show posters at the Adelaide Fringe, 2026" },
    { path: "a/a0/Adelaide_Fringe_at_Rundle_Mall%2C_Adelaide_%28DSCF2305%29.jpg", width: 7407, author: "Yu Chu Chin", license: "CC BY-SA 4.0", alt: "Adelaide Fringe crowds in Rundle Mall" },
    { path: "2/2c/Rundlemallfringe2019.jpg", width: 4032, author: "Solarence", license: "CC BY-SA 4.0", alt: "Adelaide Fringe in Rundle Mall, 2019" },
  ],
  "Royal Adelaide Show": [
    { path: "7/7f/Sky_Flyer_XXL_At_The_Royal_Adelaide_Show.jpg", width: 2449, author: "Michael Coghlan", license: "CC BY-SA 4.0", alt: "The Sky Flyer ride at the Royal Adelaide Show, 2025" },
    { path: "0/0d/Welcome_to_the_Royal_Adelaide_Show.jpg", width: 1582, author: "Michael Coghlan", license: "CC BY-SA 2.0", alt: "The welcome sign at the Royal Adelaide Show" },
    { path: "9/97/Big_Bubble_Bump_ride_at_the_Royal_Adelaide_Show.jpg", width: 2576, author: "Michael Coghlan", license: "CC BY-SA 2.0", alt: "A ride at the Royal Adelaide Show" },
    { path: "4/4b/Ferris_Wheel_-_Royal_Adelaide_Show.jpg", width: 800, author: "cobber_cpd", license: "CC BY-SA 2.0", alt: "The Ferris wheel at night at the Royal Adelaide Show" },
  ],
  "Harvest Rock": [
    { path: "5/5a/Rymill_Park_in_Adelaide%2C_July_2026_%28028A8720%29.jpg", width: 6835, author: "Yu Chu Chin", license: "CC BY-SA 4.0", alt: "Rymill Park in Adelaide", venue: true },
    { path: "8/8e/Rymill_Park_in_Adelaide%2C_July_2026_%28028A8705%29.jpg", width: 6869, author: "Yu Chu Chin", license: "CC BY-SA 4.0", alt: "The lake in Rymill Park", venue: true },
  ],
  "Adelaide Strikers, WBBL Cricket": [
    { path: "b/b8/Adelaide_Oval_interior%2C_10_January_2026.jpg", width: 4032, author: "DaHuzyBru", license: "CC BY-SA 4.0", alt: "Adelaide Oval on a Strikers match day, January 2026" },
    { path: "4/4f/Adelaide_Strikers_merch_store_at_Adelaide_Oval%2C_10_January_2026.jpg", width: 4032, author: "DaHuzyBru", license: "CC BY-SA 4.0", alt: "The Adelaide Strikers store at Adelaide Oval" },
    { path: "3/39/Karen_Rolton_Oval_in_Adelaide%2C_May_2026_%28DSCF6670%29.jpg", width: 7606, author: "Yu Chu Chin", license: "CC BY-SA 4.0", alt: "Karen Rolton Oval, home of WBBL games in Adelaide", venue: true },
  ],
  WOMADelaide: [
    { path: "9/91/Under_a_Purple_Star_%2816716732879%29_%28cropped%29.jpg", width: 688, author: "Michael Coghlan", license: "CC BY-SA 2.0", alt: "WOMADelaide at night under purple lights" },
    { path: "d/d8/3_of_Artefactum_%2849843360036%29.jpg", width: 2592, author: "Michael Coghlan", license: "CC BY-SA 2.0", alt: "Street performers at WOMADelaide, 2020" },
    { path: "f/f0/Danielle%2C_Live_at_WOMADelaide.jpg", width: 447, author: "Australian Broadcasting Corporation / Hugo Hodge", license: "CC BY 4.0", alt: "A singer on stage at WOMADelaide" },
  ],
  "Science Alive": [
    showground("9/96/Goyder_Pavilion_at_the_Adelaide_Showground%2C_June_2026_%28DSCF8222%29.jpg", 6953, "Goyder Pavilion at Adelaide Showground"),
    showground("5/5e/Wayville_Pavilion_at_the_Adelaide_Showground%2C_June_2026_%28DSCF8217%29.jpg", 7386, "Wayville Pavilion at Adelaide Showground"),
  ],
  "Illuminate Adelaide: Supersonic": [
    { path: "9/9f/Illuminate_Adelaide_2025_-_01.jpg", width: 6960, author: "Yu Chu Chin", license: "CC BY-SA 4.0", alt: "Light shows at Illuminate Adelaide, 2025" },
    { path: "9/92/Illuminate_Adelaide_2025_-_02.jpg", width: 6960, author: "Yu Chu Chin", license: "CC BY-SA 4.0", alt: "Illuminate Adelaide at night, 2025" },
    { path: "e/eb/Illuminate_Adelaide_2025_-_03.jpg", width: 6960, author: "Yu Chu Chin", license: "CC BY-SA 4.0", alt: "Lights over the crowd at Illuminate Adelaide" },
    { path: "4/4d/Illuminate_Adelaide_2025_-_04.jpg", width: 6960, author: "Yu Chu Chin", license: "CC BY-SA 4.0", alt: "An Illuminate Adelaide light installation" },
  ],
  "LIV Golf Adelaide": [
    { path: "6/6f/LIV_Golf_Adelaide_patrons.jpg", width: 3106, author: "Western Shadow", license: "CC BY-SA 4.0", alt: "Crowds at LIV Golf Adelaide" },
    { path: "7/76/LIV_Adelaide_Banner.jpg", width: 2846, author: "Western Shadow", license: "CC BY-SA 4.0", alt: "The LIV Golf Adelaide banner" },
  ],
  "Adelaide 500": [
    { path: "6/6f/2025_Adelaide_Grand_Final_-_01.jpg", width: 6960, author: "Yu Chu Chin", license: "CC BY-SA 4.0", alt: "The Adelaide 500 event area, 2025" },
    { path: "3/3a/2025_Adelaide_Grand_Final_-_02.jpg", width: 6960, author: "Yu Chu Chin", license: "CC BY-SA 4.0", alt: "Crowds at the Adelaide 500, 2025" },
    { path: "d/d8/2025_Adelaide_Grand_Final_-_03.jpg", width: 6960, author: "Yu Chu Chin", license: "CC BY-SA 4.0", alt: "The Adelaide 500, 2025" },
  ],
  "Spin Off": [
    showground("a/aa/Ridley_Centre_at_the_Adelaide_Showground%2C_June_2026_%28DSCF8218%29.jpg", 7467, "Ridley Centre at Adelaide Showground"),
    showground("2/23/Duncan_Gallery_at_the_Adelaide_Showground%2C_June_2026_%28DSCF8216%29.jpg", 7298, "Duncan Gallery at Adelaide Showground"),
  ],
  "Adelaide International Kite Festival": [
    { path: "8/83/Adelaide_International_Kite_Festival_in_Semaphore%2C_Adelaide_%28DSCF4125%29.jpg", width: 7728, author: "Yu Chu Chin", license: "CC BY-SA 4.0", alt: "Kites over Semaphore beach" },
  ],
  "Lucky Dumpling Market": [
    { path: "9/98/Elder_Park%2C_Adelaide_In_June_2026_%28DSCF7421%29.jpg", width: 7442, author: "Yu Chu Chin", license: "CC BY-SA 4.0", alt: "Elder Park on the Adelaide Riverbank", venue: true },
  ],
  "A Day on the Green: Take That": [
    { path: "6/65/View_of_Barossa_Valley_from_Mengler_Hill_20230207.jpg", width: 8256, author: "DXR", license: "CC BY-SA 4.0", alt: "The Barossa Valley around Tanunda", venue: true },
  ],
  "Handpicked Festival": [
    { path: "c/c3/Langhorne_Creek_SA_5255%2C_Australia_-_panoramio.jpg", width: 6044, author: "Matthew Summerton", license: "CC BY-SA 3.0", alt: "Langhorne Creek wine country", venue: true },
  ],
  "Adelaide Medieval Festival": [
    { path: "6/6e/Bonython_Park_-_Adelaide.jpg", width: 3072, author: "Peripitus", license: "CC BY-SA 3.0", alt: "Bonython Park, home of the Adelaide Medieval Festival", venue: true },
  ],
  "Adelaide Eid Festival & Halal Fest": [
    showground("7/70/The_main_arena_at_the_Adelaide_Showground%2C_June_2026_%28DSCF8203%29.jpg", 7584, "Adelaide Showground, home of the Adelaide Eid Festival"),
  ],
  "Sea & Vines": [
    { path: "6/68/Winery_at_McLaren_Vale%28GN09201%29.jpg", width: 3264, author: "State Government Photographer", license: "CC0", alt: "A winery in McLaren Vale", venue: true },
  ],
  "Riverland Food & Wine Festival": [
    { path: "9/95/BerriFromScenicLookout.JPG", width: 3712, author: "Mattinbgn", license: "CC BY-SA 3.0", alt: "Berri and the Murray River from the lookout", venue: true },
  ],
  "Food Truck Carnivale": [
    { path: "6/61/Ladywood_Road_Towards_Civic_Park%2C_Modbury_North_20230821.jpg", width: 4032, author: "RegionVisitor90", license: "CC BY-SA 4.0", alt: "The way into Civic Park, Modbury, where Food Truck Carnivale is held", venue: true },
  ],
  "Semaphore Music Festival": [
    { path: "7/72/Semaphore_Jetty%2C_Adelaide_%28DSCF4231%29.jpg", width: 7485, author: "Yu Chu Chin", license: "CC BY-SA 4.0", alt: "Semaphore Jetty and beach", venue: true },
  ],
  "Hahndorf Christkindlmarkt": [
    { path: "d/da/Hahndorf_%28AU%29%2C_The_German_Pantry_--_2019_--_0683.jpg", width: 4168, author: "Dietmar Rabich", license: "CC BY-SA 4.0", alt: "The main street of Hahndorf", venue: true },
  ],
  "Vegan Festival Adelaide": [
    { path: "e/e2/Rundle_Park%2C_Adelaide%2C_4_November_2026_%28028A5267%29.jpg", width: 4800, author: "Yu Chu Chin", license: "CC BY-SA 4.0", alt: "Rundle Park / Kadlitpina in Adelaide", venue: true },
  ],
};
