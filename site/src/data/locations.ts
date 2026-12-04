/**
 * Service areas — drives /locations, /locations/[state], the footer
 * "Service areas" list, structured data and /llms.txt.
 *
 * To add a state: add an entry here plus a `locations.<slug>` photo slot in
 * src/data/media.ts. Keep copy factual — no unsourced statistics, and don't
 * claim past projects in a city unless they really happened.
 */
export type City = {
  name: string;
  /** County (or borough, in Alaska) the city sits in. */
  county: string;
  blurb: string;
};

export type ServiceState = {
  slug: string;
  name: string;
  /** USPS abbreviation. */
  abbr: string;
  /** Alaska uses boroughs, not counties. */
  countyLabel: "Counties" | "Boroughs";
  /** One-line summary for cards, meta descriptions and llms.txt. */
  summary: string;
  intro: string;
  /** Key in src/data/media.ts. */
  mediaSlot: string;
  cities: City[];
  counties: string[];
  faq: { q: string; a: string }[];
};

/** Shared FAQ answers, so every state page answers the same core questions. */
const deliveryFaq = {
  q: "How do we get the photos and video?",
  a: "Everything is delivered to a private, password-protected online gallery, organized by project and phase, with full-resolution downloads.",
};
const socialFaq = {
  q: "Can you also post the content to our social media?",
  a: "Yes, as an add-on to a photo or video package. We don’t offer social media management on its own — the shoot always comes first.",
};

export const STATES: ServiceState[] = [
  {
    slug: "washington",
    name: "Washington",
    abbr: "WA",
    countyLabel: "Counties",
    summary: "Construction photography and video across Washington — Seattle, Tacoma, Spokane and beyond.",
    intro:
      "From Puget Sound high-rise and multifamily work to civil and agricultural projects east of the Cascades, we document contractors’ projects in photo and video — progress, crews, equipment and finished work — and deliver it all to one private gallery.",
    mediaSlot: "locations.washington",
    cities: [
      { name: "Seattle", county: "King County", blurb: "Multifamily, commercial and tenant-improvement projects, captured phase by phase for owners and bids." },
      { name: "Bellevue & the Eastside", county: "King County", blurb: "Commercial and residential builds where finished-work photos sell the next project." },
      { name: "Tacoma", county: "Pierce County", blurb: "Industrial, port-side and residential projects, from site work to closeout." },
      { name: "Everett", county: "Snohomish County", blurb: "Commercial, residential and civil work documented for proposals and recruiting." },
      { name: "Bellingham", county: "Whatcom County", blurb: "Residential builders and trades in the north Sound, from foundation to finish." },
      { name: "Olympia", county: "Thurston County", blurb: "Public and private projects that need dated, organized progress records." },
      { name: "Vancouver", county: "Clark County", blurb: "Fast-growing residential and commercial work just across the river from Portland." },
      { name: "Spokane", county: "Spokane County", blurb: "Commercial, healthcare and infrastructure projects on the east side of the state." },
      { name: "Tri-Cities", county: "Benton & Franklin Counties", blurb: "Kennewick, Pasco and Richland — industrial, agricultural and commercial sites." },
      { name: "Yakima", county: "Yakima County", blurb: "Agricultural, commercial and civil projects across the valley." },
    ],
    counties: ["King", "Pierce", "Snohomish", "Kitsap", "Whatcom", "Skagit", "Thurston", "Clark", "Spokane", "Benton", "Franklin", "Yakima"],
    faq: [
      {
        q: "Do you work across all of Washington?",
        a: "Yes. We shoot on both sides of the Cascades — Puget Sound, the north Sound, Southwest Washington, Spokane, the Tri-Cities and Yakima. Tell us the site address and we’ll plan the visit around your schedule.",
      },
      deliveryFaq,
      socialFaq,
    ],
  },
  {
    slug: "oregon",
    name: "Oregon",
    abbr: "OR",
    countyLabel: "Counties",
    summary: "Construction photography and video across Oregon — Portland, Salem, Eugene, Bend and beyond.",
    intro:
      "From the Portland metro to the Willamette Valley and Central Oregon, we capture construction projects in photo and video — progress, crews, equipment and finished work — built for bids, recruiting and owner updates.",
    mediaSlot: "locations.oregon",
    cities: [
      { name: "Portland", county: "Multnomah County", blurb: "Commercial, multifamily and infill projects documented from groundbreaking to handover." },
      { name: "Beaverton & Hillsboro", county: "Washington County", blurb: "Commercial, industrial and residential builds on the west side of the metro." },
      { name: "Gresham", county: "Multnomah County", blurb: "Residential and commercial work on the east side of the metro." },
      { name: "Lake Oswego & Oregon City", county: "Clackamas County", blurb: "Custom homes, remodels and commercial projects south of Portland." },
      { name: "Salem", county: "Marion County", blurb: "Public, commercial and residential projects in the capital region." },
      { name: "Eugene & Springfield", county: "Lane County", blurb: "Commercial, residential and civil work in the southern Willamette Valley." },
      { name: "Corvallis", county: "Benton County", blurb: "Residential and institutional projects in the mid-valley." },
      { name: "Bend", county: "Deschutes County", blurb: "Custom homes and commercial builds in Central Oregon." },
      { name: "Medford", county: "Jackson County", blurb: "Residential, commercial and rebuild projects in Southern Oregon." },
    ],
    counties: ["Multnomah", "Washington", "Clackamas", "Marion", "Lane", "Benton", "Deschutes", "Jackson"],
    faq: [
      {
        q: "Do you travel to Central and Southern Oregon?",
        a: "Yes. Portland-metro and Willamette Valley shoots are the most common, and we schedule Bend, Medford and other trips in advance so one visit covers everything you need.",
      },
      deliveryFaq,
      socialFaq,
    ],
  },
  {
    slug: "idaho",
    name: "Idaho",
    abbr: "ID",
    countyLabel: "Counties",
    summary: "Construction photography and video across Idaho — Boise, Meridian, Nampa, Coeur d’Alene and beyond.",
    intro:
      "From the Treasure Valley to North Idaho and the eastern side of the state, we document contractors’ projects in photo and video — progress, crews, equipment and finished work — so your next proposal shows real work, not stock.",
    mediaSlot: "locations.idaho",
    cities: [
      { name: "Boise", county: "Ada County", blurb: "Commercial, multifamily and residential projects in the capital city." },
      { name: "Meridian", county: "Ada County", blurb: "Residential communities and commercial builds across the Treasure Valley." },
      { name: "Nampa & Caldwell", county: "Canyon County", blurb: "Residential, industrial and agricultural construction west of Boise." },
      { name: "Coeur d’Alene", county: "Kootenai County", blurb: "Custom homes, lakefront and commercial projects in North Idaho." },
      { name: "Idaho Falls", county: "Bonneville County", blurb: "Commercial, industrial and residential work in Eastern Idaho." },
      { name: "Pocatello", county: "Bannock County", blurb: "Public, commercial and residential projects in Southeast Idaho." },
      { name: "Twin Falls", county: "Twin Falls County", blurb: "Agricultural, industrial and commercial sites in the Magic Valley." },
    ],
    counties: ["Ada", "Canyon", "Kootenai", "Bonneville", "Bannock", "Twin Falls"],
    faq: [
      {
        q: "How do Idaho shoots work?",
        a: "We schedule Idaho visits in advance and plan a full shoot day — photo and video in one visit — so a single trip covers your bids, recruiting and owner updates.",
      },
      deliveryFaq,
      socialFaq,
    ],
  },
  {
    slug: "alaska",
    name: "Alaska",
    abbr: "AK",
    countyLabel: "Boroughs",
    summary: "Construction photography and video in Alaska — Anchorage, Fairbanks, Juneau, the Mat-Su and the Kenai Peninsula.",
    intro:
      "Alaska projects are built in short seasons and hard conditions — exactly the work worth putting on record. We travel for Alaska shoots and plan them around weather windows and your build schedule, capturing progress, crews, equipment and finished work in photo and video.",
    mediaSlot: "locations.alaska",
    cities: [
      { name: "Anchorage", county: "Municipality of Anchorage", blurb: "Commercial, healthcare, port and residential projects in the state’s largest city." },
      { name: "Wasilla & Palmer", county: "Matanuska-Susitna Borough", blurb: "Residential, commercial and road projects across the Mat-Su Valley." },
      { name: "Fairbanks", county: "Fairbanks North Star Borough", blurb: "Commercial, institutional and civil work in the Interior." },
      { name: "Juneau", county: "City and Borough of Juneau", blurb: "Public, waterfront and commercial projects in the capital." },
      { name: "Kenai & Soldotna", county: "Kenai Peninsula Borough", blurb: "Industrial, marine and residential projects on the Kenai Peninsula." },
      { name: "Ketchikan", county: "Ketchikan Gateway Borough", blurb: "Waterfront, marine and commercial construction in Southeast Alaska." },
    ],
    counties: ["Municipality of Anchorage", "Matanuska-Susitna", "Fairbanks North Star", "Juneau", "Kenai Peninsula", "Ketchikan Gateway"],
    faq: [
      {
        q: "Do you really travel to Alaska for shoots?",
        a: "Yes. Alaska shoots are planned trips: we line up the dates around your schedule and the weather, then capture as many phases or sites as possible in one visit.",
      },
      {
        q: "When should we book an Alaska shoot?",
        a: "As early as you can — ideally when the season’s schedule is set. Planning ahead lets us match the visit to the phases that matter most and the best light of the season.",
      },
      deliveryFaq,
    ],
  },
];

export const stateHref = (s: ServiceState) => `/locations/${s.slug}`;
