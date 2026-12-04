/**
 * Local "Construction Portfolio" media, used by the project stories on /work.
 * Originals live in public/media/Construction Portfolio; web copies in
 * public/media/portfolio as `<id>-800.jpg` / `<id>-1600.jpg` (long edge),
 * and videos as `<id>.mp4` + `<id>-poster.jpg`.
 */
export type Shot = { id: string; w: number; h: number; alt: string };
export type Clip = { id: string; w: number; h: number; alt: string; sound?: boolean };

const BASE = "/media/portfolio";
export const shotSrc = (s: Shot) => `${BASE}/${s.id}-1600.jpg`;
export const shotSrcset = (s: Shot) => `${BASE}/${s.id}-800.jpg 800w, ${BASE}/${s.id}-1600.jpg 1600w`;
export const clipSrc = (c: Clip) => `${BASE}/${c.id}.mp4`;
export const clipPoster = (c: Clip) => `${BASE}/${c.id}-poster.jpg`;

const s = (id: string, w: number, h: number, alt: string): Shot => ({ id, w, h, alt });

/* 01 — Waste hauler, new truck delivery day */
export const HAULER_FILM: Clip = { id: "captainhook-truck", w: 1920, h: 1080, alt: "Edit of a new roll-off truck and yellow dumpsters on an active site" };
export const HAULER = [
  s("20251220-captainhook-newtruck-32", 1600, 1067, "Roll-off truck with headlights on, yellow dumpster loaded, excavators behind"),
  s("20251220-captainhook-newtruck-17", 1067, 1600, "Yellow dumpster below a tower crane flying an American flag"),
  s("20251220-captainhook-newtruck-45", 1600, 900, "Roll-off truck tilting a yellow dumpster in front of scaffolding"),
  s("20251220-captainhook-newtruck-19", 1600, 900, "Yellow dumpster on gravel with an excavator working beyond"),
  s("20251220-captainhook-newtruck", 1600, 1000, "Wide view of a dumpster, tower crane and building frame"),
  s("20251220-captainhook-newtruck-20", 1600, 900, "Close view of a branded yellow dumpster beside a tracked excavator"),
];

/* 02 — Demolition day: one frame graded two ways, then the roll */
export const DEMO_COLOUR = s("20260617-6f4a9380-2", 1600, 900, "Excavator loading broken concrete onto a trailer, in colour");
export const DEMO_MONO = s("20260617-6f4a9380", 1600, 900, "The same excavator frame graded in black and white");
export const DEMO_ROLL = [
  s("20260617-6f4a9386", 1280, 1600, "Black-and-white excavator lifting concrete rubble"),
  s("20260617-6f4a9455", 1600, 900, "Two excavators working a rubble pile beside a semi trailer"),
  s("20260617-6f4a9473", 1600, 900, "Operator in a compact excavator with a larger machine behind"),
  s("20260617-6f4a9475", 1600, 1067, "Low angle of two excavators and an operator in hi-vis"),
  s("20260617-6f4a9479", 1600, 1067, "Excavator bucket raised over rubble, second machine in the foreground"),
];

/* Groundwork & concrete ticker */
export const GROUND = [
  s("6f4a3334", 1600, 900, "Black-and-white trench running toward an excavator"),
  s("6f4a3422", 1280, 1600, "Compact excavator dumping a bucket of soil"),
  s("sidewalk", 1067, 1600, "New concrete stairs and walkway with bollard lights"),
  s("6f4a8037", 1280, 1600, "Concrete mixer trucks lined up for a pour"),
  s("6f4a7527", 1067, 1600, "Excavator loading a dump truck under trees"),
  s("architectual-walls", 1280, 1600, "Board-formed concrete wall and stair rail from above"),
  s("6f4a8380-2", 1067, 1600, "Black-and-white concrete pump truck with boom raised"),
];

/* 03 — Residential builder, listing-ready finishes */
export const BUILDER_WALK: Clip = { id: "hbuilds-exterior-walk", w: 1600, h: 1080, alt: "Walk-through between new townhomes on a paver path" };
export const BUILDER_KITCHEN: Clip = { id: "hbuilds-kitchen-orbit", w: 1600, h: 1080, alt: "Slow orbit around a new kitchen" };
export const BUILDER = [
  s("20251210-hbuilds-seattle-21", 1600, 1067, "Paver walkway between two new townhomes with mint-green doors"),
  s("20251210-hbuilds-seattle-10", 1600, 1000, "Wood-tone kitchen with a blue refrigerator"),
  s("20251210-hbuilds-seattle-3", 1600, 900, "White kitchen with pendant lights and quartz counters"),
  s("20251210-hbuilds-seattle-3-2", 1600, 1000, "White shaker cabinets and a stainless range"),
  s("20251210-hbuilds-seattle-6", 1600, 900, "Kitchen sink under a window with matte black fixtures"),
];

/* 04 — Remodel, phase by phase */
export type Phase = { n: string; title: string; body: string; shots: { shot: Shot; span: string }[] };
export const REMODEL: Phase[] = [
  {
    n: "01",
    title: "Plans",
    body: "Detail shots of the drawings set the story up — useful for proposals and for showing how you work.",
    shots: [
      { shot: s("bw-plans-macro-2", 1600, 1000, "Macro of architectural plans in black and white"), span: "sm:col-span-3" },
      { shot: s("bw-plans-macro-3", 1600, 1000, "Macro of a wall section on printed plans"), span: "sm:col-span-3" },
    ],
  },
  {
    n: "02",
    title: "Tear-out",
    body: "Crews in PPE, doing the work. The images that make recruiting posts and safety culture real.",
    shots: [
      { shot: s("interiortearout-gif-2", 1600, 1000, "Worker in a respirator and ear defenders swinging a hammer at shelving"), span: "sm:col-span-6" },
      { shot: s("interiortearout-placement-98", 1600, 1067, "Two workers in hi-vis carrying lumber out of a gutted room"), span: "sm:col-span-3" },
      { shot: s("interiortearout-placement-141", 1600, 1067, "Two crew members reviewing plans at a basement doorway"), span: "sm:col-span-3" },
    ],
  },
  {
    n: "03",
    title: "Rough-in",
    body: "Plumbing and electrical before the walls close — a record owners and inspectors both value.",
    shots: [
      { shot: s("6f4a8779", 1600, 1280, "Plumbing rough-in with PEX lines and drain stack between studs"), span: "sm:col-span-3" },
      { shot: s("6f4a8838-5", 1600, 1067, "Copper stub-outs and drain lines along an open stud wall"), span: "sm:col-span-3" },
    ],
  },
  {
    n: "04",
    title: "Finished",
    body: "Clean, bright portfolio images of the result — inside and out.",
    shots: [
      { shot: s("6f4a8680", 1600, 1067, "Brick mid-century house with new landscaping and drainage"), span: "sm:col-span-4" },
      { shot: s("6f4a8672", 1067, 1600, "Brick house corner with a new gutter and gravel drainage"), span: "sm:col-span-2" },
      { shot: s("6f4a8589", 1067, 1600, "Finished basement hallway with wood floor"), span: "sm:col-span-2" },
      { shot: s("6f4a8546", 1600, 1067, "Finished basement hall with a wood slat stair wall"), span: "sm:col-span-4" },
    ],
  },
];

/* 05 — Roofing crew: two vertical on-camera pieces + the stills */
export const ROOF_CLIPS: Clip[] = [
  { id: "roofing-rep-ground", w: 720, h: 1280, alt: "Roofing company team member speaking to camera outside a brick house" },
  { id: "roofing-rep-roof", w: 720, h: 1280, alt: "Roofing company team member speaking to camera on a roof" },
];
export const ROOF = [
  s("pnw-platinum-roofing-12", 1600, 1067, "Roofer nailing shingles with a pneumatic nailer"),
  s("pnw-platinum-roofing-48", 1600, 900, "Stack of shingle bundles on a roof in late sun"),
  s("pnw-platinum-roofing-20", 1280, 1600, "Two roofers in harnesses working near the ridge"),
  s("pnw-platinum-roofing-4", 1600, 900, "Black-and-white silhouette of a roofer on a ridge line"),
  s("pnw-platinum-roofing-35", 1600, 1067, "Roofers laying shingles on a sunny pitch"),
  s("pnw-platinum-roofing-8", 1067, 1600, "Roofer at the peak of a green craftsman house"),
  s("pnw-platinum-roofing-14", 1600, 1067, "Roofer on new underlayment with a nail gun"),
  s("pnw-platinum-roofing-9", 1600, 900, "House with a roofer on top, sun flaring through trees"),
  s("pnw-platinum-roofing-5", 1600, 900, "Aerial of a row of houses with one roof mid-replacement"),
];

/* 06 — Fleet */
export const FLEET = [
  s("6f4a8788", 1600, 1067, "Plumbing van with side door open, tools racked inside"),
  s("6f4a8824", 1067, 1600, "Technician pulling gear from a plumbing van"),
  s("6f4a8863", 1600, 1067, "Work van parked in front of a modern house under construction"),
];

/* 07 — From above */
export const AERIAL_FILM: Clip = { id: "drone-excavator-topdown", w: 1920, h: 1080, alt: "Top-down drone video of an excavator working beside a house" };
export const AERIALS = [
  s("dji-20250602131946-0254-d", 900, 1600, "Black-and-white top-down drone shot of an excavator in a narrow yard"),
  s("dji-20250821083253-0006-d", 1600, 900, "Top-down aerial of a house surrounded by autumn trees"),
  s("dji-20260527152843-0077-d-1", 1600, 900, "Oblique aerial of a modern home on a hillside street"),
];

/* Photography page — waterfront demolition set (public/media/demo (n of 4).JPG) */
export const DEMO_SET = [
  s("demo-1", 1067, 1600, "Excavator cab and tracks beside a pile of broken concrete, marina behind"),
  s("demo-2", 1600, 1067, "Orange-boom excavator working a rubble pile at a waterfront site"),
  s("demo-3", 1600, 1067, "Operator in an excavator cab with concrete rubble and moored boats beyond"),
  s("demo-4", 1067, 1600, "Black-and-white excavator breaking concrete in a cloud of dust"),
];

/* Video page — POV clip from a camera on an excavator's thumb (public/media/theclaws.mp4) */
export const CLAWS_POV: Clip = { id: "claws-pov", w: 720, h: 1280, alt: "Point-of-view clip from an excavator thumb grabbing and breaking concrete" };
