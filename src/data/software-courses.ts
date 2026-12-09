// The 13 single-software courses, the one source for everything the site says about them.
//
// Source: Techno Gurukul's own brochures and programme documents (TG Knowledge Base, 2026-12-09), cross-checked with the
// FINAL pricing dashboard. Every number and phrase below is stated there. Deliberately NOT here:
//   - fees, EMI plans and discounts: they live only inside each course's brochure PDF, behind the access gate (see
//     server/gated-content.ts), so a visitor sees them after leaving their details, never on the open site;
//   - the full lecture-by-lecture syllabus: the page shows each level's one-line summary, not the whole Word document;
//   - the bundle and master programmes (documents 14 to 58): not offered on the site;
//   - certificate wording, batch dates, timings, instructors: the brochures do not state them.
//
// Consumers: programs.ts (catalogue cards), course-details.ts (the course page), business-facts.ts (key facts, JSON-LD,
// llms.txt), server/gated-content.ts (brochure files), active-programs.ts (brochure button + lead interest).
// Adding a course = one entry here plus its PDF in /private-content; nothing else needs editing.

export type SoftwareCategorySlug = "design-and-video" | "3d-art-and-animation" | "game-engines-and-cinematics";

export interface SoftwareLevel {
  title: string;
  /** The brochure's own one-line description of the level. */
  summary: string;
}

export interface SoftwareProject {
  title: string;
  /** A few short deliverables, shown as chips. */
  points: string[];
}

export interface SoftwareCourse {
  slug: string;
  /** The name shown everywhere ("Download the {title} Brochure", cards, breadcrumbs). */
  title: string;
  categorySlug: SoftwareCategorySlug;
  /** A short topic line, shown above the description. */
  subtitle: string;
  description: string;
  /** Shown as written ("7 Months"), matching the other programs. */
  duration: string;
  /** Months as stated by the brochure. Fractions become a day count for the ISO duration. */
  months: number;
  /** "32 live lectures of 2 hours" or "122 live lessons, about 200 lecture hours". */
  sessions: string;
  /** What the course's top-level units are called: Digital courses use levels, the two game-engine courses stages. */
  unit: "Level" | "Stage";
  levels: SoftwareLevel[];
  projectCount: number;
  /** Lowercase, mid-sentence, e.g. "3 final projects". */
  projectsLabel: string;
  projects: SoftwareProject[];
  /** Short topic tags for the Programs filter. Kept to a small shared vocabulary so the filter stays usable. */
  tags: string[];
  tools: string[];
  /** "What you'll learn". */
  outcomes: string[];
  requirements: string[];
  /** The brochure's own trademark line (first sentence only). */
  trademark: string;
  /** The brochure PDF in /private-content. */
  brochureFile: string;
}

const lv = (title: string, summary: string): SoftwareLevel => ({ title, summary });
const pj = (title: string, ...points: string[]): SoftwareProject => ({ title, points });

export const SOFTWARE_CATEGORIES: { slug: SoftwareCategorySlug; name: string; description: string }[] = [
  {
    slug: "design-and-video",
    name: "Design & Video",
    description: "Single-software courses in Photoshop, Illustrator, Premiere Pro, After Effects and DaVinci Resolve, taught online or in person.",
  },
  {
    slug: "3d-art-and-animation",
    name: "3D Art & Animation",
    description: "Single-software courses in Maya, Blender, Substance 3D Painter and Marmoset Toolbag, taught online or in person.",
  },
  {
    slug: "game-engines-and-cinematics",
    name: "Game Engines & Cinematics",
    description: "Single-software courses in Unity and Unreal Engine for game development and cinematic environments, taught online or in person.",
  },
];

/** How every course runs, in the brochures' words: shown at the start of each course's description. */
export const SOFTWARE_HOW_IT_RUNS =
  "Lectures are live online. Each lecture covers a few related tools and ends with a guided demo, and the next day is a practice day for that lecture's assignment. After each stage comes a project that uses everything learnt so far. Choose Online or Offline: the lectures, assignments and projects are the same. Offline adds institute PCs for up to 3 hours of practice a day and in-person mentor sessions at the institute on Fridays and Saturdays.";

export const SOFTWARE_HOW_IT_RUNS_GAMES =
  "Lessons are live online. Each lesson covers a few related topics and ends with a guided demo, and the next day is a practice day for that lesson's assignment. After each stage comes a project that uses everything learnt so far. Choose Online or Offline: the lessons, assignments and projects are the same. Offline adds institute PCs for up to 3 hours of practice a day and in-person mentor sessions at the institute on Fridays and Saturdays.";

/** What every course includes, beyond its own length and projects. */
export const SOFTWARE_INCLUDES = [
  "Mentor review of every practice assignment",
  "Free Techno Gurukul LMS, YouTube lecture videos and a Discord community",
] as const;

const OFFLINE_PC = "Offline students practise on institute PCs for up to 3 hours a day.";

export const SOFTWARE_COURSES: SoftwareCourse[] = [
  // ---------------------------------------------------------------- Design & Video
  {
    slug: "adobe-photoshop-course-nashik",
    title: "Adobe Photoshop",
    categorySlug: "design-and-video",
    subtitle: "Design, photo editing & game art",
    description:
      "Learn Adobe Photoshop from your first layer to professional work: graphic design, photo editing, retouching, photo manipulation, matte painting and game art.",
    duration: "7 Months",
    months: 7,
    sessions: "29 live lectures of 2 hours",
    unit: "Level",
    projectCount: 3,
    projectsLabel: "3 final projects",
    tags: ["Graphic Design", "Photo Editing", "Game Art"],
    tools: ["Adobe Photoshop"],
    outcomes: [
      "Edit, cut out and retouch any photo to a professional finish",
      "Correct and grade colour like a photographer or film colourist",
      "Design posters, YouTube thumbnails, social posts and ads",
      "Create photo manipulations and movie-poster style key art",
      "Paint matte paintings and game environments",
      "Make textures, sprites, game UI and skyboxes for game engines",
      "Use Photoshop's AI tools the right way",
      "Leave with a portfolio of 3 finished projects",
    ],
    levels: [
      lv("Photoshop Foundations", "The workspace, layers, blending modes and a clean, non-destructive way of working."),
      lv("Selections & Masking", "Selection tools, the Pen Tool, masks and removing any background, even hair and glass."),
      lv("Colour Correction & Retouching", "Fixing and grading colour, removing objects, portrait retouching and photo restoration."),
      lv("Digital Painting & Design", "Painting with a graphics tablet, text effects, posters, thumbnails and ads."),
      lv("Compositing & Photo Manipulation", "Blending photos into believable scenes, matching light and building key art."),
      lv("Matte Painting", "Planning, painting and finishing a complete game or film environment."),
      lv("Game Art for the Engine", "Turning artwork into textures, sprites, game UI and skyboxes for game engines."),
      lv("AI, Speed & Portfolio", "Photoshop's AI tools, fast workflows, print and export, and your final portfolio."),
    ],
    projects: [
      pj("Photo Editing & Colour Pack", "Cut-outs", "Colour changes", "Retouching", "Restoration"),
      pj("Photo Manipulation Series", "Realistic composites", "A movie poster"),
      pj("Matte Painting & Game Environment", "Your own matte paintings", "A small game-ready environment kit"),
    ],
    requirements: [
      `A laptop or PC that can run Photoshop: 16 GB RAM or more, an SSD, a graphics card and a good monitor (Online students). ${OFFLINE_PC}`,
      "An Adobe Photoshop licence. It is not included in the fee, and you do not need to buy one at admission.",
      "A graphics tablet from the digital painting level (Level 4) onwards.",
    ],
    trademark: "Adobe and Photoshop are trademarks of Adobe; this course is not affiliated with or endorsed by Adobe.",
    brochureFile: "brochure-adobe-photoshop.pdf",
  },
  {
    slug: "adobe-illustrator-course-nashik",
    title: "Adobe Illustrator",
    categorySlug: "design-and-video",
    subtitle: "Vector art, logos & game UI",
    description:
      "Learn Adobe Illustrator from your first vector to complete 2D game art: logos, icons, game UI, characters, scenes and isometric worlds.",
    duration: "4 Months",
    months: 4,
    sessions: "20 live lectures of 2 hours",
    unit: "Level",
    projectCount: 3,
    projectsLabel: "3 final game projects",
    tags: ["Graphic Design", "Game Art"],
    tools: ["Adobe Illustrator"],
    outcomes: [
      "Draw clean vector art with the Pen tool, Shape Builder and Pathfinder",
      "Work with colour, gradients, effects and type",
      "Design logos, including a game logo",
      "Design complete game UI: screens, HUDs, buttons and icons",
      "Illustrate characters, props and game scenes",
      "Create isometric tiles, buildings and scenes",
      "Export art for game engines, print and social media",
      "Use Illustrator's AI tools and leave with a portfolio of 3 game projects",
    ],
    levels: [
      lv("Illustrator Foundations", "The workspace, vector vs raster, shapes, selection, transform and layers."),
      lv("Pen Tool & Shape Building", "Drawing and editing paths with the Pen tool, Shape Builder, Pathfinder and Image Trace."),
      lv("Colour, Effects & Type", "Colour, gradients and Recolor, the Appearance panel and effects, type and logo design."),
      lv("Game UI & Export", "Game UI components, buttons and icons, and exporting art for game engines."),
      lv("Brushes, Patterns & Illustration", "Brushes, patterns and symbols, gradient mesh and blends, characters and props."),
      lv("Scenes & Escape-Game Art", "Scene building, perspective and depth, and the art an escape game needs."),
      lv("Isometric Art", "The isometric grid, props, buildings and characters, modular tiles and scene assembly."),
      lv("AI, Print & Portfolio", "Illustrator's AI tools, working with other apps, print and marketing assets, and your portfolio."),
    ],
    projects: [
      pj("A Complete Match-3 Game UI", "Logo", "Screens and HUD", "Tile pieces", "Pop-ups and icons"),
      pj("An Escape Game (any theme)", "Scenes", "Clickable props", "Inventory and screens"),
      pj("An Isometric Game", "A modular tileset", "Buildings", "A character", "A finished scene with game UI"),
    ],
    requirements: [
      `A laptop or PC that can run Illustrator: 16 GB RAM, an SSD and a decent monitor (Online students). ${OFFLINE_PC}`,
      "An Adobe Illustrator licence. It is not included in the fee, and you do not need to buy one at admission.",
      "A graphics tablet is helpful for brushes and characters, but not required.",
    ],
    trademark: "Adobe and Illustrator are trademarks of Adobe; this course is not affiliated with or endorsed by Adobe.",
    brochureFile: "brochure-adobe-illustrator.pdf",
  },
  {
    slug: "adobe-premiere-pro-course-nashik",
    title: "Adobe Premiere Pro",
    categorySlug: "design-and-video",
    subtitle: "Video editing, sound, colour & motion graphics",
    description:
      "Learn Adobe Premiere Pro from your first cut to finished videos: YouTube and Reels, interviews and podcasts, trailers, ads and short documentaries.",
    duration: "7 Months",
    months: 7,
    sessions: "30 live lectures of 2 hours",
    unit: "Level",
    projectCount: 3,
    projectsLabel: "3 final projects",
    tags: ["Video Editing", "Colour Grading"],
    tools: ["Adobe Premiere Pro"],
    outcomes: [
      "Edit raw footage into a finished, well-paced video",
      "Cut YouTube videos, Shorts and Reels with strong hooks",
      "Edit interviews and podcasts, including multi-camera",
      "Clean up audio and mix dialogue, music and sound effects",
      "Create titles, lower thirds, motion graphics and captions",
      "Colour-correct and grade footage with Lumetri",
      "Edit trailers, promos and brand ads",
      "Export for every platform and leave with a portfolio of 3 projects",
    ],
    levels: [
      lv("Editing Foundations", "Video basics, the Premiere Pro interface, projects, media management, sequences and the timeline."),
      lv("Cutting & Storytelling", "Cutting and trimming fast, shot types, J-cuts and L-cuts, continuity and rhythm."),
      lv("Effects, Motion & Speed", "Transitions and effects, keyframes, reframing for vertical video, speed ramps and time remapping."),
      lv("Audio & Export", "Syncing and cleaning audio, the sound mix, and exporting for YouTube, Instagram and Shorts."),
      lv("Story, Interviews & Multi-Camera", "Story structure and the rough cut, interview and podcast editing, multi-camera editing, voiceover and sound design."),
      lv("Titles, Motion Graphics & Captions", "Typography, animated titles and Motion Graphics templates, captions and subtitles, masks and tracking."),
      lv("Colour & Green Screen", "Colour correction and grading with Lumetri, LUTs and looks, green screen and compositing."),
      lv("Professional Workflows", "Proxies and 4K, stabilisation, social media and cinematic editing, project management and the final mix."),
      lv("AI, Careers & Portfolio", "Premiere Pro's AI tools, editor careers, your showreel and portfolio, and Adobe exam practice."),
    ],
    projects: [
      pj("A Montage or Trailer", "30–60 seconds", "A travel or lifestyle edit, or a game trailer"),
      pj("An Interview or Podcast Video", "3–5 minutes", "Clean audio", "Animated titles and subtitles", "A colour grade"),
      pj("A Short Documentary or Brand Film", "2–3 minutes", "Plus a 30–60 second commercial in landscape and vertical"),
    ],
    requirements: [
      `A laptop or PC that can run Premiere Pro: 16 GB RAM (32 GB is better for 4K), a fast SSD, a graphics card and at least 500 GB of free space (Online students). ${OFFLINE_PC}`,
      "An Adobe Premiere Pro licence. It is not included in the fee, and you do not need to buy one at admission.",
      "Headphones for the audio lectures.",
    ],
    trademark: "Adobe and Premiere Pro are trademarks of Adobe; this course is not affiliated with or endorsed by Adobe.",
    brochureFile: "brochure-adobe-premiere-pro.pdf",
  },
  {
    slug: "adobe-after-effects-course-nashik",
    title: "Adobe After Effects",
    categorySlug: "design-and-video",
    subtitle: "Motion graphics, animation, VFX & compositing",
    description:
      "Learn Adobe After Effects from your first keyframe to finished work: logo animation, kinetic type, explainers, visual effects, title sequences and game effects.",
    duration: "7 Months",
    months: 7,
    sessions: "32 live lectures of 2 hours",
    unit: "Level",
    projectCount: 3,
    projectsLabel: "3 final projects",
    tags: ["Motion Graphics", "VFX", "Animation"],
    tools: ["Adobe After Effects"],
    outcomes: [
      "Animate logos, shapes and text with smooth, natural timing",
      "Create kinetic typography, titles and lower thirds",
      "Make explainers, infographics and looping social posts",
      "Use expressions and rigs to automate animation",
      "Key green screen, rotoscope, track and composite VFX shots",
      "Work with 3D layers, cameras, lights and particles",
      "Create game effects and UI animation for Unity and Unreal",
      "Export for every platform and leave with a portfolio of 3 projects",
    ],
    levels: [
      lv("Foundations & First Animation", "Video basics, the workspace, compositions, importing, layers and your first animation."),
      lv("Keyframes, Shapes & Rigs", "Keyframes and the Graph Editor, shape layers, parenting, nulls and pre-compositions."),
      lv("Text, Effects & Delivery", "Kinetic type, masks and mattes, effects, logo stings and loops, rendering and export."),
      lv("Design, Infographics & Templates", "Animation principles, storyboards, infographics, titles and Motion Graphics templates."),
      lv("Expressions & Character Animation", "Expressions, rigs and automation, and puppet tools for simple characters."),
      lv("Timing, Transitions & Sound", "Speed ramps, transitions, workflows with other Adobe apps, and audio-driven animation."),
      lv("VFX: Keying, Roto & Tracking", "Green screen and compositing, rotoscoping, motion tracking and stabilisation."),
      lv("3D, Particles & Game Effects", "3D layers, cameras and lights, 3D camera tracking, particles, sprites and flipbooks."),
      lv("Title Design & Finishing", "Trailer and title-sequence design, performance and finishing."),
      lv("AI, Careers & Portfolio", "AI tools, careers, your showreel and portfolio, and Adobe exam practice."),
    ],
    projects: [
      pj("A Logo & Brand Motion Pack", "Logo sting", "Looping social post", "Lower third", "Kinetic text reveal"),
      pj("An Explainer or a Game UI Pack", "A 60–90 second explainer with infographics and voiceover", "Or a game UI animation pack"),
      pj("A Title Sequence with VFX Shots", "30–45 seconds", "At least three VFX shots"),
    ],
    requirements: [
      `A laptop or PC that can run After Effects: 32 GB RAM (16 GB is a tight minimum), a fast NVMe SSD with spare space for the disk cache, and a graphics card (Online students). ${OFFLINE_PC}`,
      "An Adobe After Effects licence. It is not included in the fee, and you do not need to buy one at admission.",
    ],
    trademark: "Adobe and After Effects are trademarks of Adobe; this course is not affiliated with or endorsed by Adobe.",
    brochureFile: "brochure-adobe-after-effects.pdf",
  },
  {
    slug: "davinci-resolve-course-nashik",
    title: "DaVinci Resolve",
    categorySlug: "design-and-video",
    subtitle: "Editing, colour grading, sound & VFX",
    description:
      "Learn DaVinci Resolve from your first cut to a finished film: editing, colour grading, sound mixing, motion graphics and visual effects in one app.",
    duration: "3 Months",
    months: 3,
    sessions: "40 live lectures of 2 hours",
    unit: "Level",
    projectCount: 3,
    projectsLabel: "3 final projects",
    tags: ["Video Editing", "Colour Grading", "VFX"],
    tools: ["DaVinci Resolve", "Fusion", "Fairlight"],
    outcomes: [
      "Edit on the Cut and Edit pages, from rough cut to fine cut",
      "Make YouTube videos and vertical shorts with captions",
      "Colour-correct and grade footage, including log and RAW",
      "Build node-based grades and creative looks",
      "Clean, repair and mix sound on Fairlight",
      "Create titles, motion graphics and VFX in Fusion",
      "Make game effects as flipbooks for Unity and Unreal",
      "Export for every platform and leave with a portfolio of 3 projects",
    ],
    levels: [
      lv("Foundations & Editing", "Post-production basics, media, the Cut and Edit pages, trimming and pace."),
      lv("Audio, Effects & Delivery", "Audio, speed and effects, titles, multicam, captions, short-form and delivery."),
      lv("Colour Fundamentals", "Scopes, primary correction, colour management, log, LUTs and secondaries."),
      lv("Advanced Colour Grading", "Color Warper and HDR tools, nodes, groups and RAW, and creative looks."),
      lv("Sound on Fairlight", "Dialogue repair, sound design, voice-over, ADR and mixing."),
      lv("Story & Professional Workflows", "Documentary editing, reframing, conform, round trips and the Photo page."),
      lv("Fusion: Titles & Motion Graphics", "Node compositing, Text+ titles, motion graphics and infographics."),
      lv("Fusion VFX & Game Effects", "Keying, roto, tracking, clean-up, Fusion 3D, particles and game effects."),
      lv("Trailers & Finishing", "Trailers and title sequences, performance, delivery specs and QC."),
      lv("AI, Careers & Portfolio", "AI tools, careers, showreel, portfolio and Blackmagic exam practice."),
    ],
    projects: [
      pj("A Short-Form & YouTube Edit Pack", "A 60–90 second YouTube video", "Three vertical shorts"),
      pj("A Graded & Mixed Short Film", "A 2–3 minute documentary scene, music video or brand film"),
      pj("A Trailer, Motion Package or VFX Piece", "30–60 seconds"),
    ],
    requirements: [
      `A laptop or PC that can run DaVinci Resolve: 16 GB RAM (32 GB for Fusion and 4K), a 4 GB graphics card and a fast NVMe SSD (Online students). ${OFFLINE_PC}`,
      "DaVinci Resolve is free. Most of the course uses the free version.",
      "Headphones, and for colour work the most accurate monitor you can afford.",
    ],
    trademark: "DaVinci Resolve, Fairlight and Fusion are trademarks of Blackmagic Design; this course is not affiliated with or endorsed by Blackmagic Design.",
    brochureFile: "brochure-davinci-resolve.pdf",
  },

  // ---------------------------------------------------------------- 3D Art & Animation
  {
    slug: "autodesk-maya-course-nashik",
    title: "Autodesk Maya",
    categorySlug: "3d-art-and-animation",
    subtitle: "Modelling, characters, rigging & animation",
    description:
      "Learn Autodesk Maya from your first polygon to a finished animated shot: modelling, UVs, characters, rigging and animation for games, film and animation.",
    duration: "9 Months",
    months: 9,
    sessions: "120 live lectures of 2 hours",
    unit: "Level",
    projectCount: 4,
    projectsLabel: "4 final projects",
    tags: ["3D Modelling", "Animation"],
    tools: ["Autodesk Maya"],
    outcomes: [
      "Set up Maya and work in it like a professional",
      "Model hard-surface props with clean topology",
      "Unwrap UVs, retopologise and optimise models for games",
      "Model full characters and realistic human faces",
      "Rig and skin characters, with IK/FK and face rigs",
      "Animate walks, runs, body mechanics, acting and lip sync",
      "Use mocap, dynamics and effects tools (introductions)",
      "Export to Substance and game engines, and leave with a portfolio of 4 projects",
    ],
    levels: [
      lv("Maya Interface & Setup", "The 3D pipeline, the interface, hotkeys, preferences and projects."),
      lv("3D Foundations & Polygon Modelling", "3D maths and units, polygons, Edit Mesh tools, bevels and blockout."),
      lv("Hard-Surface, Subdivision & NURBS", "Hard-surface detail, subdivision, NURBS, sculpting and modular kits."),
      lv("UVs, Retopology & Optimisation", "UVs and UDIMs, polygon budgets, LODs, retopology and baking prep."),
      lv("Character & Face Modelling", "Anatomy, full-body modelling, the human face, sculpting and game hair."),
      lv("Rigging & Skinning", "Joints, IK/FK, controls, skinning, blend shapes, biped and face rigs."),
      lv("Animation & Body Mechanics", "The Graph Editor, animation principles, blocking, walks and runs."),
      lv("Acting, Cameras, Mocap & Effects", "Acting, lip sync, cameras, mocap, dynamics, XGen, Bifrost and MASH."),
      lv("Pipeline, Scripting & Careers", "Game export, Arnold, the engine pipeline, Python and your portfolio."),
    ],
    projects: [
      pj("A Game-Ready Hard-Surface Prop", "A sci-fi crate, machine, drone or weapon", "UV-ed and bake-ready"),
      pj("A Game-Ready Character Head", "A human head from sculpt to an expression-ready low-poly model"),
      pj("A Rigged Character Ready to Animate", "A full biped rig with IK/FK", "A face rig", "Clean skinning"),
      pj("A Short Animated Shot", "10–15 seconds with a camera", "From reference and blocking to polish"),
    ],
    requirements: [
      `A Windows 11 PC with 32 GB RAM, an NVIDIA RTX card (8 GB VRAM) and a fast SSD (Online students). ${OFFLINE_PC}`,
      "An Autodesk Maya licence. It is not included in the fee; eligible students can get free educational access from Autodesk.",
      "A graphics tablet and headphones.",
    ],
    trademark: "Autodesk and Maya are trademarks of Autodesk; this course is not affiliated with or endorsed by Autodesk.",
    brochureFile: "brochure-autodesk-maya.pdf",
  },
  {
    slug: "blender-course-nashik",
    title: "Blender",
    categorySlug: "3d-art-and-animation",
    subtitle: "Modelling, sculpting, rigging, animation & rendering",
    description:
      "Learn Blender from your first model to a finished, rendered shot: modelling, Geometry Nodes, sculpting, rigging, animation and rendering for games, film and animation.",
    duration: "9 Months",
    months: 9,
    sessions: "120 live lectures of 2 hours",
    unit: "Level",
    projectCount: 4,
    projectsLabel: "4 final projects",
    tags: ["3D Modelling", "Animation", "Rendering"],
    tools: ["Blender"],
    outcomes: [
      "Set up Blender and work in it like a professional",
      "Model hard-surface props with modifiers and booleans",
      "Build procedural models with Geometry Nodes",
      "Sculpt heads and bodies, then retopologise them",
      "Unwrap UVs, bake maps and hand off to Substance Painter",
      "Create materials, light scenes and render in Eevee and Cycles",
      "Rig characters and animate walks, runs, acting and lip sync",
      "Render and composite a finished shot, and leave with a portfolio of 4 projects",
    ],
    levels: [
      lv("Blender Interface & Setup", "The 3D pipeline, the interface, preferences, files and customising Blender."),
      lv("3D Foundations & Modelling", "3D maths and units, mesh editing, symmetry, precision modelling and normals."),
      lv("Hard-Surface & Geometry Nodes", "The modifier stack, booleans, hard-surface design, curves and Geometry Nodes."),
      lv("Sculpting, Anatomy & Retopology", "Sculpting tools, anatomy, the human head, topology, retopology and LODs."),
      lv("UVs, Baking, Materials & Rendering", "UVs and UDIMs, baking, Painter and Marmoset hand-offs, shaders, Eevee and Cycles."),
      lv("Rigging & Skinning", "Armatures, constraints, IK/FK, weight painting, Rigify, shape keys and face rigs."),
      lv("Animation & Body Mechanics", "The Graph Editor, animation principles, body mechanics, cycles, acting and lip sync."),
      lv("Scene Production & Effects", "Procedural animation, cameras, lighting, the Compositor, physics, hair and Grease Pencil."),
      lv("Scripting, Pipeline & Careers", "Python and add-ons, asset libraries, the engine pipeline and your portfolio."),
    ],
    projects: [
      pj("A Hard-Surface Prop", "Built from reference", "One procedural Geometry Nodes element", "A turntable"),
      pj("A Game-Ready Organic Asset", "A head or creature bust", "Sculpt, retopology, UVs, bake, textures and render"),
      pj("A Rigged & Tested Character", "A full rig with IK/FK", "Weights", "Facial shapes", "A test sheet"),
      pj("An Animated & Rendered Shot", "10–15 seconds", "Camera, lighting and a render", "A short composite"),
    ],
    requirements: [
      `A laptop or PC with 32 GB RAM and an RTX-class graphics card with 8 GB VRAM (Online students). ${OFFLINE_PC}`,
      "Blender is free, so there is nothing to license.",
      "A graphics tablet for sculpting.",
    ],
    trademark: "Blender is a trademark of the Blender Foundation; this course is not affiliated with or endorsed by the Blender Foundation.",
    brochureFile: "brochure-blender.pdf",
  },
  {
    slug: "substance-3d-painter-course-nashik",
    title: "Substance 3D Painter",
    categorySlug: "3d-art-and-animation",
    subtitle: "PBR texturing, baking & smart materials",
    description:
      "Learn Substance 3D Painter from your first layer to a finished hero asset: PBR materials, baking, smart materials, hard-surface and character texturing.",
    duration: "3 Months",
    months: 3,
    sessions: "32 live lectures of 2 hours",
    unit: "Level",
    projectCount: 4,
    projectsLabel: "4 final projects",
    tags: ["Texturing", "Game Art"],
    tools: ["Substance 3D Painter"],
    outcomes: [
      "Understand PBR and how real materials are built",
      "Work with layers, masks, brushes and projection",
      "Bake clean mesh maps from high to low poly",
      "Use generators, filters and smart materials",
      "Texture hard-surface props with believable wear",
      "Texture characters, skin, fabric and stylised assets",
      "Work with UDIMs and multiple texture sets",
      "Export for Maya, Marmoset and game engines, and leave with a portfolio of 4 projects",
    ],
    levels: [
      lv("PBR & Painter Basics", "PBR theory, the interface, project set-up, meshes, texture sets and channels."),
      lv("Layers, Masks & Painting", "Fill and paint layers, masks, brushes, alphas, stencils and projection."),
      lv("Baking", "Mesh maps, high-to-low set-up, the cage, skew and re-baking."),
      lv("Procedural Texturing & Smart Materials", "Filters, generators, anchor points, smart materials and hard-surface wear."),
      lv("Organic, Character & UDIM Texturing", "Skin, fabric and leather, Polygon Fill, UDIMs, texture sets and performance."),
      lv("Stylised Texturing & Libraries", "Hand-painted texturing, stencils, decals, text and custom libraries."),
      lv("Export & Hand-offs", "Export templates, colour management, and hand-offs to Maya, Marmoset and engines."),
      lv("Automation & Quality Checks", "Python, the Substance ecosystem, texture QA and seams."),
      lv("Portfolio & Careers", "Portfolio breakdowns, production hand-off, careers and exam practice."),
    ],
    projects: [
      pj("A Material Swatch & PBR Study", "Six distinct materials on a test mesh", "A channel explanation sheet"),
      pj("A Textured Hard-Surface Prop", "A clean bake", "Wear and roughness variation", "Labels and usage marks"),
      pj("A Character or Stylised Asset", "An organic, character or hand-painted asset", "A breakdown of the choices"),
      pj("A Final Hero Asset", "A high and low poly asset", "A finished, hand-off-ready texture set"),
    ],
    requirements: [
      `A laptop or PC with 16 to 32 GB RAM and a graphics card with 8 to 16 GB VRAM (Online students). ${OFFLINE_PC}`,
      "A Substance 3D Painter licence. It is not included in the fee.",
    ],
    trademark: "Adobe and Substance 3D Painter are trademarks of Adobe; this course is not affiliated with or endorsed by Adobe.",
    brochureFile: "brochure-substance-3d-painter.pdf",
  },
  {
    slug: "marmoset-toolbag-course-nashik",
    title: "Marmoset Toolbag",
    categorySlug: "3d-art-and-animation",
    subtitle: "Lighting, baking, rendering & presentation",
    description:
      "Light, bake and present your 3D work in Marmoset Toolbag: materials, lighting, baking, turntables and portfolio renders.",
    duration: "1.8 Months",
    months: 1.8,
    sessions: "12 live lectures of 2 hours",
    unit: "Level",
    projectCount: 3,
    projectsLabel: "3 final projects",
    tags: ["Rendering", "Texturing"],
    tools: ["Marmoset Toolbag"],
    outcomes: [
      "Set up scenes and import assets from Maya, Blender and Painter",
      "Set up materials and texture maps",
      "Light scenes with HDRIs, sky and studio lights",
      "Frame renders with cameras and depth of field",
      "Bake clean maps from high to low poly",
      "Add decals and texture inside Toolbag",
      "Make turntables and animated presentations",
      "Deliver Marmoset Viewer scenes, and leave with a portfolio of 3 projects",
    ],
    levels: [
      lv("Toolbag Basics & Materials", "The Toolbag 5 workspace, scene set-up, importing, materials and texture maps."),
      lv("Lighting, Cameras & Rendering", "HDRI, sky and studio lights, cameras, composition, renderers and output."),
      lv("Baking", "Bake groups, high and low meshes, the cage, map types, checks and the Painter hand-off."),
      lv("Texturing, Animation & Delivery", "Toolbag texturing, decals, turntables, the sequencer and Marmoset Viewer."),
    ],
    projects: [
      pj("A Lit Hero Asset", "A textured prop with materials, lighting and cameras", "Three renders"),
      pj("A Baked Asset", "A high-poly baked onto a low-poly", "A clean cage and checked maps"),
      pj("A Final Presentation Scene", "A textured asset with decals", "A turntable", "A Marmoset Viewer link"),
    ],
    requirements: [
      `A Windows PC with a discrete graphics card (an RTX card is much faster) and 16 GB RAM or more (Online students). ${OFFLINE_PC}`,
      "Marmoset Toolbag: a licence, or a trial or educational licence. It is not included in the fee.",
      "Your 3D assets from the Blender and Substance 3D Painter courses, or the supplied asset set.",
    ],
    trademark: "Marmoset and Toolbag are trademarks of Marmoset LLC; this course is not affiliated with or endorsed by Marmoset.",
    brochureFile: "brochure-marmoset-toolbag.pdf",
  },

  // ---------------------------------------------------------------- Game Engines & Cinematics
  {
    slug: "unity-game-development-course-nashik",
    title: "Unity Game Development",
    categorySlug: "game-engines-and-cinematics",
    subtitle: "C#, 2D, 3D & game design",
    description:
      "Build real games in Unity 6 and C#: a 2D platformer, a top-down shooter, a 3D action game and your own final game.",
    duration: "12 Months",
    months: 12,
    sessions: "122 live lessons, about 200 lecture hours",
    unit: "Stage",
    projectCount: 4,
    projectsLabel: "4 game projects",
    tags: ["Game Development", "Unity"],
    tools: ["Unity 6", "C#", "Git and GitHub"],
    outcomes: [
      "Write C# and use version control with Git and GitHub",
      "Build 2D games with tilesets, physics, animation and UI",
      "Make a top-down shooter with waves, pickups, a shop and upgrades",
      "Build 3D levels with lighting, environments, VFX and audio",
      "Create characters with animation, AI enemies and weapons",
      "Design levels, puzzles, objectives and cutscenes",
      "See what else Unity can do: multiplayer, mobile, VR and AR",
      "Plan, build and present your own game on demo day",
    ],
    levels: [
      lv("Foundations: Unity, C# & Your First Game", "Accounts and Git, the editor, movement, animation, collisions, UI and game over."),
      lv("2D Side-Scroller", "A complete 2D platformer: tilesets, enemies, collectibles, levels and polish."),
      lv("Top-Down Roguelike Wave Shooter", "Waves of enemies, random pickups, an in-map shop and boost cards."),
      lv("Unity 3D: Art, Worlds & Characters", "3D foundations, assets, environments, graphics, VFX, audio and character animation."),
      lv("3D Games: Survival & Stealth", "A third-person zombie survival game and a first-person stealth game."),
      lv("Advanced Showcase", "Procedural generation, multiplayer, mobile, VR and AR, game design and publishing."),
    ],
    projects: [
      pj("Your Own 2D Platformer Level", "A playable level from a brief", "Reviewed through your GitHub commits"),
      pj("Your Own Top-Down Game", "A code review", "A Git history check"),
      pj("A Complete 3D Level", "A small level with a character, weapons and enemies", "AI and an objective"),
      pj("Your Own Game", "Game design document", "Vertical slice", "Production and playtesting", "Demo day"),
    ],
    requirements: [
      `A laptop or PC with 16 GB RAM, an SSD with 50 GB free, a quad-core processor and, for the 3D section, a dedicated graphics card (GTX 1650 class or better) (Online students). ${OFFLINE_PC}`,
      "Unity 6 is free.",
    ],
    trademark: "Unity is a trademark of Unity Technologies; this course is not affiliated with or endorsed by Unity Technologies.",
    brochureFile: "brochure-unity-game-development.pdf",
  },
  {
    slug: "unreal-engine-game-development-course-nashik",
    title: "Unreal Engine Game Development",
    categorySlug: "game-engines-and-cinematics",
    subtitle: "Blueprint, C++, AI & open worlds",
    description:
      "Build games in Unreal Engine 5.8 with Blueprint, then C++: a 2D side-scroller, an endless runner, a third-person shooter and an open world.",
    duration: "12 Months",
    months: 12,
    sessions: "149 live lessons, about 293 lecture hours",
    unit: "Stage",
    projectCount: 5,
    projectsLabel: "5 game projects",
    tags: ["Game Development", "Unreal Engine"],
    tools: ["Unreal Engine 5.8", "Blueprint", "C++"],
    outcomes: [
      "Build gameplay with Blueprint visual scripting",
      "Make 2D, endless-runner and third-person shooter games",
      "Create environments with materials, Nanite and Lumen lighting",
      "Animate characters and build cinematics",
      "Program AI enemies, combat, physics and destruction",
      "Add VFX with Niagara, audio, UI and game systems",
      "Build open worlds with procedural tools, then optimise and package",
      "Write C++ and rebuild a full game in Unreal C++",
    ],
    levels: [
      lv("Foundations", "The editor, actors, Blueprint basics, debugging and a mini Collect-and-Escape level."),
      lv("Paper2D Side-Scroller", "Sprites, flipbooks, tile maps, enemies and a complete 2D game."),
      lv("Endless Runner in Blueprint", "Lanes, obstacles, procedural tiles, pickups, scoring and packaging."),
      lv("Third-Person Shooter in Blueprint", "Weapons, enemies, AI, UI and a complete third-person shooter."),
      lv("Worlds, Animation, AI & Combat", "Materials, Nanite, Lumen, landscapes, characters, Sequencer, AI, combat and physics."),
      lv("Effects, Systems & Open Worlds", "Niagara, MetaSounds, gameplay systems, UI, open worlds, PCG, optimisation and release."),
      lv("C++ & the Runner in C++", "C++ from zero, Unreal C++, and the endless runner rebuilt in C++."),
      lv("Optional C++ Shooter", "A shooter in C++, taught if time permits."),
    ],
    projects: [
      pj("Your Own 2D Level", "Your own 2D level with one new mechanic"),
      pj("A Runner Variant", "A new theme", "One new obstacle type"),
      pj("A Shooter Variant", "A new weapon", "One new enemy"),
      pj("Part 1 Capstone", "Pitch, build and present a complete Blueprint game or environment"),
      pj("Part 2 Final Project", "Extend the C++ runner with a new feature and present it"),
    ],
    requirements: [
      `A laptop or PC with 32 GB RAM, an SSD with 150 GB free, an 8-core processor and an RTX 3060 class graphics card or better (Online students). ${OFFLINE_PC}`,
      "Unreal Engine 5.8 is free. Visual Studio is installed in Part 2 (C++).",
    ],
    trademark: "Unreal and Unreal Engine are trademarks of Epic Games; this course is not affiliated with or endorsed by Epic Games.",
    brochureFile: "brochure-unreal-engine-game-development.pdf",
  },
  {
    slug: "unity-cinematics-and-environments-course-nashik",
    title: "Unity Cinematics & Environments",
    categorySlug: "game-engines-and-cinematics",
    subtitle: "Environments, lighting, Timeline & Cinemachine, with no code",
    description:
      "Build worlds and film them in Unity 6, with no code: terrain, lighting, Timeline, Cinemachine and effects.",
    duration: "5 Months",
    months: 5,
    sessions: "36 live lectures of 2 hours",
    unit: "Level",
    projectCount: 3,
    projectsLabel: "3 final projects",
    tags: ["Cinematics", "Unity"],
    tools: ["Unity 6", "Cinemachine", "Timeline", "Shader Graph", "VFX Graph"],
    outcomes: [
      "Set up scenes, prefabs, materials and lighting in URP",
      "Sculpt and paint terrain, and dress it with trees and grass",
      "Greybox and build with modular kits, roads and rivers",
      "Create water, skies, fog and colour-graded moods",
      "Film scenes with Timeline and Cinemachine cameras",
      "Animate characters and add dialogue, music and sound",
      "Make effects with Shader Graph, particles and VFX Graph",
      "Export a finished cinematic and a portfolio sheet",
    ],
    levels: [
      lv("Unity for Artists", "The editor, prefabs, URP materials, lighting, cameras and delivery."),
      lv("Terrain, Vegetation & Greyboxing", "Terrain sculpting, trees and grass, ProBuilder, modular kits, roads and rivers."),
      lv("Water, Skies, Atmosphere & Performance", "Water, skies, fog and god rays, colour grading, baking and LODs."),
      lv("Cinematography, Timeline & Cinemachine", "Shot sizes, Timeline, virtual cameras, camera moves, animation and look-at."),
      lv("Sound, Lens Effects & Export", "Dialogue and audio, signals, depth of field, cutscene structure and Recorder."),
      lv("Shader Graph, Particles & VFX Graph", "Dissolve and glow shaders, water and foliage, smoke, fire and magic effects."),
      lv("Final Film & Portfolio", "Planning, editing and finishing the final cinematic, and your showreel."),
    ],
    projects: [
      pj("Environment Diorama", "A lit, post-processed environment", "Terrain, ProBuilder and supplied assets"),
      pj("Cinematic Cutscene", "45–60 seconds", "Built with Timeline and Cinemachine"),
      pj("Cinematic Showreel Piece", "Environment, camera work, effects and sound in one short cinematic"),
    ],
    requirements: [
      `A laptop or PC with 16 GB RAM, an SSD with 50 GB free and a dedicated graphics card (Online students). ${OFFLINE_PC}`,
      "Unity 6 is free. The course uses the Universal Render Pipeline.",
    ],
    trademark: "Unity is a trademark of Unity Technologies; this course is not affiliated with or endorsed by Unity Technologies.",
    brochureFile: "brochure-unity-cinematics-and-environments.pdf",
  },
  {
    slug: "unreal-cinematics-and-environments-course-nashik",
    title: "Unreal Cinematics & Environments",
    categorySlug: "game-engines-and-cinematics",
    subtitle: "Landscape, Lumen, Sequencer, MetaHuman & virtual production",
    description:
      "Build cinematic worlds in Unreal Engine 5.8, with almost no code: Landscape, Lumen, Sequencer, MetaHuman, Niagara and virtual production.",
    duration: "6 Months",
    months: 6,
    sessions: "42 live lectures of 2 hours",
    unit: "Level",
    projectCount: 3,
    projectsLabel: "3 final projects",
    tags: ["Cinematics", "Unreal Engine"],
    tools: ["Unreal Engine 5.8", "Sequencer", "MetaHuman", "Niagara"],
    outcomes: [
      "Build scenes with Nanite meshes, materials and Lumen lighting",
      "Sculpt landscapes and scatter forests with PCG",
      "Create water, skies, clouds, fog and large worlds",
      "Shoot scenes with Sequencer and cine cameras",
      "Animate MetaHuman characters, faces and lip sync",
      "Render with Movie Render Queue and grade the result",
      "Make effects with Niagara and advanced materials",
      "Understand virtual production, LED volumes and virtual cameras",
    ],
    levels: [
      lv("Unreal for Artists", "The editor, Nanite, materials, Lumen, post process, Fab and Megascans, packaging."),
      lv("Landscape, Foliage & PCG", "Landscape sculpting and materials, foliage, PCG scattering and modular kits."),
      lv("Water, Sky & Large Worlds", "Water, sky and clouds, fog and mood, World Partition and performance."),
      lv("Sequencer & Cine Cameras", "Cinematography, Sequencer, cine cameras, rails, cranes and camera cuts."),
      lv("Characters & MetaHuman", "Retargeting, Control Rig, MetaHuman characters, facial animation and lip sync."),
      lv("Sound, Rendering & Finishing", "Audio, master sequences, Movie Render Queue, path tracing and colour."),
      lv("Niagara, Materials & Triggers", "Niagara effects, advanced materials, Blueprint triggers, decals and polish."),
      lv("Virtual Production", "LED volumes, Live Link, virtual cameras, compositing and green screen."),
      lv("Final Film & Portfolio", "Finishing the final film, your showreel and portfolio."),
    ],
    projects: [
      pj("Cinematic Environment", "A lit environment", "Landscape, Megascans and Lumen"),
      pj("Sequencer Scene with a MetaHuman", "A 60 second scene", "Camera work, a MetaHuman and sound"),
      pj("Short Film or Virtual Production Shot", "A final short cinematic", "Rendered with Movie Render Queue"),
    ],
    requirements: [
      `A laptop or PC with 32 GB RAM, an SSD with 150 GB free, an 8-core processor and an RTX 3060 class graphics card or better (Online students). ${OFFLINE_PC}`,
      "Unreal Engine 5.8 is free.",
    ],
    trademark: "Unreal, Unreal Engine and MetaHuman are trademarks of Epic Games; this course is not affiliated with or endorsed by Epic Games.",
    brochureFile: "brochure-unreal-cinematics-and-environments.pdf",
  },
];

export const getSoftwareCourse = (slug: string) => SOFTWARE_COURSES.find((c) => c.slug === slug);

/** The ISO 8601 duration for JSON-LD's courseWorkload: whole months as PnM, a fraction as a day count (30 days a month). */
export const softwareDurationIso = (c: SoftwareCourse) => (Number.isInteger(c.months) ? `P${c.months}M` : `P${Math.round(c.months * 30)}D`);

/** A dedicated <title> and meta description for each course's page, built only from the facts above. */
export function softwareSeo(c: SoftwareCourse): { title: string; description: string } {
  return {
    title: `${c.title} Course in Nashik | Techno Gurukul`,
    description: `${c.title} course in Nashik: ${c.duration.toLowerCase()}, ${c.sessions}, ${c.projectsLabel}. ${c.subtitle}. Online or offline at Techno Gurukul.`,
  };
}

// Each course's cover photo, saved as /public/courses/<slug without "-course-nashik">.jpg (16:9). Nine are the photo from
// the cover of the course's own brochure (not the brochure text or its printed fee); Unity and Unreal game development,
// Maya and Blender use the site's own photos of that software at work (public/brand/course-tg-*.png). The brochure
// versions of those four are kept in archive/course-covers-brochure/.
const IMAGE_ALT: Record<string, string> = {
  "adobe-photoshop-course-nashik": "A fog-covered castle on a hill beneath a cloudy sky",
  "adobe-illustrator-course-nashik": "A bold vector illustration of a toucan on a branch against a dark blue background",
  "adobe-premiere-pro-course-nashik": "A camera operator silhouetted against bright, colourful beams of light",
  "adobe-after-effects-course-nashik": "A silhouetted figure standing inside a glowing, colourful digital light tunnel",
  "davinci-resolve-course-nashik": "A camera operator seen from behind, seated in front of blue stage lights",
  "autodesk-maya-course-nashik": "A designer working on a 3D character rig across two screens",
  "blender-course-nashik": "An artist sculpting a 3D character on a monitor and drawing tablet",
  "substance-3d-painter-course-nashik": "Glossy red discs and a rough stone, showing detailed 3D material textures",
  "marmoset-toolbag-course-nashik": "A white studio set with a softbox light, as used to light and present 3D work",
  "unity-game-development-course-nashik": "A student building a game in the Unity editor across two monitors",
  "unreal-engine-game-development-course-nashik": "A character facing a large mechanical creature in an Unreal Engine scene",
  "unity-cinematics-and-environments-course-nashik": "A cinematic game scene of a soldier running across a field as explosions go off",
  "unreal-cinematics-and-environments-course-nashik": "A lush, forested mountain landscape rendered in a real-time engine",
};

export const softwareImage = (c: SoftwareCourse): { src: string; alt: string } => ({
  src: `/courses/${c.slug.replace(/-course-nashik$/, "")}.jpg`,
  alt: IMAGE_ALT[c.slug] ?? c.title,
});

/** The category's display name for a course ("Design & Video"). */
export const softwareCategoryName = (c: SoftwareCourse) => SOFTWARE_CATEGORIES.find((k) => k.slug === c.categorySlug)?.name ?? "";
