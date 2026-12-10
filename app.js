import { projectConfig } from "./src/config/projectConfig.js?v=20260529g";
import { areaSettings, assetSettings, layerSettings } from "./src/data/areas.js?v=20260529g";
import { environmentalContext } from "./src/data/environmentalContext.js?v=20260529g";
import { sectionSettings } from "./src/data/sections.js?v=20260529g";
import { volumeChangeSettings } from "./src/data/volumeChange.js?v=20260529g";

  const state = {
  dataset: null,
  projectId: null,
  surveyId: null,
  areaId: projectConfig.defaultState.areaId,
  sectionId: projectConfig.defaultState.sectionId,
  layerKey: projectConfig.defaultState.layerKey,
  primaryLayerKey: projectConfig.defaultState.primaryLayerKey,
  secondaryLayerKey: projectConfig.defaultState.secondaryLayerKey,
  assetStatusCache: new Map(),
  tabRenderVersions: new Map(),
  primarySurveyId: null,
  secondarySurveyId: null,
  compareMode: "single",
  primaryOpacity: 1,
  secondaryOpacity: 0.55,
  showGuideDsm: false,
  showGuideContours: true,
  showChangeHighlight: false,
  overviewMode: "information",
  overviewIndexOpen: false,
  overviewAreaFilter: "all",
  sectionBasemap: projectConfig.defaultState.layerKey,
  sectionRows: [],
  sectionComparisonSurveyIds: [],
  sectionHoverDistance: null,
  swipePercent: 50,
  isDraggingSwipe: false,
  scale: 1,
  panX: 0,
  panY: 0,
  isPanning: false,
  activeViewerPointerId: null,
  activeTouchGesture: false,
  touchGestureMode: null,
  lastTouchX: 0,
  lastTouchY: 0,
  viewerPointers: new Map(),
  pinchStartDistance: null,
  pinchStartScale: 1,
  pinchStartPanX: 0,
  pinchStartPanY: 0,
  pinchStartCenter: null,
  pinchStageCenter: null,
  startX: 0,
  startY: 0,
  startPanX: 0,
  startPanY: 0,
  sectionPointerId: null,
  pendingSectionHoverDistance: null,
  pendingSectionHoverFrame: null,
  adminMode: false,
  activeTab: projectConfig.defaultState.activeTab,
  weatherFrameSrc: "",
  weatherFrameHeight: 0,
  surveyTideSummaryCache: new Map(),
  surveyTideSummaryRequests: new Map(),
  volumeViewMode: "comparison",
  jsonAssetCache: new Map(),
  processedSectionAssetCache: new Map(),
  processedHighlightAssetCache: new Map(),
  sectionTrackCache: new Map(),
  sectionArea: null,
  sectionComparisonSnapshot: null,
  volumeLightboxZoom: 1,
  volumeLightboxRotation: 0,
  volumeLightboxLegendItems: [],
  volumeLightboxMode: "single",
  volumeComparePickerItems: [],
  volumeComparePickerSelected: [],
  volumeReferenceGallerySignature: "",
  volumeComparePickerSignature: "",
  volumeComparisonId: null,
  volumeZoneId: null,
  accessUsers: [],
  accessUsersFilter: "",
  invitations: [],
  invitationsLoaded: false
    };

const VALID_TABS = new Set(projectConfig.navigation.tabs);
const AREA_ENABLED_TOOLBAR_TABS = new Set(["panorama", "volume", "layers", "sections"]);
const SURVEY_MODEL_TABS = new Set(["overview", "areas", "weather", "panorama", "volume", "layers", "sections"]);
const sandboxTrendPaths = {
  manifest: "./data/area8-trend-manifest.json",
  stats: "./data/area8-trend-public.json",
  image: "./assets/area8-trend-classification-panel.png"
};
let sandboxTrendCachePromise = null;
const demoVolumeRegistryPath = "./data/volume-comparisons.json";
let demoVolumeRegistryCachePromise = null;

const SANDBOX_REFERENCE_PAIRS = [
  { pair: "A_vs_B", surveyId: "2026-07-15", title: "Survey 1 vs Survey 2", badge: "Comparison 1", window: "March to April" },
  { pair: "A_vs_C", surveyId: "2026-07-15", title: "Survey 1 vs Survey 3", badge: "Comparison 2", window: "March to June" },
  { pair: "A_vs_D", surveyId: "2026-07-15", title: "Survey 1 vs Survey 4", badge: "Comparison 3", window: "March to July" },
  { pair: "A_vs_E", surveyId: "2026-09-10", title: "Survey 1 vs Survey 5", badge: "Comparison 4", window: "March to September" },
  { pair: "B_vs_C", surveyId: "2026-07-15", title: "Survey 2 vs Survey 3", badge: "Comparison 5", window: "April to June" },
  { pair: "B_vs_D", surveyId: "2026-07-15", title: "Survey 2 vs Survey 4", badge: "Comparison 6", window: "April to July" },
  { pair: "B_vs_E", surveyId: "2026-09-10", title: "Survey 2 vs Survey 5", badge: "Comparison 7", window: "April to September" },
  { pair: "C_vs_D", surveyId: "2026-07-15", title: "Survey 3 vs Survey 4", badge: "Comparison 8", window: "June to July" },
  { pair: "D_vs_E", surveyId: "2026-09-10", title: "Survey 4 vs Survey 5", badge: "Comparison 10", window: "July to September" }
];

  const EXPLICIT_SECTION_IMAGE_TRACKS = {
    area1: [
      { upper: { x: 27.25, y: 4.86 }, lower: { x: 15.85, y: 46.18 } },
      { upper: { x: 52.21, y: 18.18 }, lower: { x: 58.07, y: 94.84 } },
      { upper: { x: 74.04, y: 21.49 }, lower: { x: 77.07, y: 68.87 } }
    ],
    area2: [
      { upper: { x: 25.61, y: 24.8 }, lower: { x: 24.54, y: 91.8 } },
      { upper: { x: 49.15, y: 1.24 }, lower: { x: 50.73, y: 97.29 } },
      { upper: { x: 76.66, y: 30.07 }, lower: { x: 77.42, y: 99.89 } }
    ],
    area3: [
      { upper: { x: 27.2, y: 16.45 }, lower: { x: 24.93, y: 89.88 } },
      { upper: { x: 53.8, y: 25.37 }, lower: { x: 52.37, y: 77.57 } },
      { upper: { x: 81.76, y: 9.26 }, lower: { x: 79.8, y: 97.4 } }
    ],
    area4: [
      { upper: { x: 32.45, y: 10.5 }, lower: { x: 22.53, y: 56.83 } },
      { upper: { x: 57.05, y: 12.42 }, lower: { x: 43.98, y: 78.92 } },
      { upper: { x: 76.8, y: 14.38 }, lower: { x: 62.41, y: 90.97 } }
    ],
    area5: [
      { upper: { x: 33.43, y: 2.26 }, lower: { x: 31.24, y: 89.99 } },
      { upper: { x: 53.97, y: 26.19 }, lower: { x: 53.97, y: 95.07 } },
      { upper: { x: 79.21, y: 21.6 }, lower: { x: 85.86, y: 97.4 } }
    ],
    area6: [
      { upper: { x: 32.5, y: 17.28 }, lower: { x: 27.59, y: 76.74 } },
      { upper: { x: 49.53, y: 19.35 }, lower: { x: 43.96, y: 74.26 } },
      { upper: { x: 74.2, y: 38.46 }, lower: { x: 70.5, y: 87.62 } }
    ],
    area7: [
      { upper: { x: 19.01, y: 33.72 }, lower: { x: 22.24, y: 76.1 } },
      { upper: { x: 48.89, y: 16.9 }, lower: { x: 49.23, y: 63.49 } },
      { upper: { x: 82.23, y: 18.07 }, lower: { x: 80.79, y: 71.77 } }
    ],
    area8: [
      { upper: { x: 24.69, y: 20.7 }, lower: { x: 21.32, y: 71.85 } },
      { upper: { x: 45.21, y: 1.69 }, lower: { x: 42, y: 72.49 } },
      { upper: { x: 73.17, y: 26.12 }, lower: { x: 67.02, y: 79.9 } }
    ]
  };

  function explicitTrackToSectionTrack(explicitTrack) {
    const start = { ...explicitTrack.upper };
    const end = { ...explicitTrack.lower };
    return {
      start,
      end,
      points: [start, end]
    };
  }

const SECTION_PROFILE_COLORS = [
  "#79a7ff",
  "#ff7f6e",
  "#ffd84d",
  "#7ee0c0",
  "#c7a2ff",
  "#ff9ad5"
];

const DEFAULT_SECTION_CHART_DISPLAY_BY_PROJECT = {
  "coastal-change-demo": {
    maxDisplayHeight: 3,
    showClippedOverlay: true
  }
};

const SECTION_CHART_DISPLAY_OVERRIDES = {
  "coastal-change-demo:area8:A8-01": {
    minDisplayHeight: -2,
    maxDisplayHeight: 4,
    showClippedOverlay: true
  },
  "coastal-change-demo:area8:A8-02": {
    minDisplayHeight: -2,
    maxDisplayHeight: 4,
    showClippedOverlay: true
  },
  "coastal-change-demo:area8:A8-03": {
    minDisplayHeight: -2,
    maxDisplayHeight: 4,
    showClippedOverlay: true
  }
};

const BASELINE_AREA_OVERVIEW = {
  area1: {
    title: "A1",
    zone: "Outer estuary / western reach",
    day: "Day 1",
    filterKey: "day1",
    statusLabel: "Later than low tide",
    statusTone: "amber",
    size: "1.00 km2",
    start: "15:57",
    finish: "16:46",
    launchOffset: "130 mins after low tide",
    midOffset: 155,
    tideWindow: "Approx. 2.99 m to 3.93 m",
    lowTide: "13:47",
    lowTideHeight: "0.53 m",
    estimatedDuration: "32m 18s",
    actualDuration: "44m 23s",
    tideScore: 61,
    missionRole: "Covers an outer monitored section and completes the Day 1 survey sequence.",
    operationalNote: "Reached after a longer relocation between launch points. Conditions were steadier nearer the sheltered edge, with stronger wind across the more exposed outer margin.",
    deliverables: "High-resolution aerial image, surface height model, 3D ground model, panoramic views, future comparison views",
    weatherNotes: "Later in the day with steadier conditions on the sheltered side and stronger wind across the exposed outer edge.",
    surveyNotes: "This area was flown later in the session after a longer road relocation. The aircraft stayed comfortable nearer the sheltered edge but became less settled across the more exposed outer margin.",
    tags: ["Day 1", "Outer reach", "Late-tide context", "Exposed margin"],
    cardNote: "Outer reach baseline",
    purpose: "Shows conditions in an outer monitored section after low tide and helps link this area to the wider estuary survey."
  },
  area2: {
    title: "A2",
    zone: "Outer estuary / entrance margin",
    day: "Day 1",
    filterKey: "day1",
    statusLabel: "Early tide window",
    statusTone: "amber",
    size: "0.70 km2",
    start: "12:04",
    finish: "12:44",
    launchOffset: "103 mins before low tide",
    midOffset: -83,
    tideWindow: "Approx. 2.38 m to 1.66 m",
    lowTide: "13:47",
    lowTideHeight: "0.53 m",
    estimatedDuration: "26m 29s",
    actualDuration: "37m 42s",
    tideScore: 72,
    missionRole: "Starts the main Day 1 survey and covers an outer entrance section.",
    operationalNote: "This was the first proper scan of the day. Wind was not too high and the conditions were steadier than later areas.",
    deliverables: "High-resolution aerial image, surface height model, 3D ground model, panoramic views, future comparison views",
    weatherNotes: "Earlier in the day with lighter wind, some sun, and generally good flying conditions across the outer reach.",
    surveyNotes: "This was the first proper scan of the session, flown earlier in the day while the tide was still falling. Conditions were calmer here, with some sun coming through and no major wind issues during the flight.",
    tags: ["Day 1", "Outer entrance", "Pre-low tide", "Early sequence"],
    cardNote: "Early outer-reach baseline",
    purpose: "Shows the outer bay area as the tide was still falling and gives context for the entrance to the estuary."
  },
  area3: {
    title: "A3",
    zone: "Central estuary / main reach",
    day: "Day 1",
    filterKey: "day1",
    statusLabel: "Good low-tide alignment",
    statusTone: "green",
    size: "0.91 km2",
    start: "13:14",
    finish: "13:56",
    launchOffset: "33 mins before low tide",
    midOffset: -12,
    tideWindow: "Approx. 1.12 m to 0.70 m",
    lowTide: "13:47",
    lowTideHeight: "0.53 m",
    estimatedDuration: "31m 21s",
    actualDuration: "39m 11s",
    tideScore: 95,
    missionRole: "Covers a central section close to low tide and forms an important part of the baseline survey.",
    operationalNote: "This was the first point on site where the true scale of the sandbars was obvious. Wind was present but manageable, with sun at first and more cloud coming over as the flight went on.",
    deliverables: "High-resolution aerial image, surface height model, 3D ground model, cross-sections, panoramic views, future comparison views",
    weatherNotes: "Some wind was noticeable on site, but nothing too strong. It started brighter with some sun, then cloud increased as the survey moved through.",
    surveyNotes: "This area gave the first proper feet-on-the-ground sense of how high the sandbars really were, much larger than expected and in places taller than standing height. It was possible to walk down the middle of the estuary with a strong but manageable flow, then work back inland with the drone. This made the area especially valuable for understanding the true scale of exposed ground near low tide.",
    tags: ["Day 1", "Central reach", "Near low tide", "Cross-section priority"],
    cardNote: "Strong central low-tide capture",
    purpose: "Shows the central area close to low tide, when more of the estuary bed was exposed."
  },
  area4: {
    title: "A4",
    zone: "Inner estuary / upper flats",
    day: "Day 2",
    filterKey: "day2",
    statusLabel: "After low tide",
    statusTone: "amber",
    size: "1.00 km2",
    start: "14:46",
    finish: "15:56",
    launchOffset: "23 mins after low tide",
    midOffset: 58,
    tideWindow: "Approx. 1.33 m to 2.49 m",
    lowTide: "14:23",
    lowTideHeight: "0.95 m",
    estimatedDuration: "34m 32s",
    actualDuration: "48m 43s",
    tideScore: 82,
    missionRole: "Covers the inner flats on Day 2 after low tide.",
    operationalNote: "Chosen for the quieter survey day. Wind was lighter nearer the sheltered end, then picked up further down the estuary where the channel opened out more.",
    deliverables: "High-resolution aerial image, surface height model, 3D ground model, cross-sections, panoramic views, future comparison views",
    weatherNotes: "Generally calmer nearer the sheltered end, with slightly more wind further down the estuary where the area felt more open.",
    surveyNotes: "This section was deliberately left for the quieter survey day. Even so, the route avoided direct overflight of busier public areas. Conditions were fairly calm on the inner side, with a bit more wind felt further down the estuary.",
    tags: ["Day 2", "Inner flats", "Post-low tide", "Sheltered reach"],
    cardNote: "Harbour flats after the tide turn",
    purpose: "Shows the inner estuary flats as the water started to return."
  },
  area5: {
    title: "A5",
    zone: "Transition zone / central bar area",
    day: "Day 1",
    filterKey: "day1",
    statusLabel: "Around low tide",
    statusTone: "green",
    size: "0.77 km2",
    start: "14:23",
    finish: "14:57",
    launchOffset: "36 mins after low tide",
    midOffset: 53,
    tideWindow: "Approx. 1.21 m to 1.86 m",
    lowTide: "13:47",
    lowTideHeight: "0.53 m",
    estimatedDuration: "25m 49s",
    actualDuration: "32m 46s",
    tideScore: 87,
    missionRole: "Covers an important transition area between the central estuary and the outer monitored section.",
    operationalNote: "This was the third flight of Day 1. Access from the chosen parking point was awkward, with very soft sand in places making the walk-in difficult.",
    deliverables: "High-resolution aerial image, surface height model, 3D ground model, cross-sections, panoramic views, future comparison views",
    weatherNotes: "Cloud had built up by this point, giving flatter light and less pleasant weather than earlier in the day, although conditions remained calm enough for flying.",
    surveyNotes: "This area was meant to land as close to low tide as possible on Day 1, but like the rest of the programme it drifted later because everything took longer in the field. The route in from the chosen parking point was unpleasant, with deep soft sand in places, so a shorter walk-in would probably make more sense in future.",
    tags: ["Day 1", "Transition zone", "Sediment bar", "Monitoring priority"],
    cardNote: "Bar and channel transition area",
    purpose: "Shows a key transition area where changes to bars and channels are easier to track over time."
  },
  area6: {
    title: "A6",
    zone: "Inland / upper estuary",
    day: "Day 2",
    filterKey: "day2",
    statusLabel: "Later session",
    statusTone: "rose",
    size: "1.01 km2",
    start: "16:10",
    finish: "17:05",
    launchOffset: "107 mins after low tide",
    midOffset: 135,
    tideWindow: "Approx. 2.72 m to 3.64 m",
    lowTide: "14:23",
    lowTideHeight: "0.95 m",
    estimatedDuration: "35m 42s",
    actualDuration: "42m 28s",
    tideScore: 59,
    missionRole: "Covers the inland end of the Day 2 survey and shows conditions later in the session.",
    operationalNote: "This was the final flight of Day 2. By this point the wind had dropped right away and conditions were much calmer than earlier in the day.",
    deliverables: "High-resolution aerial image, surface height model, 3D ground model, panoramic views, future comparison views",
    weatherNotes: "Mostly grey cloud remained, but the wind had almost disappeared and the sun was just starting to poke through again late in the day.",
    surveyNotes: "This was the last area flown on Day 2 after completing A8, A7, and A4 first, with the overall aim of getting A4 and A5 as close to low tide as possible across the two survey days. Earlier in the day the wind had been much more noticeable in the upper estuary, but by the time this block was flown it had dropped off significantly, making the aircraft much happier.",
    tags: ["Day 2", "Inner reach", "Operational test", "Late tide"],
    cardNote: "Practical limit of the session",
    purpose: "Shows the upper estuary later in the tide cycle and helps record how conditions changed further inland."
  },
  area7: {
    title: "A7",
    zone: "Mid-inner estuary",
    day: "Day 2",
    filterKey: "day2",
    statusLabel: "Near low tide",
    statusTone: "green",
    size: "0.92 km2",
    start: "13:15",
    finish: "14:19",
    launchOffset: "68 mins before low tide",
    midOffset: -36,
    tideWindow: "Approx. 2.04 m to 1.01 m",
    lowTide: "14:23",
    lowTideHeight: "0.95 m",
    estimatedDuration: "32m 01s",
    actualDuration: "42m 34s",
    tideScore: 88,
    missionRole: "Covers an inland section before low tide and gives a useful comparison with areas flown later in the day.",
    operationalNote: "After the calm start further up-estuary, the wind picked up noticeably here. The drone was working harder and progress was slower when flying into the headwind down-estuary.",
    deliverables: "High-resolution aerial image, surface height model, 3D ground model, cross-sections, panoramic views, future comparison views",
    weatherNotes: "Wind was clearly stronger here than in A8, with airflow pushing down-estuary and making this section more exposed.",
    surveyNotes: "This was the second main section flown on Day 2 after starting further up-estuary. As the survey moved back down the estuary, the wind definitely increased and the aircraft had to work harder. It did not map as quickly into the wind, especially when tracking into the prevailing airflow.",
    tags: ["Day 2", "Pre-low tide", "Mid-inner reach", "Comparison priority"],
    cardNote: "Pre-low-tide inland comparison",
    purpose: "Shows how the mid-inner estuary was exposing before low tide."
  },
  area8: {
    title: "A8",
    zone: "Upper estuary / outer edge",
    day: "Day 2",
    filterKey: "day2",
    statusLabel: "Early tide window",
    statusTone: "amber",
    size: "0.95 km2",
    start: "12:07",
    finish: "13:13",
    launchOffset: "136 mins before low tide",
    midOffset: -103,
    tideWindow: "Approx. 3.14 m to 2.08 m",
    lowTide: "14:23",
    lowTideHeight: "0.95 m",
    estimatedDuration: "33m 26s",
    actualDuration: "46m 19s",
    tideScore: 67,
    missionRole: "Starts Day 2 and covers the upper monitored section before low tide.",
    operationalNote: "This was the furthest section from base and the easiest way in and out was by bike with the kit on a trailer. Once there, conditions were calm and very peaceful with no real wind.",
    deliverables: "High-resolution aerial image, surface height model, 3D ground model, panoramic views, future comparison views",
    weatherNotes: "Calm conditions with very little wind, soft white cloud, and good visibility, making it easier to keep the drone in sight.",
    surveyNotes: "Day 2 started here because it was the furthest point from base. Access was easiest by bike and trailer, followed by a short walk-in to the launch point. The area felt peaceful and sheltered, with very little wind and some soft white cloud in the sky, making it a very comfortable place to start the day.",
    tags: ["Day 2", "Upper reach", "Early sequence", "Context area"],
    cardNote: "Early Day 2 upper-reach context",
    purpose: "Shows early Day 2 conditions while the tide was still falling and more water remained across the estuary."
  }
};

const AREA_METADATA_FIELDS = [
  "statusLabel",
  "statusTone",
  "purpose",
  "start",
  "finish",
  "size",
  "lowTide",
  "lowTideHeight",
  "launchOffset",
  "estimatedDuration",
  "actualDuration",
  "tideWindow",
  "tideScore",
  "tags",
  "missionRole",
  "operationalNote",
  "weatherNotes",
  "surveyNotes"
];

const els = {
  surveySelect: byId("surveySelect"),
  areaSelect: byId("areaSelect"),
  sectionSelect: byId("sectionSelect"),
  projectTitle: byId("projectTitle"),
  projectSummary: byId("projectSummary"),
  shellStageEyebrow: byId("shellStageEyebrow"),
  shellStageTitle: byId("shellStageTitle"),
  shellStageSummary: byId("shellStageSummary"),
  shellStageAction: byId("shellStageAction"),
  shellStageSummaryDock: byId("shellStageSummaryDock"),
  shellStageSurvey: byId("shellStageSurvey"),
  shellStageArea: byId("shellStageArea"),
  shellStageVisual: byId("shellStageVisual"),
  shellStageVisualImage: byId("shellStageVisualImage"),
  overviewHeroTitle: byId("overviewHeroTitle"),
  overviewHeroText: byId("overviewHeroText"),
  overviewInfoBtn: byId("overviewInfoBtn"),
  overviewSurveyBtn: byId("overviewSurveyBtn"),
  overviewHelpBtn: byId("overviewHelpBtn"),
  overviewIndexBtn: byId("overviewIndexBtn"),
  overviewIndexMenu: byId("overviewIndexMenu"),
  overviewContentsTitle: byId("overviewContentsTitle"),
  overviewContentsLead: byId("overviewContentsLead"),
  overviewContentsSubtext: byId("overviewContentsSubtext"),
  overviewContentsGrid: byId("overviewContentsGrid"),
  overviewGlanceGrid: byId("overviewGlanceGrid"),
  overviewStoryTitle: byId("overviewStoryTitle"),
  overviewStory: byId("overviewStory"),
  overviewAreasSubtext: byId("overviewAreasSubtext"),
  overviewAreaFilters: byId("overviewAreaFilters"),
  overviewAreaGrid: byId("overviewAreaGrid"),
  areaOverviewPanel: byId("areaOverviewPanel"),
  metricGrid: byId("metricGrid"),
  surveyReadinessGrid: byId("surveyReadinessGrid"),
  surveyReadinessDetails: byId("surveyReadinessDetails"),
  surveyCoverageGrid: byId("surveyCoverageGrid"),
  surveyCoverageAreas: byId("surveyCoverageAreas"),
  timeline: byId("timeline"),
  areaList: byId("areaList"),
  selectedAreaPanel: byId("selectedAreaPanel"),
  selectedAreaTitle: byId("selectedAreaTitle"),
  selectedAreaSummary: byId("selectedAreaSummary"),
  selectedAreaChips: byId("selectedAreaChips"),
  selectedAreaAssets: byId("selectedAreaAssets"),
  weatherSummary: byId("weatherSummary"),
  weatherFrame: byId("weatherFrame"),
  panoramaSummary: byId("panoramaSummary"),
  panoramaFrame: byId("panoramaFrame"),
  panoramaStats: byId("panoramaStats"),
  panoramaDetails: byId("panoramaDetails"),
  volumeSummary: byId("volumeSummary"),
  volumeSandboxBanner: byId("volumeSandboxBanner"),
  volumeMetricGrid: byId("volumeMetricGrid"),
  volumeViewerPanel: byId("volumeViewerPanel"),
  volumeViewerTitle: byId("volumeViewerTitle"),
  volumeViewerSummary: byId("volumeViewerSummary"),
  volumeViewerFrame: byId("volumeViewerFrame"),
  volumeViewerGuide: byId("volumeViewerGuide"),
  volumeViewerStats: byId("volumeViewerStats"),
  volumeViewerDetails: byId("volumeViewerDetails"),
  volumeTrendPanel: byId("volumeTrendPanel"),
  volumeTrendBody: byId("volumeTrendBody"),
  volumeImageSummary: byId("volumeImageSummary"),
  volumeImageryGrid: byId("volumeImageryGrid"),
  volumeImageLightbox: byId("volumeImageLightbox"),
  volumeImageLightboxBackdrop: byId("volumeImageLightboxBackdrop"),
  volumeImageLightboxClose: byId("volumeImageLightboxClose"),
  volumeImageLightboxEyebrow: byId("volumeImageLightboxEyebrow"),
  volumeImageLightboxTitle: byId("volumeImageLightboxTitle"),
  volumeImageLightboxCaption: byId("volumeImageLightboxCaption"),
  volumeImageLightboxContent: byId("volumeImageLightboxContent"),
  volumeImageLightboxViewport: byId("volumeImageLightboxViewport"),
  volumeImageLightboxImage: byId("volumeImageLightboxImage"),
  volumeImageLightboxLegend: byId("volumeImageLightboxLegend"),
  volumeImageLightboxZoomIn: byId("volumeImageLightboxZoomIn"),
  volumeImageLightboxZoomOut: byId("volumeImageLightboxZoomOut"),
  volumeImageLightboxReset: byId("volumeImageLightboxReset"),
  volumeImageLightboxCompareGrid: byId("volumeImageLightboxCompareGrid"),
  volumeComparePicker: byId("volumeComparePicker"),
  volumeComparePickerBackdrop: byId("volumeComparePickerBackdrop"),
  volumeComparePickerClose: byId("volumeComparePickerClose"),
  volumeComparePickerEyebrow: byId("volumeComparePickerEyebrow"),
  volumeComparePickerTitle: byId("volumeComparePickerTitle"),
  volumeComparePickerCaption: byId("volumeComparePickerCaption"),
  volumeComparePickerGrid: byId("volumeComparePickerGrid"),
  volumeComparePickerStatus: byId("volumeComparePickerStatus"),
  volumeComparePickerReset: byId("volumeComparePickerReset"),
  volumeComparePickerOpen: byId("volumeComparePickerOpen"),
  viewerTitle: byId("viewerTitle"),
  layerWorkspace: byId("layerWorkspace"),
  primaryCompareSelect: byId("primaryCompareSelect"),
  secondaryCompareSelect: byId("secondaryCompareSelect"),
  primaryLayerCompareSelect: byId("primaryLayerCompareSelect"),
  secondaryLayerCompareSelect: byId("secondaryLayerCompareSelect"),
  compareModeControls: byId("compareModeControls"),
  viewerStage: byId("viewerStage"),
  transparencyControls: byId("transparencyControls"),
  primaryOpacityRange: byId("primaryOpacityRange"),
  secondaryOpacityRange: byId("secondaryOpacityRange"),
  viewerTransform: byId("viewerTransform"),
  viewerBaseImage: byId("viewerBaseImage"),
  viewerGuideDsmOverlay: byId("viewerGuideDsmOverlay"),
  viewerGuideDsmImage: byId("viewerGuideDsmImage"),
  viewerGuideContourOverlay: byId("viewerGuideContourOverlay"),
  viewerGuideContourImage: byId("viewerGuideContourImage"),
  viewerTransparencyOverlay: byId("viewerTransparencyOverlay"),
  viewerOverlayImage: byId("viewerOverlayImage"),
  viewerHighlightOverlay: byId("viewerHighlightOverlay"),
  viewerHighlightImage: byId("viewerHighlightImage"),
  viewerSliderOverlay: byId("viewerSliderOverlay"),
  viewerSliderImage: byId("viewerSliderImage"),
  sliderHandle: byId("sliderHandle"),
  viewerCaption: byId("viewerCaption"),
  layerControls: byId("layerControls"),
  zoomInBtn: byId("zoomInBtn"),
  zoomOutBtn: byId("zoomOutBtn"),
  resetViewBtn: byId("resetViewBtn"),
  viewerFullscreenBtn: byId("viewerFullscreenBtn"),
  toggleGuideDsm: byId("toggleGuideDsm"),
  toggleGuideContours: byId("toggleGuideContours"),
  toggleChangeHighlight: byId("toggleChangeHighlight"),
  compareHighlightLegend: byId("compareHighlightLegend"),
  compareInsightGrid: byId("compareInsightGrid"),
  sectionWorkspace: byId("sectionWorkspace"),
  sectionPanelTitle: byId("sectionPanelTitle"),
  sectionStatusText: byId("sectionStatusText"),
  sectionOrthoBtn: byId("sectionOrthoBtn"),
  sectionDsmBtn: byId("sectionDsmBtn"),
  sectionFullscreenBtn: byId("sectionFullscreenBtn"),
  sectionMapStage: byId("sectionMapStage"),
  sectionBaseImage: byId("sectionBaseImage"),
  sectionOverlayImage: byId("sectionOverlayImage"),
  sectionHeroTitle: byId("sectionHeroTitle"),
  sectionHeroSummary: byId("sectionHeroSummary"),
  sectionSurveyPill: byId("sectionSurveyPill"),
  sectionHeroStats: byId("sectionHeroStats"),
  sectionHotspots: byId("sectionHotspots"),
  sectionMapMarker: byId("sectionMapMarker"),
  sectionQuickSelect: byId("sectionQuickSelect"),
  sectionProfileControls: byId("sectionProfileControls"),
  sectionProfileLegend: byId("sectionProfileLegend"),
  profileChart: byId("profileChart"),
  sectionAnalysisGrid: byId("sectionAnalysisGrid"),
  sectionComparisonSummary: byId("sectionComparisonSummary"),
  sectionComparisonQuickbar: byId("sectionComparisonQuickbar"),
  sectionComparisonQuickText: byId("sectionComparisonQuickText"),
  sectionComparisonSnapshotBtn: byId("sectionComparisonSnapshotBtn"),
  sectionDifferenceSurveyLabel: byId("sectionDifferenceSurveyLabel"),
  sectionDifferenceValue: byId("sectionDifferenceValue"),
  sectionDifferenceText: byId("sectionDifferenceText"),
  sectionTrendLabel: byId("sectionTrendLabel"),
  sectionTrendText: byId("sectionTrendText"),
  sectionTrendMini: byId("sectionTrendMini"),
  sectionDifferenceRange: byId("sectionDifferenceRange"),
  sectionDifferenceInset: byId("sectionDifferenceInset"),
  sectionMetrics: byId("sectionMetrics"),
  sectionDetails: byId("sectionDetails"),
  sectionInsightOverlay: byId("sectionInsightOverlay"),
  sectionInsightOverlayBackdrop: byId("sectionInsightOverlayBackdrop"),
  sectionInsightOverlayClose: byId("sectionInsightOverlayClose"),
  sectionInsightOverlayEyebrow: byId("sectionInsightOverlayEyebrow"),
  sectionInsightOverlayTitle: byId("sectionInsightOverlayTitle"),
  sectionInsightOverlaySummary: byId("sectionInsightOverlaySummary"),
  sectionInsightOverlayBody: byId("sectionInsightOverlayBody"),
  adminTargetSummary: byId("adminTargetSummary"),
  adminExpectedFiles: byId("adminExpectedFiles"),
  uploadOrtho: byId("uploadOrtho"),
  uploadDsm: byId("uploadDsm"),
  uploadContour: byId("uploadContour"),
  uploadSectionLines: byId("uploadSectionLines"),
  uploadSectionCsv: byId("uploadSectionCsv"),
  uploadSelectedFiles: byId("uploadSelectedFiles"),
  createSurveyBtn: byId("createSurveyBtn"),
  newSurveyName: byId("newSurveyName"),
  newSurveyStart: byId("newSurveyStart"),
  newSurveyEnd: byId("newSurveyEnd"),
  newSurveyBaseline: byId("newSurveyBaseline"),
  createSurveyStatus: byId("createSurveyStatus"),
  adminMetadataSummary: byId("adminMetadataSummary"),
  metaStatusLabel: byId("metaStatusLabel"),
  metaStatusTone: byId("metaStatusTone"),
  metaPurpose: byId("metaPurpose"),
  metaStart: byId("metaStart"),
  metaFinish: byId("metaFinish"),
  metaSize: byId("metaSize"),
  metaLowTide: byId("metaLowTide"),
  metaLowTideHeight: byId("metaLowTideHeight"),
  metaLaunchOffset: byId("metaLaunchOffset"),
  metaEstimatedDuration: byId("metaEstimatedDuration"),
  metaActualDuration: byId("metaActualDuration"),
  metaTideWindow: byId("metaTideWindow"),
  metaTideScore: byId("metaTideScore"),
  metaTags: byId("metaTags"),
  metaMissionRole: byId("metaMissionRole"),
  metaOperationalNote: byId("metaOperationalNote"),
  metaWeatherNotes: byId("metaWeatherNotes"),
  metaSurveyNotes: byId("metaSurveyNotes"),
  saveAreaMetadataBtn: byId("saveAreaMetadataBtn"),
  resetAreaMetadataBtn: byId("resetAreaMetadataBtn"),
  areaMetadataStatus: byId("areaMetadataStatus"),
  volumeAdminSummary: byId("volumeAdminSummary"),
  volumeMethodInput: byId("volumeMethodInput"),
  volumeCellSizeInput: byId("volumeCellSizeInput"),
  volumeNotesInput: byId("volumeNotesInput"),
  volumeRowsInput: byId("volumeRowsInput"),
  saveVolumeBtn: byId("saveVolumeBtn"),
  volumeAdminStatus: byId("volumeAdminStatus"),
  adminUploadStatus: byId("adminUploadStatus"),
  adminBoardSummary: byId("adminBoardSummary"),
  adminBoardGrid: byId("adminBoardGrid"),
  accessLabelInput: byId("accessLabelInput"),
  accessUsernameInput: byId("accessUsernameInput"),
  accessPasswordInput: byId("accessPasswordInput"),
  accessExpiresAtInput: byId("accessExpiresAtInput"),
  accessLymingtonScopeInput: byId("accessLymingtonScopeInput"),
  accessNotesInput: byId("accessNotesInput"),
  createAccessUserBtn: byId("createAccessUserBtn"),
  accessUserStatus: byId("accessUserStatus"),
  accessUsersSummary: byId("accessUsersSummary"),
  accessUsersFilter: byId("accessUsersFilter"),
  accessUsersCount: byId("accessUsersCount"),
  accessUsersGrid: byId("accessUsersGrid"),
  invitationRecipientInput: byId("invitationRecipientInput"),
  invitationOrganisationInput: byId("invitationOrganisationInput"),
  invitationEmailInput: byId("invitationEmailInput"),
  invitationDurationInput: byId("invitationDurationInput"),
  createInvitationBtn: byId("createInvitationBtn"),
  invitationStatus: byId("invitationStatus"),
  generatedInvitation: byId("generatedInvitation"),
  generatedInvitationUrl: byId("generatedInvitationUrl"),
  copyInvitationLinkBtn: byId("copyInvitationLinkBtn"),
  invitationsGrid: byId("invitationsGrid"),
  workflowGrid: byId("workflowGrid"),
  tabs: byId("tabs"),
  backToTopBtn: byId("backToTopBtn"),
  adminModeToggle: byId("adminModeToggle"),
  signOutBtn: byId("signOutBtn")
};

bootstrap().catch((error) => {
  els.projectTitle.textContent = "Could not load project";
  els.projectSummary.textContent = error.message;
});

async function bootstrap() {
  state.dataset = await loadProjectDataset();
  const requestedAdminMode = new URLSearchParams(window.location.search).get("admin") === "1" || window.localStorage.getItem("fsm-admin-mode") === "1";
  const siteSession = await loadSiteSession();
  state.adminMode = adminToolsEnabled() && requestedAdminMode && Boolean(siteSession?.user?.isAdmin);
  if (!adminToolsEnabled() || !siteSession?.user?.isAdmin) {
    window.localStorage.removeItem("fsm-admin-mode");
  }
  state.projectId = state.dataset.projects[0].id;
  const defaultSurvey = currentProject().surveys[currentProject().surveys.length - 1];
  state.surveyId = defaultSurvey.id;
  state.primarySurveyId = state.surveyId;
  state.secondarySurveyId = defaultSurvey.comparisonBaseline
    || currentProject().surveys.find((survey) => survey.id !== state.surveyId)?.id
    || state.surveyId;
  state.sectionComparisonSurveyIds = defaultSectionComparisonSurveyIds();
  applyUrlState();
  bindEvents();
  renderAll();
}

async function loadSiteSession() {
  const response = await fetch("/api/site-auth/session");
  if (!response.ok) {
    return { authenticated: false };
  }
  return response.json().catch(() => ({ authenticated: false }));
}

async function loadProjectDataset() {
  if (window.location.protocol === "file:") {
    const inlineData = window.__FSM_PROJECTS__;
    if (inlineData?.projects?.length) {
      return inlineData;
    }
    const embeddedJson = document.getElementById("fsmProjectDataset")?.textContent?.trim();
    if (embeddedJson) {
      try {
        const parsed = JSON.parse(embeddedJson);
        if (parsed?.projects?.length) {
          return parsed;
        }
      } catch (error) {
        throw new Error("The embedded local dataset could not be parsed.");
      }
    }
    throw new Error("This local preview needs the bundled data script. Keep `data/projects.inline.js` beside the app when opening `index.html` directly.");
  }

  const response = await fetch(projectConfig.data.projectsPath);
  if (!response.ok) {
    throw new Error("Project data could not be loaded.");
  }
  return response.json();
}

function applyUrlState() {
  const params = new URLSearchParams(window.location.search);
  const project = currentProject();
  const surveyId = params.get("survey") || params.get("surveyId");
  const defaultSurvey = project.surveys[project.surveys.length - 1];
  const survey = project.surveys.find((item) => item.id === surveyId) || defaultSurvey;
  state.surveyId = survey.id;
  state.primarySurveyId = state.surveyId;
  state.secondarySurveyId = preferredSecondarySurveyId();

  const areaId = normaliseAreaId(params.get("area") || params.get("areaId"));
  const fallbackAreaId = firstSelectableAreaId();
  const area = areas().find((item) => item.id === areaId && isAreaSelectable(item.id))
    || areas().find((item) => item.id === fallbackAreaId)
    || areas()[0];
  state.areaId = area.id;

  const sectionId = normaliseSectionId(params.get("section") || params.get("sectionId"));
  const section = area.sections.find((item) => item.id === sectionId) || area.sections[0];
  state.sectionId = section.id;

  const requestedTab = params.get("tab") || params.get("view");
  const inferredTab = sectionId ? "sections" : areaId ? "areas" : state.activeTab;
  const tab = VALID_TABS.has(requestedTab) ? requestedTab : inferredTab;
  state.activeTab = (!adminToolsEnabled() || !state.adminMode) && tab === "admin" ? "overview" : tab;
  const overviewMode = params.get("mode");
  if (["information", "survey", "help"].includes(overviewMode)) {
    state.overviewMode = overviewMode;
  }
  state.sectionComparisonSurveyIds = defaultSectionComparisonSurveyIds();
}

function syncUrlState() {
  if (!state.dataset) {
    return;
  }
  const params = new URLSearchParams(window.location.search);
  ["tab", "view", "survey", "surveyId", "area", "areaId", "section", "sectionId", "mode"].forEach((key) => {
    params.delete(key);
  });
  params.set("tab", state.activeTab);
  params.set("survey", state.surveyId);
  params.set("area", state.areaId);
  params.set("section", state.sectionId);
  if (state.activeTab === "overview" && state.overviewMode !== "information") {
    params.set("mode", state.overviewMode);
  }

  const query = params.toString();
  const nextUrl = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash || ""}`;
  window.history.replaceState(null, "", nextUrl);
}

function publicProjectUrl() {
  const canonicalHref = document.querySelector("link[rel='canonical']")?.href;
  const configuredBase = projectConfig.deployment?.publicBaseUrl || canonicalHref || window.location.href;
  const shareUrl = new URL(configuredBase, window.location.href);
  shareUrl.search = "";
  shareUrl.hash = "";
  shareUrl.searchParams.set("tab", state.activeTab);
  shareUrl.searchParams.set("survey", state.surveyId);
  shareUrl.searchParams.set("area", state.areaId);
  shareUrl.searchParams.set("section", state.sectionId);
  if (state.activeTab === "overview" && state.overviewMode !== "information") {
    shareUrl.searchParams.set("mode", state.overviewMode);
  }
  return shareUrl.toString();
}

function normaliseAreaId(value) {
  const text = String(value || "").trim();
  const match = text.match(/^(?:area|a)?(\d+)$/i);
  if (!match) {
    return text;
  }
  return `area${Number(match[1])}`;
}

function bindEvents() {
  els.surveySelect.addEventListener("change", () => {
    state.surveyId = els.surveySelect.value;
    state.volumeComparisonId = null;
    state.volumeZoneId = null;
    state.primarySurveyId = state.surveyId;
    state.secondarySurveyId = preferredSecondarySurveyId();
    state.sectionComparisonSurveyIds = mergeSectionComparisonSurveyIds(defaultSectionComparisonSurveyIds(), state.sectionComparisonSurveyIds);
    resetView();
    renderShellStage();
    renderActiveTab();
    syncUrlState();
  });

  els.primaryCompareSelect.addEventListener("change", () => {
    state.primarySurveyId = els.primaryCompareSelect.value;
    resetView();
    renderLayers();
  });

  els.secondaryCompareSelect.addEventListener("change", () => {
    state.secondarySurveyId = els.secondaryCompareSelect.value;
    resetView();
    renderLayers();
  });

  els.primaryLayerCompareSelect.addEventListener("change", () => {
    state.primaryLayerKey = els.primaryLayerCompareSelect.value;
    state.layerKey = state.primaryLayerKey;
    resetView();
    renderLayers();
  });

  els.secondaryLayerCompareSelect.addEventListener("change", () => {
    state.secondaryLayerKey = els.secondaryLayerCompareSelect.value;
    resetView();
    renderLayers();
  });

  els.compareModeControls.addEventListener("click", (event) => {
    const button = event.target.closest("[data-compare-mode]");
    if (!button || button.disabled) {
      return;
    }
    state.compareMode = button.dataset.compareMode;
    resetView();
    renderLayers();
  });

  els.primaryOpacityRange.addEventListener("input", () => {
    state.primaryOpacity = Number(els.primaryOpacityRange.value) / 100;
    applyViewerOpacities();
  });

  els.secondaryOpacityRange.addEventListener("input", () => {
    state.secondaryOpacity = Number(els.secondaryOpacityRange.value) / 100;
    applyViewerOpacities();
  });

  els.toggleGuideDsm.addEventListener("change", () => {
    state.showGuideDsm = els.toggleGuideDsm.checked;
    renderLayers();
  });

  els.toggleGuideContours.addEventListener("change", () => {
    state.showGuideContours = els.toggleGuideContours.checked;
    renderLayers();
  });

  els.toggleChangeHighlight.addEventListener("change", () => {
    state.showChangeHighlight = els.toggleChangeHighlight.checked;
    if (state.showChangeHighlight) {
      state.compareMode = "single";
      state.secondaryLayerKey = state.primaryLayerKey;
      if (state.primarySurveyId === state.secondarySurveyId) {
        state.secondarySurveyId = preferredSecondarySurveyId();
      }
    }
    renderLayers();
  });

  els.areaSelect.addEventListener("change", () => updateArea(els.areaSelect.value));
  els.overviewInfoBtn.addEventListener("click", () => {
    state.overviewMode = "information";
    state.overviewIndexOpen = false;
    renderOverview();
    syncUrlState();
  });

  els.overviewSurveyBtn.addEventListener("click", () => {
    state.overviewMode = "survey";
    state.overviewIndexOpen = false;
    renderOverview();
    syncUrlState();
  });

  els.overviewHelpBtn.addEventListener("click", () => {
    state.overviewMode = "help";
    state.overviewIndexOpen = false;
    renderOverview();
    syncUrlState();
  });

  els.overviewIndexBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    state.overviewIndexOpen = !state.overviewIndexOpen;
    renderOverview();
  });

  document.addEventListener("click", (event) => {
    if (!state.overviewIndexOpen) return;
    if (els.overviewIndexMenu?.contains(event.target) || els.overviewIndexBtn?.contains(event.target)) return;
    state.overviewIndexOpen = false;
    renderOverview();
  });

  window.addEventListener("message", (event) => {
    if (event.data?.type !== "weather-dashboard-height") return;
    if (!Number.isFinite(event.data.height) || !els.weatherFrame) return;
    const nextHeight = Math.max(980, Math.ceil(event.data.height) + 8);
    if (Math.abs(nextHeight - state.weatherFrameHeight) < 24) return;
    state.weatherFrameHeight = nextHeight;
    els.weatherFrame.style.height = `${nextHeight}px`;
  });

  els.sectionSelect.addEventListener("change", () => {
    state.sectionId = els.sectionSelect.value;
    state.sectionHoverDistance = null;
    renderSections();
    syncUrlState();
  });

  els.sectionOrthoBtn.addEventListener("click", () => {
    state.sectionBasemap = "ortho";
    renderSections();
  });

  els.sectionDsmBtn.addEventListener("click", () => {
    state.sectionBasemap = "dsm";
    renderSections();
  });

  els.viewerFullscreenBtn.addEventListener("click", toggleViewerFullscreen);
  els.sectionFullscreenBtn.addEventListener("click", toggleSectionFullscreen);
  els.sectionDetails.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-section-insight]");
    if (!trigger) {
      return;
    }
    openSectionInsightOverlay(
      trigger.dataset.sectionInsightEyebrow || "Section Insight",
      trigger.dataset.sectionInsightTitle || "Insight",
      trigger.dataset.sectionInsightSummary || "",
      trigger.dataset.sectionInsightBody || ""
    );
  });
  els.sectionInsightOverlayClose.addEventListener("click", closeSectionInsightOverlay);
  els.sectionInsightOverlayBackdrop.addEventListener("click", closeSectionInsightOverlay);
  els.volumeImageryGrid?.addEventListener("click", (event) => {
    const compareTrigger = event.target.closest("[data-volume-compare-items]");
    if (compareTrigger) {
      const items = parseVolumeCompareItems(compareTrigger.dataset.volumeCompareItems);
      if (items.length) openVolumeComparePicker(compareTrigger.dataset.volumeCompareEyebrow || "Reference maps", compareTrigger.dataset.volumeCompareTitle || "Comparison set", compareTrigger.dataset.volumeCompareCaption || "", items);
      return;
    }
    const trigger = event.target.closest("[data-volume-lightbox-src]");
    if (!trigger) {
      return;
    }
    openVolumeImageLightbox(
      trigger.dataset.volumeLightboxEyebrow || "Reference map",
      trigger.dataset.volumeLightboxTitle || "Reference image",
      trigger.dataset.volumeLightboxCaption || "",
      trigger.dataset.volumeLightboxSrc || "",
      trigger.dataset.volumeLightboxAlt || trigger.dataset.volumeLightboxTitle || "Reference image"
    );
  });
  els.volumeTrendBody?.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-volume-lightbox-src]");
    if (!trigger) {
      return;
    }
    openVolumeImageLightbox(
      trigger.dataset.volumeLightboxEyebrow || "Trend analysis map",
      trigger.dataset.volumeLightboxTitle || "Trend analysis",
      trigger.dataset.volumeLightboxCaption || "",
      trigger.dataset.volumeLightboxSrc || "",
      trigger.dataset.volumeLightboxAlt || trigger.dataset.volumeLightboxTitle || "Trend analysis map",
      trigger.dataset.volumeLightboxLegend === "trend-map" ? state.volumeLightboxLegendItems : [],
      Number(trigger.dataset.volumeLightboxRotation || 0)
    );
  });
  document.addEventListener("click", (event) => {
    const comparisonButton = event.target.closest("[data-volume-comparison-id]");
    if (comparisonButton) {
      state.volumeComparisonId = comparisonButton.dataset.volumeComparisonId;
      state.volumeZoneId = null;
      renderVolume();
      return;
    }
    const zoneButton = event.target.closest("[data-volume-zone-id]");
    if (zoneButton) {
      state.volumeZoneId = zoneButton.dataset.volumeZoneId;
      renderVolume();
    }
  });
  els.volumeImageLightboxClose?.addEventListener("click", closeVolumeImageLightbox);
  els.volumeImageLightboxBackdrop?.addEventListener("click", closeVolumeImageLightbox);
  els.volumeImageLightboxZoomIn?.addEventListener("click", () => setVolumeImageLightboxZoom(state.volumeLightboxZoom * 1.2));
  els.volumeImageLightboxZoomOut?.addEventListener("click", () => setVolumeImageLightboxZoom(state.volumeLightboxZoom / 1.2));
  els.volumeImageLightboxReset?.addEventListener("click", () => setVolumeImageLightboxZoom(1));
  els.volumeComparePickerClose?.addEventListener("click", closeVolumeComparePicker);
  els.volumeComparePickerBackdrop?.addEventListener("click", closeVolumeComparePicker);
  els.volumeComparePickerReset?.addEventListener("click", resetVolumeComparePickerSelection);
  els.volumeComparePickerOpen?.addEventListener("click", openSelectedVolumeCompareItems);
  els.volumeComparePickerGrid?.addEventListener("click", (event) => {
    const card = event.target.closest("[data-volume-compare-index]");
    if (card) toggleVolumeComparePickerItem(Number.parseInt(card.dataset.volumeCompareIndex || "", 10));
  });
  els.volumeImageLightboxViewport?.addEventListener("wheel", (event) => {
    if (els.volumeImageLightbox?.classList.contains("hidden")) {
      return;
    }
    event.preventDefault();
    const direction = event.deltaY < 0 ? 1.12 : 1 / 1.12;
    setVolumeImageLightboxZoom(state.volumeLightboxZoom * direction);
  }, { passive: false });
  els.sectionComparisonSnapshotBtn?.addEventListener("click", () => {
    if (!state.sectionComparisonSnapshot) {
      return;
    }
    openSectionInsightOverlay(
      state.sectionComparisonSnapshot.eyebrow,
      state.sectionComparisonSnapshot.title,
      state.sectionComparisonSnapshot.summary,
      state.sectionComparisonSnapshot.body,
      true
    );
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeSectionInsightOverlay();
      closeVolumeImageLightbox();
    }
  });
  document.addEventListener("fullscreenchange", () => {
    updateViewerFullscreenButton();
    updateSectionFullscreenButton();
  });

  els.tabs.addEventListener("click", (event) => {
    const tab = event.target.closest(".tab");
    if (!tab) return;
    activateTab(tab.dataset.tab);
    scrollToActiveTabPanel(tab.dataset.tab);
    updateBackToTopVisibility();
  });

  els.backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });

  els.uploadSelectedFiles.addEventListener("click", () => {
    uploadSelectedFiles();
  });

  els.createSurveyBtn.addEventListener("click", () => {
    createSurveyRound();
  });

  els.saveAreaMetadataBtn.addEventListener("click", () => {
    saveAreaMetadata();
  });

  els.resetAreaMetadataBtn.addEventListener("click", () => {
    resetAreaMetadata();
  });

  els.saveVolumeBtn.addEventListener("click", () => {
    saveVolumeChange();
  });

  els.createAccessUserBtn?.addEventListener("click", () => {
    createAccessUser();
  });

  els.createInvitationBtn?.addEventListener("click", () => {
    createInvitation();
  });

  els.copyInvitationLinkBtn?.addEventListener("click", () => {
    copyInvitationLink();
  });

  els.invitationsGrid?.addEventListener("click", (event) => {
    const revokeButton = event.target.closest("[data-invitation-revoke]");
    if (revokeButton) {
      updateInvitation(revokeButton.dataset.invitationRevoke, "revoke");
      return;
    }
    const extendButton = event.target.closest("[data-invitation-extend]");
    if (extendButton) {
      const card = extendButton.closest("[data-invitation-card]");
      const durationDays = Number(card?.querySelector("[data-invitation-duration]")?.value || 7);
      updateInvitation(extendButton.dataset.invitationExtend, "extend", durationDays);
    }
  });

  els.accessUsersFilter?.addEventListener("input", () => {
    state.accessUsersFilter = els.accessUsersFilter.value.trim();
    renderAccessUsersAdmin();
  });

  els.accessUsersGrid?.addEventListener("click", (event) => {
    const updateButton = event.target.closest("[data-access-update]");
    if (updateButton) {
      updateAccessUser(updateButton.dataset.accessUpdate);
      return;
    }
    const deleteButton = event.target.closest("[data-access-delete]");
    if (deleteButton) {
      deleteAccessUser(deleteButton.dataset.accessDelete);
    }
  });

  els.adminModeToggle.addEventListener("click", () => {
    toggleAdminMode();
  });

  els.signOutBtn?.addEventListener("click", () => {
    signOut();
  });

  els.zoomInBtn.addEventListener("click", () => zoom(1.15));
  els.zoomOutBtn.addEventListener("click", () => zoom(1 / 1.15));
  els.resetViewBtn.addEventListener("click", resetView);

    [els.viewerBaseImage, els.viewerOverlayImage, els.viewerSliderImage].forEach((image) => {
      image.addEventListener("load", applyViewTransform);
    });

    [els.sectionBaseImage, els.sectionOverlayImage].forEach((image) => {
      image.addEventListener("load", () => {
        positionSectionHotspots();
        if (state.sectionArea && state.sectionRows?.length) {
          const section = state.sectionArea.sections.find((item) => item.id === state.sectionId) || state.sectionArea.sections[0];
          updateSectionMapMarker(state.sectionRows, section, state.sectionHoverDistance);
        }
      });
    });

    window.addEventListener("resize", () => {
      positionSectionHotspots();
      if (state.sectionArea && state.sectionRows?.length) {
        const section = state.sectionArea.sections.find((item) => item.id === state.sectionId) || state.sectionArea.sections[0];
        updateSectionMapMarker(state.sectionRows, section, state.sectionHoverDistance);
      }
    });

  els.viewerStage.addEventListener("pointerdown", (event) => {
    if (state.activeTouchGesture) {
      return;
    }
    if (event.target.closest("#transparencyControls")) {
      return;
    }
    state.viewerPointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (state.viewerPointers.size === 2) {
      beginViewerPinch();
      event.preventDefault();
      return;
    }
    if (state.compareMode === "slider") {
      const handleRect = els.sliderHandle.getBoundingClientRect();
      const insideHandle = event.clientX >= handleRect.left && event.clientX <= handleRect.right
        && event.clientY >= handleRect.top && event.clientY <= handleRect.bottom;
      if (insideHandle || state.scale <= 1) {
        state.isDraggingSwipe = true;
        state.activeViewerPointerId = event.pointerId;
        event.target.setPointerCapture?.(event.pointerId);
        event.preventDefault();
        updateSwipeFromClientX(event.clientX);
        return;
      }
    }
    if (state.scale <= 1) {
      return;
    }
    state.isPanning = true;
    state.activeViewerPointerId = event.pointerId;
    state.startX = event.clientX;
    state.startY = event.clientY;
    state.startPanX = state.panX;
    state.startPanY = state.panY;
    event.target.setPointerCapture?.(event.pointerId);
    event.preventDefault();
    applyViewTransform();
  });

  els.viewerStage.addEventListener("pointermove", (event) => {
    if (state.activeTouchGesture) {
      return;
    }
    if (state.viewerPointers.has(event.pointerId)) {
      state.viewerPointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    }
    if (state.viewerPointers.size >= 2 && state.pinchStartDistance) {
      updateViewerPinch();
      event.preventDefault();
      return;
    }
    if (state.activeViewerPointerId !== null && event.pointerId !== state.activeViewerPointerId) {
      return;
    }
    if (state.isDraggingSwipe) {
      event.preventDefault();
      updateSwipeFromClientX(event.clientX);
      return;
    }
    if (!state.isPanning) {
      return;
    }
    event.preventDefault();
    state.panX += event.clientX - state.startX;
    state.panY += event.clientY - state.startY;
    state.startX = event.clientX;
    state.startY = event.clientY;
    applyViewTransform();
  });

  const endPointerInteraction = (event) => {
    if (state.activeTouchGesture) {
      return;
    }
    state.viewerPointers.delete(event.pointerId);
    if (state.viewerPointers.size < 2) {
      state.pinchStartDistance = null;
      state.pinchStartCenter = null;
      state.pinchStageCenter = null;
    }
    if (state.activeViewerPointerId !== null && event.pointerId !== state.activeViewerPointerId) {
      return;
    }
    if (els.viewerStage.hasPointerCapture?.(event.pointerId)) {
      els.viewerStage.releasePointerCapture(event.pointerId);
    }
    if (els.sliderHandle.hasPointerCapture?.(event.pointerId)) {
      els.sliderHandle.releasePointerCapture(event.pointerId);
    }
    state.isPanning = false;
    state.isDraggingSwipe = false;
    state.activeViewerPointerId = null;
    applyViewTransform();
  };

  els.viewerStage.addEventListener("pointerup", endPointerInteraction);
  els.viewerStage.addEventListener("pointercancel", endPointerInteraction);
  els.viewerStage.addEventListener("dblclick", resetView);
  els.viewerStage.addEventListener("wheel", (event) => {
    event.preventDefault();
    zoom(event.deltaY < 0 ? 1.08 : 1 / 1.08);
  }, { passive: false });

  els.viewerStage.addEventListener("touchstart", handleViewerTouchStart, { passive: false });
  els.viewerStage.addEventListener("touchmove", handleViewerTouchMove, { passive: false });
  els.viewerStage.addEventListener("touchend", handleViewerTouchEnd, { passive: false });
  els.viewerStage.addEventListener("touchcancel", handleViewerTouchEnd, { passive: false });
}

function renderAll() {
  renderShellToolbar();
  fillSelect(els.surveySelect, currentProject().surveys.map((survey) => [survey.id, survey.label]), state.surveyId);
  fillSelect(els.areaSelect, areaSelectOptions(), state.areaId);
  fillSelect(els.sectionSelect, currentArea().sections.map((section) => [section.id, section.label]), state.sectionId);
  syncAdminVisibility();
  renderShellStage();
  renderActiveTab();
}

function renderActiveTab() {
  const renderers = {
    overview: renderOverview,
    areas: renderAreas,
    weather: renderWeather,
    panorama: renderPanorama,
    volume: renderVolume,
    layers: renderLayers,
    sections: renderSections,
    admin: () => {
      renderAdminIfEnabled();
      // This existing explanatory card belongs to the Admin panel; keep it
      // populated when that panel is opened without rebuilding it on every
      // client-facing tab render.
      if (els.workflowGrid) renderWorkflow();
    }
  };
  renderers[state.activeTab]?.();
}

function beginTabRender(tabName) {
  const version = (state.tabRenderVersions.get(tabName) || 0) + 1;
  state.tabRenderVersions.set(tabName, version);
  return {
    tabName,
    version,
    surveyId: state.surveyId,
    areaId: state.areaId,
    sectionId: state.sectionId
  };
}

function isCurrentTabRender(render) {
  return state.activeTab === render.tabName
    && state.tabRenderVersions.get(render.tabName) === render.version
    && state.surveyId === render.surveyId
    && state.areaId === render.areaId
    && state.sectionId === render.sectionId;
}

function renderShellToolbar() {
  const areaSelectEnabled = AREA_ENABLED_TOOLBAR_TABS.has(state.activeTab);
  const areaField = document.querySelector(".shell-toolbar__field--area");

  els.surveySelect.disabled = false;
  els.surveySelect.setAttribute("aria-disabled", "false");
  els.areaSelect.disabled = !areaSelectEnabled;
  els.areaSelect.setAttribute("aria-disabled", String(!areaSelectEnabled));

  document.querySelector(".shell-toolbar")?.classList.toggle("shell-toolbar--inactive", !areaSelectEnabled);
  areaField?.classList.toggle("hidden", !areaSelectEnabled);
}

async function renderShellStage() {
  const project = currentProject();
  const survey = currentSurvey();
  const area = currentArea();
  const activeTabMeta = activeTabShellMeta();
  const shellRoot = document.querySelector(".shell");
  const overviewHeroTabs = new Set(["overview", "areas", "weather"]);
  const stageSurvey = survey;
  const areaHeroEnabled = AREA_ENABLED_TOOLBAR_TABS.has(state.activeTab);
  const configuredAreaHero = configuredAreaHeroImage(survey.id, area.id);
  const useOverviewHero = overviewHeroTabs.has(state.activeTab) || (!configuredAreaHero && areaHeroEnabled);
  const configuredOverviewImage = configuredOverviewHeroImage(stageSurvey?.id || survey.id);
  const configuredAreaHeroDirection = configuredAreaHeroArtDirection(survey.id, area.id);
  if (shellRoot) {
    shellRoot.dataset.activeTab = state.activeTab;
    shellRoot.dataset.stageVisual = areaHeroEnabled && configuredAreaHero
      ? "area-hero"
      : useOverviewHero
        ? "overview-hero"
        : "none";
    shellRoot.dataset.heroArea = areaHeroEnabled && configuredAreaHero ? area.id : "";
    shellRoot.style.removeProperty("--area-hero-image-position");
    shellRoot.style.removeProperty("--area-hero-image-scale");
    shellRoot.style.removeProperty("--area-hero-backdrop-opacity");
    shellRoot.style.removeProperty("--area-hero-backdrop-blur");
    shellRoot.style.removeProperty("--area-hero-backdrop-scale");
    if (areaHeroEnabled && configuredAreaHero && configuredAreaHeroDirection) {
      if (configuredAreaHeroDirection.position) {
        shellRoot.style.setProperty("--area-hero-image-position", configuredAreaHeroDirection.position);
      }
      if (Number.isFinite(configuredAreaHeroDirection.scale)) {
        shellRoot.style.setProperty("--area-hero-image-scale", String(configuredAreaHeroDirection.scale));
      }
      if (Number.isFinite(configuredAreaHeroDirection.backdropOpacity)) {
        shellRoot.style.setProperty("--area-hero-backdrop-opacity", String(configuredAreaHeroDirection.backdropOpacity));
      }
      if (Number.isFinite(configuredAreaHeroDirection.backdropBlur)) {
        shellRoot.style.setProperty("--area-hero-backdrop-blur", `${configuredAreaHeroDirection.backdropBlur}px`);
      }
      if (Number.isFinite(configuredAreaHeroDirection.backdropScale)) {
        shellRoot.style.setProperty("--area-hero-backdrop-scale", String(configuredAreaHeroDirection.backdropScale));
      }
    }
  }

  els.shellStageEyebrow.textContent = activeTabMeta.eyebrow;
  els.shellStageTitle.textContent = activeTabMeta.title;
  els.shellStageSummary.textContent = activeTabMeta.summary;
  renderShellStageAction(stageSurvey);
  const useSummaryDock = ["volume", "layers", "sections"].includes(state.activeTab) && ["area1", "area3", "area4", "area7", "area8"].includes(area.id);
  if (els.shellStageSummaryDock) {
    els.shellStageSummaryDock.textContent = activeTabMeta.summary;
    els.shellStageSummaryDock.classList.toggle("hidden", !useSummaryDock);
    els.shellStageSummaryDock.setAttribute("aria-hidden", String(!useSummaryDock));
  }
  els.shellStageSummary.classList.toggle("hidden", useSummaryDock);
  els.shellStageSurvey.innerHTML = `
      <span class="shell-stage-pill__label">Survey Dates</span>
      <strong class="shell-stage-pill__value">${escapeHtml(shellStageSurveyLabel(project, stageSurvey, state.activeTab))}</strong>
    `;
  els.shellStageArea.innerHTML = `
    <span class="shell-stage-pill__label">Survey Area</span>
    <strong class="shell-stage-pill__value">${escapeHtml(`${area.overviewCode} - ${area.label}`)}</strong>
    <span class="shell-stage-pill__sub">${escapeHtml(area.zone)}</span>
  `;
  els.shellStageArea.classList.toggle("hidden", !(areaHeroEnabled && configuredAreaHero));

  if (useOverviewHero) {
    els.shellStageVisual.style.removeProperty("--shell-stage-visual-bg");
    const overviewImage = configuredOverviewImage || await resolveExistingAsset(
      surveyAssetCandidates(project.id, survey.id, area.id, "ortho.jpg")
    );
    if (overviewImage) {
      els.shellStageVisualImage.src = overviewImage;
      els.shellStageVisualImage.alt = `${project.name} overview aerial image`;
      els.shellStageVisual.classList.remove("hidden");
      els.shellStageVisual.setAttribute("aria-hidden", "false");
    } else {
      els.shellStageVisual.classList.add("hidden");
      els.shellStageVisual.setAttribute("aria-hidden", "true");
    }
  } else if (areaHeroEnabled && configuredAreaHero) {
    els.shellStageVisual.style.setProperty(
      "--shell-stage-visual-bg",
      `url("${configuredAreaHero.replace(/"/g, '\\"')}")`
    );
    els.shellStageVisualImage.src = configuredAreaHero;
    els.shellStageVisualImage.alt = `${project.name} ${area.label} area model`;
    els.shellStageVisual.classList.remove("hidden");
    els.shellStageVisual.setAttribute("aria-hidden", "false");
  } else {
    els.shellStageVisual.style.removeProperty("--shell-stage-visual-bg");
    els.shellStageVisual.classList.add("hidden");
    els.shellStageVisual.setAttribute("aria-hidden", "true");
  }
}

function configuredAreaHeroImage(surveyId, areaId) {
  return projectConfig.branding?.areaHeroImagesBySurvey?.[surveyId]?.[areaId] || "";
}

function configuredAreaHeroArtDirection(surveyId, areaId) {
  return projectConfig.branding?.areaHeroArtDirectionBySurvey?.[surveyId]?.[areaId] || null;
}

function configuredOverviewHeroImage(surveyId) {
  return projectConfig.branding?.overviewHeroImagePathBySurvey?.[surveyId]
    || projectConfig.branding?.overviewHeroImagePath
    || "";
}

function configuredSurveyViewerUrl() {
  return String(projectConfig.branding?.niraSurveyViewerUrl || "").trim();
}

function renderShellStageAction(survey) {
  if (!els.shellStageAction) {
    return;
  }
  const shouldShowAction = SURVEY_MODEL_TABS.has(state.activeTab);
  const viewerUrl = configuredSurveyViewerUrl();
  if (!shouldShowAction) {
    els.shellStageAction.innerHTML = "";
    els.shellStageAction.classList.add("hidden");
    els.shellStageAction.setAttribute("aria-hidden", "true");
    return;
  }
  if (viewerUrl) {
    els.shellStageAction.innerHTML = `
      <a
        class="shell-stage-action-link"
        href="${escapeAttr(viewerUrl)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span class="shell-stage-action-link__label">Explore 3D Survey Model</span>
        <span class="shell-stage-action-link__sub">Open the overall hosted 3D survey viewer. It may not represent the selected survey round or monitoring area.</span>
      </a>
    `;
  } else {
    els.shellStageAction.innerHTML = `
      <div class="shell-stage-action-link shell-stage-action-link--disabled" aria-disabled="true">
        <span class="shell-stage-action-link__label">3D Model Unavailable</span>
        <span class="shell-stage-action-link__sub">${escapeHtml(`No 3D model link is currently available for ${survey.shortDate || survey.label}.`)}</span>
      </div>
    `;
  }
  els.shellStageAction.classList.remove("hidden");
  els.shellStageAction.setAttribute("aria-hidden", "false");
}

function activeTabShellMeta() {
  const project = currentProject();
  const survey = currentSurvey();
  const area = currentArea();
  const section = currentArea().sections.find((item) => item.id === state.sectionId) || currentArea().sections[0];

  const metaByTab = {
    overview: {
      eyebrow: "FutureScaping Labs",
      title: "Monitoring System",
      summary: "Visual change monitoring for coastal landscapes."
    },
    areas: {
      eyebrow: "Monitoring Areas",
      title: "Explore Areas",
      summary: `Move through ${area.label} and jump into imagery, section profiles, and tracked change from one monitoring area at a time.`
    },
    weather: {
      eyebrow: "Environmental Context",
      title: "Survey Conditions",
      summary: "Weather, tide, and timing context help explain what the landscape was doing when this survey round was captured."
    },
    panorama: {
      eyebrow: "Immersive Area Tour",
      title: "Panorama Viewer",
      summary: `Open a hosted 360 tour for ${area.label} so clients can look around the area directly and, where available, move back through time inside the same experience.`
    },
    volume: {
      eyebrow: "Change Reporting",
      title: "Change Metrics",
      summary: "Quantified change sits beside the imagery so clients can move quickly from visible change to measured change."
    },
    layers: {
      eyebrow: "Image Comparison",
      title: "Compare Change",
      summary: "Switch survey dates, compare layers, and inspect visible landscape change in the main viewing stage."
    },
    sections: {
      eyebrow: "Section Profiles",
      title: "Section Profiles",
      summary: `Follow ${section.label} through ${area.label} to inspect repeatable profile readings along the same fixed line through time.`
    },
    admin: {
      eyebrow: "Internal Tools",
      title: "Admin Tools",
      summary: "Internal upload, intake, and survey management tools for preparing monitoring data behind the client-facing experience."
    }
  };

  return metaByTab[state.activeTab] || metaByTab.overview;
}

function shellStageSurveyLabel(project, survey, activeTab = state.activeTab) {
  if (["overview", "areas", "weather"].includes(activeTab)) {
    return formatOverviewSurveyDate(survey);
  }
  if (AREA_ENABLED_TOOLBAR_TABS.has(activeTab)) {
    return survey.shortDate || survey.label;
  }
  const comparisonSurvey = activeComparisonSurvey(project, survey);
  if (!comparisonSurvey) {
    return survey.shortDate || survey.label;
  }
  return `${comparisonSurvey.shortDate || comparisonSurvey.label} vs ${survey.shortDate || survey.label}`;
}

function formatOverviewSurveyDate(survey) {
  const start = String(survey?.dateFrom || "").trim();
  const end = String(survey?.dateTo || "").trim();
  if (!start) {
    return survey?.shortDate || survey?.label || "";
  }
  const startDate = new Date(`${start}T12:00:00`);
  const endDate = end ? new Date(`${end}T12:00:00`) : null;
  if (Number.isNaN(startDate.getTime())) {
    return survey?.shortDate || survey?.label || "";
  }
  const month = startDate.toLocaleString("en-GB", { month: "long" });
  const year = startDate.getFullYear();
  const startDay = startDate.getDate();
  const endDay = endDate && !Number.isNaN(endDate.getTime()) ? endDate.getDate() : null;
  if (endDay && endDay !== startDay) {
    return `${startDay}-${endDay} ${month} ${year}`;
  }
  return `${startDay} ${month} ${year}`;
}

function latestSurvey(project = currentProject()) {
  return [...(project?.surveys || [])]
    .sort((left, right) => String(left.dateFrom || "").localeCompare(String(right.dateFrom || "")))
    .at(-1) || project?.surveys?.[0];
}

async function renderOverview() {
  const project = currentProject();
  const survey = currentSurvey();
  const overviewMode = getOverviewModePayload(project);
  els.projectTitle.textContent = project.name;
  els.projectSummary.textContent = project.description;
  els.overviewHeroTitle.textContent = overviewMode.heroTitle;
  els.overviewHeroText.textContent = overviewMode.heroText;
  els.overviewStoryTitle.textContent = overviewMode.storyTitle;
  els.overviewContentsTitle.textContent = "Contents";
  els.overviewContentsLead.textContent = overviewMode.contentsSubtext;
  els.overviewContentsSubtext.textContent = overviewMode.contentsSubtext;
  els.overviewInfoBtn.classList.toggle("active", state.overviewMode === "information");
  els.overviewSurveyBtn.classList.toggle("active", state.overviewMode === "survey");
  els.overviewHelpBtn.classList.toggle("active", state.overviewMode === "help");
  els.overviewIndexBtn.classList.toggle("active", state.overviewIndexOpen);
  els.overviewIndexBtn.setAttribute("aria-expanded", state.overviewIndexOpen ? "true" : "false");
  els.overviewIndexMenu.classList.toggle("hidden", !state.overviewIndexOpen);
  els.overviewIndexMenu.setAttribute("aria-hidden", state.overviewIndexOpen ? "false" : "true");

  setOverviewGlance(overviewMode.glance);

  els.overviewContentsGrid.innerHTML = overviewMode.story.map((item, index) => `
    <button class="overview-index-item" type="button" data-story-target="${escapeHtml(item.id || `section-${index + 1}`)}">
      <span class="overview-index-item__number">Section ${String(index + 1).padStart(2, "0")}</span>
      <span class="overview-index-item__title">${escapeHtml(item.title)}</span>
    </button>
  `).join("");
  els.overviewContentsGrid.querySelectorAll("[data-story-target]").forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.dataset.storyTarget;
      state.overviewIndexOpen = false;
      renderOverview();
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  });

  els.overviewStory.innerHTML = overviewMode.story.map((item, index) => `
    <article id="${escapeHtml(item.id || `section-${index + 1}`)}" class="card overview-story-card">
      <p class="eyebrow">Section ${String(index + 1).padStart(2, "0")}</p>
      <h3>${escapeHtml(item.title)}</h3>
      ${item.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
    </article>
  `).join("");

  els.overviewAreasSubtext.textContent = `The monitoring programme currently covers ${areas().length} mapped areas across ${project.site.name}.`;
  const overviewAreas = areas();
  els.overviewAreaFilters.innerHTML = [
    `<button class="chip ${state.overviewAreaFilter === "all" ? "active" : ""}" type="button" data-overview-filter="all">All areas</button>`,
    `<button class="chip ${state.overviewAreaFilter === "day1" ? "active" : ""}" type="button" data-overview-filter="day1">Day 1</button>`,
    `<button class="chip ${state.overviewAreaFilter === "day2" ? "active" : ""}" type="button" data-overview-filter="day2">Day 2</button>`,
    `<button class="chip ${state.overviewAreaFilter === "lowtide" ? "active" : ""}" type="button" data-overview-filter="lowtide">Closest to low tide</button>`,
    ...overviewAreas.map((area, index) => `<button class="chip ${state.overviewAreaFilter === area.id ? "active" : ""}" type="button" data-overview-filter="${escapeHtml(area.id)}">A${index + 1}</button>`)
  ].join("");
  els.overviewAreaFilters.querySelectorAll("[data-overview-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.overviewAreaFilter = button.dataset.overviewFilter;
      renderOverview();
    });
  });

  let filteredOverviewAreas = overviewAreas;
  if (state.overviewAreaFilter === "day1" || state.overviewAreaFilter === "day2") {
    filteredOverviewAreas = overviewAreas.filter((area) => area.filterKey === state.overviewAreaFilter);
  } else if (state.overviewAreaFilter === "lowtide") {
    filteredOverviewAreas = [...overviewAreas].sort((a, b) => Math.abs(a.midOffsetMinutes) - Math.abs(b.midOffsetMinutes));
  } else if (state.overviewAreaFilter !== "all") {
    filteredOverviewAreas = overviewAreas.filter((area) => area.id === state.overviewAreaFilter);
  }

  els.overviewAreaGrid.innerHTML = filteredOverviewAreas.map((area, index) => `
    <article class="card overview-area-card overview-area-card--${area.statusTone || overviewAreaTone(area.id, index)}">
      <div class="overview-area-card__top">
        <div>
          <p class="eyebrow">${escapeHtml(area.overviewCode)} - ${escapeHtml(area.day)}</p>
          <h3>${escapeHtml(area.label)}</h3>
        </div>
        <span class="overview-area-pill overview-area-pill--${escapeHtml(area.statusTone || "cyan")}">${escapeHtml(area.statusLabel)}</span>
      </div>
      <p class="overview-area-card__summary">${escapeHtml(area.summary)}</p>
      <div class="overview-area-card__stats">
        <div><span class="muted">Flight window</span><strong>${escapeHtml(area.start)}-${escapeHtml(area.finish)}</strong></div>
        <div><span class="muted">Area size</span><strong>${escapeHtml(area.size)}</strong></div>
        <div><span class="muted">Low tide relationship</span><strong>${escapeHtml(area.launchOffset)}</strong></div>
        <div><span class="muted">Tidal window</span><strong>${escapeHtml(area.tideWindow)}</strong></div>
      </div>
      <div class="overview-area-timeline">
        <div class="overview-area-timeline__labels">
          <span>Earlier</span>
          <span>Low tide</span>
          <span>Later</span>
        </div>
        <div class="overview-area-timeline__track">
          <div class="overview-area-timeline__marker" style="left:${timelineMarkerPosition(area.midOffsetMinutes)}%"></div>
        </div>
        <p class="overview-area-timeline__caption">Marker based on mid-flight position in relation to the low-tide window.</p>
      </div>
      <div class="overview-area-tags">
        ${area.tags.map((tag) => `<span class="overview-tag">${escapeHtml(tag)}</span>`).join("")}
      </div>
      <div class="overview-area-card__footer">
        <span>${escapeHtml(area.cardNote)}</span>
        <button class="overview-area-link" type="button" data-overview-area="${escapeHtml(area.id)}">Open details and compare rounds</button>
      </div>
    </article>
  `).join("");
  els.overviewAreaGrid.querySelectorAll("[data-overview-area]").forEach((button) => {
    button.addEventListener("click", () => {
      updateArea(button.dataset.overviewArea);
      activateTab("areas");
      requestAnimationFrame(() => {
        els.selectedAreaPanel?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  });

  els.surveyReadinessGrid.innerHTML = [
    metric("Track movement", "See where bars and channels shift", "Look for visible movement between one survey and the next."),
    metric("Work by area", "Focus on one stretch of estuary at a time", "Each monitoring area can be explored on its own without losing the bigger picture."),
    metric("Use cross-sections", "Check where the ground rises and falls", "Cross-sections show the shape of the estuary along a fixed line."),
    metric("Use aerial views", "Inspect the estuary closely", "Zoom in on aerial imagery, elevation colour maps, and contour views.")
  ].join("");

  els.surveyReadinessDetails.innerHTML = [
    detail("What to look for", "Focus on where sandbanks, channels, and exposed ground appear to shift between one survey and the next."),
    detail("Why low tide matters", "The surveys are most useful when more of the estuary bed is exposed, because that is where movement is easiest to see."),
    detail("How this helps", "This gives a clearer picture of what is changing, where access may be affected, and where further attention may be needed.")
  ].join("");

  els.timeline.innerHTML = [
    `<div class="timeline-item"><div><strong>1.</strong></div><div>Start with <strong>Survey Areas</strong> and choose the part of the estuary you want to look at.</div></div>`,
    `<div class="timeline-item"><div><strong>2.</strong></div><div>Open <strong>Compare</strong> to inspect aerial imagery, elevation colour maps, contour views, and visual comparisons in detail.</div></div>`,
    `<div class="timeline-item"><div><strong>3.</strong></div><div>Use <strong>Sections</strong> when you want to understand the height and shape of the ground along a fixed line.</div></div>`,
    `<div class="timeline-item"><div><strong>4.</strong></div><div>Use <strong>Information</strong> and <strong>Help</strong> whenever you want the project story or a plain-English guide.</div></div>`
  ].join("");

  enhanceOverviewGlanceWithConfirmedTides(survey, overviewMode.glance, state.overviewMode);
}

const INFORMATION_STORY = [
  {
    id: "about",
    title: "About the Project",
    paragraphs: [
      "This estuary monitoring project is a structured drone survey programme delivered by FutureScaping for a harbour and coastal client.",
      "Its purpose is to monitor how the estuary changes over time, with particular focus on the movement of sandbanks, sandbars, and exposed intertidal sediment. By repeating surveys across the year, the project builds a clearer picture of where material is shifting, how quickly those changes are happening, and how the shape of the estuary is evolving.",
      "This is not a one-off snapshot. It is designed as an ongoing monitoring programme, beginning with 14 surveys across a year, so that patterns can be tracked through time rather than guessed from isolated observations."
    ]
  },
  {
    id: "why",
    title: "Why the Estuary is Being Monitored",
    paragraphs: [
      "The estuary is a dynamic environment. Channels shift, sandbanks move, and the navigable routes into the harbour can change over time.",
      "One of the main practical drivers is navigation. The harbour needs to remain accessible for the fishing community, tourism, commercial activity, and general harbour use. Sediment movement affects where channels remain open and where dredging may be needed.",
      "The project is intended to help the client team understand where sandbars and sandbanks are moving, how quickly those changes are taking place, which areas appear more stable, and where dredging effort may need to be focused.",
      "There is also an environmental benefit to better monitoring. If dredging can be guided by clearer evidence, it may help reduce unnecessary work and minimise avoidable disturbance within the estuary."
    ]
  },
  {
    id: "process",
    title: "How the Survey Process Works",
    paragraphs: [
      "The project uses drone photogrammetry to capture large numbers of overlapping aerial photographs across the estuary during low tide.",
      "Those photographs are then processed to create outputs such as high-resolution aerial imagery, 3D surface models, elevation-based visualisations, and comparison material that can be reviewed over time.",
      "By repeating this process on a regular basis, it becomes possible to compare one survey against another and identify areas of movement, stability, erosion, accretion, and change."
    ]
  },
  {
    id: "tide",
    title: "Why Low Tide Matters",
    paragraphs: [
      "The project depends on surveying the estuary at low tide, because that is when the sandbanks, bars, and intertidal surfaces are most exposed.",
      "At first, it seemed likely that the estuary could be covered within a single workable tide window. In reality, the first survey showed that the usable period is much tighter than it appears on paper once travel time, battery changes, launch positions, weather, and access are all factored in.",
      "Although the project has generally worked around a period of roughly two to two and a half hours either side of low tide, the practical window for the best results can be much narrower depending on conditions and survey logistics."
    ]
  },
  {
    id: "planning",
    title: "Planning the Survey Programme",
    paragraphs: [
      "A lot of work went into testing the survey method before the first full scan was carried out.",
      "This included trialling different side overlap settings, different flight heights, different flight speeds, and different assumptions about how the estuary could be divided into workable survey areas.",
      "One of the key balances was between capture quality and survey efficiency. Higher side overlap means more flight lines, more passes, more time in the air, and a longer overall survey.",
      "The first practical testing phase was crucial because it showed that the technical method would work, but it also revealed that real-world logistics across the estuary would be a much bigger challenge than first expected."
    ]
  },
  {
    id: "evolved",
    title: "How the Workflow Evolved",
    paragraphs: [
      "The original survey concept was simpler than the final version used on site.",
      "At the start, the estuary had been divided into four larger areas. Once test flights and site experience were brought into the process, it became clear that this layout was not realistic.",
      "The estuary is wide in places, and some areas cannot be surveyed properly from a single position while maintaining safe and compliant drone operations. This led to the survey structure being broken down into eight areas instead of four, particularly where wider sections needed to be split to preserve visual line of sight.",
      "The project scope also extended further up the estuary, which added further operational complexity but gave a more complete picture of wider sediment movement."
    ]
  },
  {
    id: "challenges",
    title: "Operational Challenges on Site",
    paragraphs: [
      "The first full survey showed very clearly that the estuary is much harder to cover in reality than it appears on a map.",
      "One of the biggest operational challenges was simply moving between areas. Every relocation between launch points took longer than expected, whether by car, bike, or on foot. Battery changes, setup time, and access delays all added pressure.",
      "The survey became a constant balance between catching the tide at the right stage, reaching the next launch point in time, maintaining safe operations, and trying to maximise useful flying time before conditions changed again.",
      "The upper estuary also brought different access issues from the lower sections, and some routes that looked straightforward on a map proved awkward, soft, or time-consuming on the ground."
    ]
  },
  {
    id: "photogrammetry",
    title: "How Photogrammetry Works",
    paragraphs: [
      "Photogrammetry is the process of building accurate mapped outputs from large numbers of overlapping photographs.",
      "As the drone flies its survey pattern, it captures images with enough overlap for software to identify common visual points between them. Those shared points are then used to tie the imagery together into larger mapped surfaces and 3D reconstructions.",
      "This works particularly well where the ground has visible texture, stable detail, and enough consistent surface information for the software to recognise."
    ]
  },
  {
    id: "water",
    title: "Why Open Water Is Difficult",
    paragraphs: [
      "One of the most important practical lessons from the first survey was the difference between exposed land and open water.",
      "Photogrammetry relies on matching stable visual features from one image to the next. Water does not behave like that. It is constantly moving, reflecting light differently, and often presenting very little fixed detail for software to recognise.",
      "As a result, open water areas can produce unreliable reconstruction if treated the same way as land. That is a normal limitation of photogrammetry in environments that include moving water.",
      "For this monitoring programme, that limitation is manageable because the most important outputs come from the exposed intertidal ground and sediment visible around low tide."
    ]
  },
  {
    id: "limits",
    title: "Understanding the Limits of the Data",
    paragraphs: [
      "Like any monitoring method, drone photogrammetry has strengths and limitations.",
      "The outputs are strongest where the survey surface is exposed, textured, stable, and clearly visible during low tide. The limitations become more obvious around moving water, water edges, reflective surfaces, and areas where the software cannot find stable visual reference points.",
      "The project is not about claiming that every part of the estuary can be modelled equally well. It is about using the method intelligently to extract the most meaningful information from the areas where it is strongest."
    ]
  },
  {
    id: "contours",
    title: "Why Some Contours and Elevation Outputs Are Filtered",
    paragraphs: [
      "Where moving water is included in the captured imagery, the resulting height calculations can become highly unstable.",
      "This can lead to false spikes or false depressions in the data, sometimes producing clearly unrealistic values that do not represent the true surface of the estuary. Because of that, some contour and elevation outputs have been filtered or clipped so that misleading artefacts do not dominate the final maps.",
      "This is not about hiding data. It is about presenting terrain information in a way that is useful and honest, rather than allowing false artefacts to overwhelm the outputs."
    ]
  },
  {
    id: "models",
    title: "Why Some 3D Models Are Simplified",
    paragraphs: [
      "The original photogrammetry models are extremely large and detailed. While that is excellent for analysis, it is not always suitable for a smooth online viewing experience.",
      "To make the project accessible through 3DVista, the models included within the tour have been reduced and simplified so that they load more reliably and perform better across devices.",
      "This is a practical trade-off between detail and usability. The lighter models remain useful for interpretation and storytelling, while more detailed versions are available when closer inspection is needed."
    ]
  },
  {
    id: "nira",
    title: "Why a High-Resolution Model Also Exists",
    paragraphs: [
      "Alongside the lighter 3DVista models, a separate high-resolution model is available through Nira.",
      "This version preserves far more of the original detail and is better suited to close inspection, detailed viewing, and more intensive exploration.",
      "In simple terms, 3DVista is used for accessible, smooth, client-friendly viewing, while Nira provides a higher-detail companion model for more in-depth inspection."
    ]
  }
];

const HELP_STORY = [
  {
    id: "quick-start",
    title: "Quick Start",
    paragraphs: [
      "If this is your first time using the project, start with Overview so you can understand the survey round, the monitored areas, and the main purpose of the work.",
      "Then use Survey Areas to move into one monitored part of the estuary, Compare to inspect imagery and change, Sections to read fixed profile lines, and Volume Change when measured sandbar results are available.",
      "Open Information for the stable project story, Survey Notes for round-specific lessons from the field, and Help whenever you need guidance."
    ]
  },
  {
    id: "main-menu",
    title: "Main Menu Guide",
    paragraphs: [
      "Overview is the main starting point for the project. It gives you the broad survey picture, the current round, and the context for the monitoring work.",
      "Survey Areas lets you move into one monitored location at a time. Weather shows tide and weather context for the selected survey round.",
      "Compare, Sections, and Volume Change are the main interpretation tools. Information explains the wider project background, Survey Notes captures what was learned in each round, and Help explains how to use the system."
    ]
  },
  {
    id: "areas",
    title: "Areas",
    paragraphs: [
      "The Areas menu lets you jump directly into a monitored part of the estuary.",
      "Current areas are labelled A1, A2, A3, A4, A5, A6, A7, and A8.",
      "Use Areas when you want to focus on one location and use the detailed area tools."
    ]
  },
  {
    id: "area-tools",
    title: "Area Tools Guide",
    paragraphs: [
      "When you open an area, the main tools each answer a slightly different question.",
      "Compare is best for visual before-and-after work using aerial imagery, colour elevation, contours, overlay, swipe, and highlight change. Sections is best for following one fixed line and seeing how ground height changes along it between survey rounds.",
      "Volume Change is the place for measured sandbar gain and loss once those results have been prepared. It is normal to move between these tools when trying to understand one part of the estuary properly."
    ]
  },
  {
    id: "sections",
    title: "How to Use Sections",
    paragraphs: [
      "Open the Sections tab inside an area to view fixed section lines and their profile graphs.",
      "Choose Section 1, 2, or 3, view where that line runs across the map, and then move across the chart to follow the same point on the section line. Click on the profile when you want to lock a specific point in place and compare that exact position between survey rounds.",
      "The grey cards underneath become much more useful once a point is locked, because they summarise the measured difference, local trend, and quick visual guide for that spot. Use Sections when you want a measured cross-section through the estuary surface rather than a broad visual overview."
    ]
  },
  {
    id: "compare",
    title: "How to Use Compare and Highlight Change",
    paragraphs: [
      "Use Compare when you want to place two survey rounds or two view types side by side in a single workspace.",
      "Single View is the cleanest starting point. Overlay and Swipe are useful when you want to inspect one shoreline, sand edge, or channel boundary closely. Highlight Change is a guided view that helps draw attention to likely movement between the two rounds.",
      "Use these tools when you want to focus on what has shifted or changed rather than just viewing one survey on its own."
    ]
  },
  {
    id: "volume-change",
    title: "How to Use Volume Change",
    paragraphs: [
      "Volume Change is designed to explain how much sand or sediment appears to have been added, removed, or left in overall balance within a monitored sandbar area.",
      "It is best treated as a measured reporting tool rather than a general browsing view. The preview maps show where the monitored zone sits, while the figures explain the amount of material change in plain-English terms.",
      "As more areas are processed, this section will become the clearest place to understand sandbar build-up, loss, and longer-term movement between survey rounds."
    ]
  },
  {
    id: "mobile",
    title: "How to Navigate on Phone",
    paragraphs: [
      "On mobile, use the menu button to open the main navigation.",
      "Once inside an area, use the lower navigation bar to switch between the available tools such as Compare, Sections, and Volume Change.",
      "If the screen feels crowded, close the main menu before exploring and focus on one tool at a time."
    ]
  },
  {
    id: "important-notes",
    title: "Important Things to Understand",
    paragraphs: [
      "Open water is not captured as reliably as exposed land or sand, so some outputs may be simplified or filtered where water creates misleading results.",
      "Some models are lighter simplified versions to keep the project smooth and responsive, while the higher-resolution model is available when more detail is needed.",
      "Different tools answer different questions, so it is normal for one view to be better suited to one task than another."
    ]
  },
  {
    id: "common-questions",
    title: "Common Questions and Answers",
    paragraphs: [
      "Where should I start? Start with Overview if you are new to the project.",
      "How do I look at a specific part of the estuary? Open Survey Areas and choose the area you want.",
      "How do I see a cross-section through the ground? Open an area and choose Sections.",
      "How do I compare two views? Open Compare and then choose Single View, Overlay, Swipe, or Highlight Change.",
      "How do I understand sandbar gain or loss? Open Volume Change when a measured comparison has been prepared.",
      "Where do I learn about the project itself? Open Information for the stable story or Survey Notes for round-specific learning."
    ]
  }
];

const SURVEY_SPECIFIC_OVERVIEW = {
  "2026-03-22": {
    heroTitle: "What the first full scan taught us",
    heroText: "This survey-specific view turns the baseline scan into a lessons-learned record. It keeps the general project story separate from what the team actually discovered while running the first full estuary survey.",
    storyTitle: "Survey Round 1 Learnings",
    contentsSubtext: "Use this view to track what worked, what slowed the team down, and what changed in the field approach afterwards.",
    glance: [
      ["Survey window", "22-23 Mar 2026"],
      ["What it proved", "Full-estuary coverage was workable"],
      ["Main friction", "Access and timing took longer than expected"],
      ["Key learning", "Route planning had to follow the tide more tightly"],
      ["Best outcome", "Repeatable outputs across all 8 areas"],
      ["What changed next", "The April repeat used a much smarter route"]
    ],
    story: [
      {
        id: "round1-purpose",
        title: "What Survey Round 1 Proved",
        paragraphs: [
          "The first full scan showed that the estuary could be surveyed as one joined-up monitoring programme rather than a set of disconnected experiments.",
          "It also proved that the outputs were worth chasing. The imagery, sections, and repeat-survey comparisons all had real value once the areas had been processed and lined up properly."
        ]
      },
      {
        id: "round1-what-worked",
        title: "What Worked Well",
        paragraphs: [
          "The baseline round captured all eight monitored areas and created a proper starting point for repeat survey work.",
          "It also highlighted which areas were strongest near low tide, which areas held water for longer, and where the sandbars and exposed surfaces were most useful for future change tracking."
        ]
      },
      {
        id: "round1-what-did-not",
        title: "What Did Not Work So Well",
        paragraphs: [
          "The first full scan took longer on the ground than expected. Access, parking, walking time, and moving between both sides of the estuary all had a bigger effect on the day than the desk planning suggested.",
          "That meant some areas drifted away from their ideal tide windows, even though the technical flying itself was successful."
        ]
      },
      {
        id: "round1-lessons",
        title: "What We Learned From The First Scan",
        paragraphs: [
          "The biggest lesson was that route planning matters just as much as the flying settings. Tide timing, launch points, travel time, and safe access all needed to be treated as part of the survey method, not as side details.",
          "That baseline experience is what shaped the much more deliberate April repeat route."
        ]
      },
      {
        id: "round1-next-time",
        title: "What Could Be Improved Next Time",
        paragraphs: [
          "Future rounds needed cleaner day planning, better grouping of nearby areas, and a more tactical approach to when each side of the estuary should be surveyed.",
          "That is exactly what Survey Round 2 started testing."
        ]
      }
    ]
  },
  "2026-04-18": {
    heroTitle: "What Survey Round 2 improved in the field",
    heroText: "This survey-specific view captures what the April repeat taught us. The permanent project story stays the same, but this round shows how the team refined access, route planning, and tide timing after learning from the first full scan.",
    storyTitle: "Survey Round 2 Learnings",
    contentsSubtext: "Use this view to see what went more smoothly, which tide windows were strongest, and how the route would be changed again for the next survey.",
    glance: [
      ["Survey window", "18-19 Apr 2026"],
      ["Day 1 focus", "Upper reach down toward the inner flats"],
      ["Day 2 focus", "Outer estuary and cross-estuary transfer"],
      ["Best low-water blocks", "Area 4 Day 1 and Area 3 Day 2"],
      ["Main issue", "Outer areas still drifted later than ideal"],
      ["Next change", "Split future days more clearly by estuary side"]
    ],
    story: [
      {
        id: "round2-overview",
        title: "What Survey Round 2 Was Trying To Improve",
        paragraphs: [
          "Survey Round 2 built directly on the first full scan. By April, the team already understood more about where to park, where to launch from, which parts of the estuary emptied first, and how long the travel links between areas really took.",
          "The aim was not just to repeat March, but to improve the tide timing and make better use of the estuary-side access patterns that had become clearer after the baseline round."
        ]
      },
      {
        id: "round2-day1",
        title: "Day 1 Worked Well Down The Estuary",
        paragraphs: [
          "Day 1 started early at the upper end of the estuary, which worked well because the water had already started draining and the sandbars were becoming visible. That let the team move through Areas 8 and 7 at a reasonable speed and get back to Area 4 close to low tide, which was one of the key goals for the day.",
          "By the time the team reached Area 6, the water was still low enough to walk onto the central sandbar. That would have been impossible, or at least far less practical, during the first scan, so it was a clear sign that the repeat route and timing were already improving."
        ]
      },
      {
        id: "round2-day2",
        title: "Day 2 Was More Experimental",
        paragraphs: [
          "Day 2 tested a different movement pattern because the team needed to work across both sides of the estuary. The route still used driving, but also brought in a cross-estuary transfer, which helped connect the lower-estuary areas in a more flexible way.",
          "Area 1 was still surveyed well before low tide because the water remained high for longer than hoped, even after waiting to expose more of the outer flats. Area 3 then worked better once the cross-estuary transfer was used, and Area 5 improved again because the alternative access route avoided the worst of the soft mud."
        ]
      },
      {
        id: "round2-what-worked",
        title: "What Worked Better Than The First Scan",
        paragraphs: [
          "The second round was smoother because the team was no longer guessing the route. The practical knowledge from the first survey made the driving, stopping, launch planning, and area grouping much more efficient.",
          "Area 4 on Day 1 and Area 3 on Day 2 were especially strong because they sat much closer to low water and gave cleaner exposed-ground comparison windows."
        ]
      },
      {
        id: "round2-what-did-not",
        title: "What Still Did Not Land Perfectly",
        paragraphs: [
          "The outer areas were still the hardest to line up perfectly with low tide. Area 2 ended up later than ideal, and by that point the water had already pushed back in enough to make the repeat window less useful than hoped.",
          "Area 1 also stayed higher in the tide cycle than would be ideal for maximum exposure, which means some features would still be worth revisiting later in the tide if future logistics allow it."
        ]
      },
      {
        id: "round2-next-time",
        title: "How The Route Would Change Next Time",
        paragraphs: [
          "Looking back, the next repeat survey would probably split the estuary days more deliberately. One day would start at the outer entrance, then move through the central reach and the cross-estuary transfer, and then catch the upper access side later because Area 8 appears to stay exposed for longer.",
          "The other day would begin on the inner side, aim to hit Area 4 shortly before low tide, and then work upriver through Areas 7 and 6 while the water is still well out. That should give a cleaner match between access logic and the tide window for each side of the estuary."
        ]
      }
    ]
  },
  "2026-06-16": {
    heroTitle: "What Survey Round 3 proved about route planning",
    heroText: "This survey-specific view captures what the June repeat taught us after a longer-than-intended gap between rounds. More importantly, it shows that the route logic for future scans is now much clearer and more reliable.",
    storyTitle: "Survey Round 3 Learnings",
    contentsSubtext: "Use this view to see how the team handled the long wait for a weather window, what changed in the route planning, and why this round now feels like a turning point for future survey days.",
    glance: [
      ["Survey window", "16-17 Jun 2026"],
      ["Main delay", "Long gap caused by weather and tide mismatch"],
      ["Day 1 route", "Outer western reach first, then work inland"],
      ["Day 2 route", "Outer entrance first, then work inland"],
      ["Best outcome", "Completed in two days despite uncertain weather"],
      ["Next change", "Keep the new outward-to-inland route pattern"]
    ],
    story: [
      {
        id: "round3-overview",
        title: "Why This Round Mattered So Much",
        paragraphs: [
          "Survey Round 3 followed a much longer gap than originally intended. The aim had been to keep the repeat interval closer to around 30 days, but the tides and the weather did not align well enough for that to happen.",
          "By the time the June survey went ahead, the gap had stretched to roughly 50 days. That made it important to return to the estuary and secure the next full dataset, even though the forecast window became less comfortable only a few days before the survey."
        ]
      },
      {
        id: "round3-weather",
        title: "Weather Stayed Under Review The Whole Time",
        paragraphs: [
          "The forecast had looked more favourable earlier on, but the workable window narrowed shortly before the survey. Even so, the decision was made to proceed, with the understanding that a third day would be used if necessary rather than lose the opportunity altogether.",
          "In practice, both days remained workable. There were gusts, some very light rain, and a few moments where low cloud or mist triggered visibility warnings from the drone, but the aircraft performed well overall and the imagery stayed clear enough to keep the survey moving."
        ]
      },
      {
        id: "round3-route",
        title: "The Route Was Reworked Around How The Estuary Fills",
        paragraphs: [
          "One of the biggest changes in June was the route logic. In earlier rounds, some of the more seaward areas had often been left until later, but by that stage the lower estuary can refill quickly enough to weaken the comparison window.",
          "For this round, Day 1 began on the outer western reach and then worked inland. Day 2 began on the outer entrance and then also worked inland. That meant the more seaward blocks were captured earlier, around an hour and a half before low tide, giving a better chance of seeing more of the outer exposed ground before the water pushed back in."
        ]
      },
      {
        id: "round3-tide-window",
        title: "The Tide Strategy Was More Deliberate",
        paragraphs: [
          "The normal target window still sits roughly around two hours before to two hours after low tide, but this round showed that the outer areas benefit from being flown earlier within that range. Starting them well before low water gave a stronger view of the sea-edge features than waiting until later in the cycle.",
          "At the same time, the inland areas such as Areas 7 and 8 appear to remain usable for longer after low tide because the estuary refills there more slowly. That balance worked well across both June survey days and helped the team use the tide more effectively than in the earlier rounds."
        ]
      },
      {
        id: "round3-access",
        title: "Access Planning Also Became Clearer",
        paragraphs: [
          "The June round also helped confirm more of the on-the-ground access method. Some cycling was still used, but less than before, and the upper-reach block was tested by parking closer to the access point and walking down instead.",
          "That worked, although the end of Day 2 showed that the walk was longer than it feels when moving by bike. Even so, the round added more confidence about where to leave the main route, where to drop onto the estuary, and how those access choices affect the timing of the day."
        ]
      },
      {
        id: "round3-what-it-proved",
        title: "What Survey Round 3 Proved For Future Surveys",
        paragraphs: [
          "The biggest success of this round is that the route planning now feels much more settled. It matters less which calendar day is called Day 1 or Day 2, because the team now understands the sequence that works best through the estuary.",
          "The June survey showed that the outward-to-inland route is the stronger pattern, that the upper estuary often provides calmer flying conditions than the sea edge, and that the team now has a much clearer playbook for future repeat rounds. Completing the whole survey in two days, despite the uncertainty leading into it, was a strong result."
        ]
      }
    ]
  },
  "2026-07-15": {
    heroTitle: "What Survey Round 4 added to the monitoring record",
    heroText: "This survey-specific view captures what the July repeat showed in the field, what changed operationally, and anything that needs to be carried forward into the next survey round.",
    storyTitle: "Survey Round 4 Learnings",
    contentsSubtext: "Use this view to record the key field notes, route lessons, survey conditions, and follow-up actions from the 15-16 July 2026 survey.",
    glance: [
      ["High tide reference", "06:48 Day 1 - 7.23 m | 07:37 Day 2 - 7.32 m"],
      ["Total mapped area", "7.25 km2"],
      ["Survey dates", "15-16 July 2026"],
      ["Low tide reference", "13:13 Day 1 - 0.86 m | 14:00 Day 2 - 0.75 m"],
      ["Images captured", "6,489 photos"],
      ["Air time overall", "322.57 minutes"]
    ],
    story: [
      {
        id: "round4-overview",
        title: "What This Survey Round Covered",
        paragraphs: [
          "Survey Round 4 was designed to follow the route logic proven in Survey Round 3. By this point, the team had a much clearer understanding of how the estuary should be scanned if the aim is to maximise exposed ground rather than simply work through the areas in a convenient travel order.",
          "The route again started in the outer estuary, where Doom Bar and the more seaward sand surfaces appear first, and then worked inland towards Wadebridge where the estuary tends to stay exposed for longer after low tide. In practical terms, that meant the round was trying to give every area the strongest possible exposure window rather than leaving a few sections feeling rushed or still too full of water."
        ]
      },
      {
        id: "round4-conditions",
        title: "Survey Conditions",
        paragraphs: [
          "Conditions across both survey days were very good, although exceptionally hot. Temperatures were around 30C at various points on both days, so the work was carried out in bright, hot weather with sun cream and light clothing very much needed.",
          "From a surveying point of view, those conditions were a positive overall because the route could be followed cleanly and the team was not fighting poor weather while trying to hold the low-tide windows."
        ]
      },
      {
        id: "round4-what-worked",
        title: "What Worked Well",
        paragraphs: [
          "The biggest success in Round 4 was that the updated route logic worked again. Starting in the outer estuary and then finishing further inland is now proving to be the right pattern for this monitoring programme, because it gives the lower estuary the earlier exposure it needs while still leaving time to capture the upper estuary before it refills.",
          "That matters because some areas in the first two survey rounds felt slightly neglected, with the water still too high to reveal exactly what was needed. Round 4 felt much stronger in that respect, with the overall sequence giving better exposure across the programme.",
          "The round also added more useful access knowledge on the ground. In Area 7 especially, following the water edge turned out to be a much firmer and more reliable way to get out onto the sandbar than trying to cut back across the softer ground further inland."
        ]
      },
      {
        id: "round4-what-did-not",
        title: "What Did Not Work So Well",
        paragraphs: [
          "The main difficulty was not the route itself but the ground conditions underfoot once out on the bars. Soft sand remained a risk in places, and there was another near-miss where it became very easy to sink and get stuck while working out in the middle of the sandbar.",
          "That is less a sign that the survey logic failed and more a reminder that even with the route now working well, access and exit lines across the estuary still need to be judged carefully in the field."
        ]
      },
      {
        id: "round4-next-time",
        title: "What To Carry Forward",
        paragraphs: [
          "The main lesson to carry forward is that the Round 3 route logic should remain the standard pattern for future scans. Whether the calendar days swap around slightly is less important than keeping the same tide-led sequence of outer estuary first and Wadebridge later.",
          "The other practical lesson is to keep refining the safest and firmest walking lines across the sandbars. The firmer route found by following the water edge in Area 7 is exactly the kind of local access knowledge that will make future rounds smoother and safer."
        ]
      }
    ]
  },
  "2026-09-10": {
    heroTitle: "What Survey Round 5 added to the monitoring record",
    heroText: "This survey-specific view brings the September Area 8 repeat into the same demo workflow, including the latest aerial layers, section profiles, trend output, and July-to-September change package.",
    storyTitle: "Survey Round 5 Learnings",
    contentsSubtext: "Use this view to review the latest Area 8 capture, its tide context, and the new evidence added to the repeat-survey record.",
    glance: [
      ["Survey window", "9-11 Sep 2026"],
      ["Area 8 capture", "9 Sep 2026"],
      ["Area 8 flight window", "13:41-14:24 BST"],
      ["Low tide reference", "11:12 BST - 1.38 m"],
      ["Latest comparison", "Survey 4 vs Survey 5"],
      ["Data status", "Imagery, sections, trend, and change maps linked"]
    ],
    story: [
      {
        id: "round5-area8-window",
        title: "Area 8 Closed The First Field Day",
        paragraphs: [
          "The Area 8 capture used the final two flight records on 9 September, running from about 13:41 to 14:24 BST.",
          "That placed the work well after the 11:12 low-water reference, using the longer exposure window available in the monitored upper reach."
        ]
      },
      {
        id: "round5-area8-evidence",
        title: "The Latest Evidence Is Now Connected",
        paragraphs: [
          "The Scan 5 orthomosaic, elevation layer, contours, and section profiles now sit alongside the earlier rounds in the same Area 8 review tools.",
          "The change page also adds the July-to-September measured comparison and the supporting comparisons that run from earlier surveys through to Survey Round 5."
        ]
      },
      {
        id: "round5-area8-trend",
        title: "The Trend View Now Reaches September",
        paragraphs: [
          "The refreshed trend layer combines the earlier March-to-July interval with the latest July-to-September interval.",
          "That makes it possible to distinguish longer-running patterns from changes that appeared mainly in the latest repeat."
        ]
      }
    ]
  }
};

const OVERVIEW_GLANCE_BY_SURVEY = {
  "2026-03-22": [
    ["High tide reference", "08:22 Day 1 - 7.45 m | 07:54 Day 2 - 7.35 m"],
    ["Total mapped area", "7.25 km2"],
    ["Survey dates", "22-23 March 2026"],
    ["Low tide reference", "13:47 Day 1 - 0.53 m | 14:23 Day 2 - 0.95 m"],
    ["Images captured", "6,210 photos"],
    ["Air time overall", "338.86 minutes"]
  ],
  "2026-04-18": [
    ["High tide reference", "06:55 Day 1 - 7.53 m | 07:39 Day 2 - 7.53 m"],
    ["Total mapped area", "7.25 km2"],
    ["Survey dates", "18-19 April 2026"],
    ["Low tide reference", "12:56 Day 1 - -0.15 m | 13:35 Day 2 - -0.09 m"],
    ["Images captured", "6,102 photos"],
    ["Air time overall", "320.80 minutes"]
  ],
  "2026-06-16": [
    ["High tide reference", "Survey-specific high tide summary pending"],
    ["Total mapped area", "7.25 km2"],
    ["Survey dates", "16-17 June 2026"],
    ["Low tide reference", "13:22 Day 1 (provisional) | 14:10 Day 2 (provisional)"],
    ["Images captured", "6,405 photos"],
    ["Air time overall", "321.22 minutes"]
  ],
  "2026-07-15": [
    ["High tide reference", "06:48 Day 1 - 7.23 m | 07:37 Day 2 - 7.32 m"],
    ["Total mapped area", "7.25 km2"],
    ["Survey dates", "15-16 July 2026"],
    ["Low tide reference", "13:13 Day 1 - 0.86 m | 14:00 Day 2 - 0.75 m"],
    ["Images captured", "6,489 photos"],
    ["Air time overall", "322.57 minutes"]
  ],
  "2026-09-10": [
    ["Survey window", "9-11 Sep 2026"],
    ["Area 8 capture", "9 Sep 2026"],
    ["Area 8 flight window", "13:41-14:24 BST"],
    ["Low tide reference", "11:12 BST - 1.38 m"],
    ["Latest comparison", "Survey 4 vs Survey 5"],
    ["Data status", "Imagery, sections, trend, and change maps linked"]
  ]
};

function overviewGlanceForSurvey(surveyId) {
  return OVERVIEW_GLANCE_BY_SURVEY[surveyId] || OVERVIEW_GLANCE_BY_SURVEY["2026-03-22"];
}

function setOverviewGlance(glance = []) {
  els.metricGrid.innerHTML = glance.map(([label, value]) => metric(label, value, "")).join("");
  if (!els.overviewGlanceGrid) return;
  els.overviewGlanceGrid.innerHTML = glance.map(([label, value]) => `
    <article class="card overview-glance-card">
      <p class="muted">${escapeHtml(label)}</p>
      <h3>${escapeHtml(value)}</h3>
    </article>
  `).join("");
}

function glanceRowsWithTideSummary(glance = [], tideSummary = null) {
  if (!tideSummary) return glance;
  return glance.map(([label, value]) => {
    if (label === "High tide reference" && tideSummary.high) return [label, tideSummary.high];
    if (label === "Low tide reference" && tideSummary.low) return [label, tideSummary.low];
    return [label, value];
  });
}

async function enhanceOverviewGlanceWithConfirmedTides(survey, glance, overviewMode) {
  const tideSummary = await confirmedSurveyTideSummary(survey);
  if (!tideSummary) return;
  if (state.activeTab !== "overview") return;
  if (state.surveyId !== survey.id) return;
  if (state.overviewMode !== overviewMode) return;
  setOverviewGlance(glanceRowsWithTideSummary(glance, tideSummary));
}

async function confirmedSurveyTideSummary(survey) {
  if (!survey?.dateFrom || !survey?.dateTo) return null;
  if (window.location.protocol === "file:") return null;
  if (state.surveyTideSummaryCache.has(survey.id)) {
    return state.surveyTideSummaryCache.get(survey.id);
  }
  if (state.surveyTideSummaryRequests.has(survey.id)) {
    return state.surveyTideSummaryRequests.get(survey.id);
  }

  const request = (async () => {
    try {
      const url = new URL("/api/tides", window.location.origin);
      url.searchParams.set("start_date", survey.dateFrom);
      url.searchParams.set("end_date", survey.dateTo);
      const response = await fetch(url.toString());
      if (!response.ok) {
        throw new Error(`Tide lookup failed with status ${response.status}`);
      }
      const payload = await response.json();
      const extremes = (payload.extremes || [])
        .map((item) => ({
          time: item.time,
          value: Number(item.value),
          type: item.type
        }))
        .filter((item) => item.time && Number.isFinite(item.value) && item.type);
      const summary = summariseSurveyTideExtremes(survey, extremes);
      state.surveyTideSummaryCache.set(survey.id, summary);
      return summary;
    } catch (error) {
      console.warn("Could not confirm survey tide summary.", error);
      state.surveyTideSummaryCache.set(survey.id, null);
      return null;
    } finally {
      state.surveyTideSummaryRequests.delete(survey.id);
    }
  })();

  state.surveyTideSummaryRequests.set(survey.id, request);
  return request;
}

function summariseSurveyTideExtremes(survey, extremes = []) {
  const dayKeys = surveyDateKeys(survey);
  if (!dayKeys.length) return null;
  const highs = dayKeys.map((dayKey, index) => formatSurveyDayExtreme(extremes, "High", dayKey, index));
  const lows = dayKeys.map((dayKey, index) => formatSurveyDayExtreme(extremes, "Low", dayKey, index));
  return {
    high: highs.every(Boolean) ? highs.join(" | ") : null,
    low: lows.every(Boolean) ? lows.join(" | ") : null
  };
}

function surveyDateKeys(survey) {
  const start = new Date(`${survey?.dateFrom}T12:00:00`);
  const end = new Date(`${survey?.dateTo || survey?.dateFrom}T12:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) {
    return [];
  }
  const keys = [];
  const cursor = new Date(start);
  while (cursor <= end) {
    keys.push(cursor.toISOString().slice(0, 10));
    cursor.setDate(cursor.getDate() + 1);
  }
  return keys;
}

function formatSurveyDayExtreme(extremes, type, dayKey, index) {
  const item = extremes.find((entry) => entry.type === type && tideDayKey(entry.time) === dayKey);
  if (!item) return null;
  return `${formatTideClock(item.time)} Day ${index + 1} - ${fixed(item.value, 2)} m`;
}

function tideDayKey(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
  const parts = formatter.formatToParts(date);
  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;
  return year && month && day ? `${year}-${month}-${day}` : "";
}

function formatTideClock(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "n/a";
  return date.toLocaleTimeString("en-GB", {
    timeZone: "Europe/London",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
}

function getOverviewModePayload(project) {
  const informationPayload = {
    heroTitle: "Understanding how the estuary changes over time",
    heroText: "This information page explains what the project is, why it is being carried out, how the surveys were undertaken, and what limits or practical realities shape the outputs.",
    storyTitle: "Project Information",
    contentsSubtext: "Use this index to move through the project story, survey method, operational context, and data limitations.",
    contents: INFORMATION_STORY.map((section) => ({
      title: section.title,
      summary: section.paragraphs[0]
    })),
    glance: overviewGlanceForSurvey(state.surveyId),
    story: INFORMATION_STORY
  };

  const helpPayload = {
    heroTitle: "How to move around the monitoring system confidently",
    heroText: "This help page explains where to start, what each menu section does, how the area tools work, what each view shows, and the most common questions people are likely to have when using the project.",
    storyTitle: "Project Help",
    contentsSubtext: "Use this index to move through the navigation guide, area tools, quick-start advice, and common questions.",
    contents: HELP_STORY.map((section) => ({
      title: section.title,
      summary: section.paragraphs[0]
    })),
    glance: overviewGlanceForSurvey(state.surveyId),
    story: HELP_STORY
  };

  const surveySpecificPayload = SURVEY_SPECIFIC_OVERVIEW[state.surveyId] || {
    heroTitle: `${currentSurvey().label} field notes`,
    heroText: "This survey-specific view is ready for round-by-round field notes, lessons learned, and route changes as the programme develops.",
    storyTitle: "Survey Notes",
    contentsSubtext: "Use this space to capture what worked, what did not, and how the survey method changed from one round to the next.",
    glance: [
      ["Survey window", currentSurvey().shortDate],
      ["Status", currentSurvey().status || "Survey loaded"],
      ["Readiness", currentSurvey().readiness || "Assets linked"],
      ["Focus", "Survey-specific notes pending"],
      ["What worked", "To be added"],
      ["Next change", "To be added"]
    ],
    story: [
      {
        id: "survey-notes-pending",
        title: "Survey-Specific Notes Are Ready To Fill In",
        paragraphs: [
          "This round now has a place for field notes, lessons learned, and route planning decisions without overwriting the permanent project information.",
          "As more survey rounds are completed, this tab can grow into a proper round-by-round operational log."
        ]
        }
      ]
    };

  surveySpecificPayload.glance = overviewGlanceForSurvey(state.surveyId);
  
  if (state.overviewMode === "help") {
    return helpPayload;
  }
  if (state.overviewMode === "survey") {
    return surveySpecificPayload;
  }
  return informationPayload;
}

function surveyShortLabel() {
  return currentSurvey().shortDate;
}

function overviewAreaTone(areaId, index) {
  const tones = ["cyan", "amber", "green", "rose"];
  const match = String(areaId).match(/(\d+)/);
  const number = match ? Number(match[1]) - 1 : index;
  return tones[((number % tones.length) + tones.length) % tones.length];
}

function timelineMarkerPosition(offsetMinutes) {
  const min = -180;
  const max = 180;
  const clamped = Math.max(min, Math.min(max, offsetMinutes || 0));
  return ((clamped - min) / (max - min)) * 100;
}

function midOffsetLabel(offsetMinutes) {
  const value = Number(offsetMinutes || 0);
  if (value === 0) return "At low tide";
  return `${Math.abs(value)} mins ${value < 0 ? "before" : "after"} low tide`;
}

function updateBackToTopVisibility() {
  const activePanel = document.querySelector(".tab-panel.active")?.dataset.panel;
  const shouldShow = activePanel === "overview" && window.scrollY > 480;
  els.backToTopBtn?.classList.toggle("hidden", !shouldShow);
}

function selectedDetailRow(label, value) {
  return `<div class="selected-detail-item"><span class="selected-detail-key">${escapeHtml(label)}</span><span class="selected-detail-value">${escapeHtml(value)}</span></div>`;
}

function surveyComparisonDetailRow(label, values) {
  return `
    <div class="survey-compare-row">
      <span class="survey-compare-row__label">${escapeHtml(label)}</span>
      ${values.map((value) => `<span class="survey-compare-row__value">${escapeHtml(value)}</span>`).join("")}
    </div>
  `;
}

function surveyComparisonMarkup(areaId) {
  const project = currentProject();
  const orderedSurveys = [...project.surveys].sort((left, right) => String(left.dateFrom || left.id).localeCompare(String(right.dateFrom || right.id)));
  const surveyAreas = orderedSurveys.map((survey) => {
    const overview = effectiveAreaOverview(areaId, survey.id);
    return {
      survey,
      overview,
      midOffset: overview.midOffset ?? overview.midOffsetMinutes ?? 0
    };
  });
  const gridStyle = `grid-template-columns: minmax(170px, 1.1fr) repeat(${surveyAreas.length}, minmax(0, 1fr));`;

  return `
    <article class="selected-detail-panel selected-detail-panel--comparison">
      <div class="selected-detail-panel__intro">
        <h3>Survey-round comparison</h3>
        <p class="selected-notes">This gives a quick same-area comparison across all saved survey rounds, so you can see how the timing and tide window shifted without hopping between screens.</p>
      </div>
      <div class="survey-compare-grid" style="${escapeAttr(gridStyle)}">
        <div class="survey-compare-grid__head"></div>
        ${surveyAreas.map(({ survey }) => `<div class="survey-compare-grid__head">${escapeHtml(survey.shortDate || survey.label)}</div>`).join("")}
        ${surveyComparisonDetailRow("Survey day", surveyAreas.map(({ overview }) => overview.day || "--"))}
        ${surveyComparisonDetailRow("Flight window", surveyAreas.map(({ overview }) => `${overview.start || "--"}-${overview.finish || "--"}`))}
        ${surveyComparisonDetailRow("Actual duration", surveyAreas.map(({ overview }) => overview.actualDuration || "--"))}
        ${surveyComparisonDetailRow("Low tide reference", surveyAreas.map(({ overview }) => `${overview.lowTide || "--"} - ${overview.lowTideHeight || "--"}`))}
        ${surveyComparisonDetailRow("Launch offset", surveyAreas.map(({ overview }) => overview.launchOffset || "--"))}
        ${surveyComparisonDetailRow("Mid-flight tide marker", surveyAreas.map(({ midOffset }) => midOffsetLabel(midOffset)))}
        ${surveyComparisonDetailRow("Tidal window", surveyAreas.map(({ overview }) => overview.tideWindow || "--"))}
        ${surveyComparisonDetailRow("Low-tide alignment", surveyAreas.map(({ overview }) => `${overview.tideScore || "--"}/100`))}
      </div>
    </article>
  `;
}

function renderAreasLegacy() {
  const area = currentArea();
  els.areaList.innerHTML = areas().map((item) => `
    <article class="card area-card area-card--${item.statusTone || "cyan"} ${item.id === area.id ? "active" : ""}">
      <div class="area-card__head">
        <div>
          <p class="muted">${escapeHtml(item.overviewCode)} - ${escapeHtml(item.day)}</p>
          <h3>${escapeHtml(item.label)}</h3>
        </div>
        <span class="overview-area-pill overview-area-pill--${escapeHtml(item.statusTone || "cyan")}">${escapeHtml(item.statusLabel)}</span>
      </div>
      <p>${escapeHtml(item.summary)}</p>
      <div class="area-card__stats">
        <div><span class="muted">Flight window</span><strong>${escapeHtml(item.start)}-${escapeHtml(item.finish)}</strong></div>
        <div><span class="muted">Area size</span><strong>${escapeHtml(item.size)}</strong></div>
      </div>
      <div class="chips">${item.tags.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("")}</div>
      <button class="area-action section-gap" type="button" data-area="${escapeHtml(item.id)}">Use this area and compare rounds</button>
    </article>
  `).join("");

  els.areaList.querySelectorAll("[data-area]").forEach((button) => {
    button.addEventListener("click", () => {
      updateArea(button.dataset.area);
      requestAnimationFrame(() => {
        els.selectedAreaPanel?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  });

  els.selectedAreaTitle.textContent = area.label;
  els.selectedAreaSummary.textContent = area.summary;
  els.selectedAreaChips.innerHTML = area.tags.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("");
  els.selectedAreaAssets.innerHTML = `
    <article class="selected-score-card">
      <span class="selected-score-card__label">Low-tide alignment</span>
      <strong class="selected-score-card__value">${escapeHtml(String(area.tideScore))}/100</strong>
      <span class="selected-score-card__sub">Low tide at ${escapeHtml(area.lowTide)} - ${escapeHtml(area.lowTideHeight)}</span>
    </article>
    ${surveyComparisonMarkup(area.id)}
    <article class="selected-detail-panel">
      <h3>Area summary</h3>
      <div class="selected-detail-table">
        ${selectedDetailRow("Survey day", area.day)}
        ${selectedDetailRow("Area size", area.size)}
        ${selectedDetailRow("Flight start", area.start)}
        ${selectedDetailRow("Flight finish", area.finish)}
        ${selectedDetailRow("Estimated duration", area.estimatedDuration)}
        ${selectedDetailRow("Actual duration", area.actualDuration)}
        ${selectedDetailRow("Launch offset from low tide", area.launchOffset)}
        ${selectedDetailRow("Mid-flight tide marker", midOffsetLabel(area.midOffsetMinutes))}
        ${selectedDetailRow("Tidal window", area.tideWindow)}
      </div>
    </article>
    ${surveyComparisonMarkup(area.id)}
    <article class="selected-detail-panel">
      <h3>Monitoring context</h3>
      <div class="selected-detail-table">
        ${selectedDetailRow("Mission role", area.missionRole)}
        ${selectedDetailRow("Operational note", area.operationalNote)}
        ${selectedDetailRow("Planned outputs", area.deliverables)}
        ${selectedDetailRow("Weather notes", area.weatherNotes)}
      </div>
    </article>
    <article class="selected-detail-panel selected-detail-panel--full">
      <h3>Interpretation note</h3>
      <p class="selected-notes">${escapeHtml(area.surveyNotes)}</p>
    </article>
  `;
}

function renderAreas() {
  const area = currentArea();
  els.areaList.innerHTML = areas().map((item) => `
    <article class="card area-card area-card--${item.statusTone || "cyan"} ${item.id === area.id ? "active" : ""}">
      <button class="area-card__toggle" type="button" data-area-toggle="${escapeHtml(item.id)}" aria-expanded="${item.id === area.id ? "true" : "false"}">
        <div class="area-card__head">
          <div>
            <p class="muted">${escapeHtml(item.overviewCode)} - ${escapeHtml(item.day)}</p>
            <h3>${escapeHtml(item.label)}</h3>
          </div>
          <span class="overview-area-pill overview-area-pill--${escapeHtml(item.statusTone || "cyan")}">${escapeHtml(item.statusLabel)}</span>
        </div>
      </button>
      <div class="area-card__content ${item.id === area.id ? "" : "hidden"}">
        <p>${escapeHtml(item.summary)}</p>
        <div class="area-card__stats">
          <div><span class="muted">Flight window</span><strong>${escapeHtml(item.start)}-${escapeHtml(item.finish)}</strong></div>
          <div><span class="muted">Area size</span><strong>${escapeHtml(item.size)}</strong></div>
        </div>
        <div class="chips">${item.tags.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("")}</div>
        <button class="area-action section-gap" type="button" data-area="${escapeHtml(item.id)}">Use this area and compare rounds</button>
      </div>
    </article>
  `).join("");

  els.areaList.querySelectorAll("[data-area-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      updateArea(button.dataset.areaToggle);
    });
  });

  els.areaList.querySelectorAll("[data-area]").forEach((button) => {
    button.addEventListener("click", () => {
      updateArea(button.dataset.area);
      requestAnimationFrame(() => {
        els.selectedAreaPanel?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  });

  els.selectedAreaTitle.textContent = area.label;
  els.selectedAreaSummary.textContent = area.summary;
  els.selectedAreaChips.innerHTML = area.tags.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("");
  els.selectedAreaAssets.innerHTML = `
    <article class="selected-score-card">
      <span class="selected-score-card__label">Low-tide alignment</span>
      <strong class="selected-score-card__value">${escapeHtml(String(area.tideScore))}/100</strong>
      <span class="selected-score-card__sub">Low tide at ${escapeHtml(area.lowTide)} - ${escapeHtml(area.lowTideHeight)}</span>
    </article>
    ${surveyComparisonMarkup(area.id)}
    <article class="selected-detail-panel">
      <h3>Area summary</h3>
      <div class="selected-detail-table">
        ${selectedDetailRow("Survey day", area.day)}
        ${selectedDetailRow("Area size", area.size)}
        ${selectedDetailRow("Flight start", area.start)}
        ${selectedDetailRow("Flight finish", area.finish)}
        ${selectedDetailRow("Estimated duration", area.estimatedDuration)}
        ${selectedDetailRow("Actual duration", area.actualDuration)}
        ${selectedDetailRow("Launch offset from low tide", area.launchOffset)}
        ${selectedDetailRow("Mid-flight tide marker", midOffsetLabel(area.midOffsetMinutes))}
        ${selectedDetailRow("Tidal window", area.tideWindow)}
      </div>
    </article>
    <article class="selected-detail-panel">
      <h3>Monitoring context</h3>
      <div class="selected-detail-table">
        ${selectedDetailRow("Mission role", area.missionRole)}
        ${selectedDetailRow("Operational note", area.operationalNote)}
        ${selectedDetailRow("Planned outputs", area.deliverables)}
        ${selectedDetailRow("Weather notes", area.weatherNotes)}
      </div>
    </article>
    <article class="selected-detail-panel">
      <h3>Interpretation note</h3>
      <p class="selected-notes">${escapeHtml(area.surveyNotes)}</p>
    </article>
  `;
}

async function renderLayers() {
  const render = beginTabRender("layers");
  const area = currentArea();
  const project = currentProject();
  const layerDefinitions = imageryLayers(area);
  const primaryLayer = layerDefinitions[state.primaryLayerKey] || layerDefinitions.ortho;
  const secondaryLayer = layerDefinitions[state.secondaryLayerKey] || layerDefinitions[state.primaryLayerKey] || layerDefinitions.ortho;
  const primarySurvey = currentProject().surveys.find((survey) => survey.id === state.primarySurveyId) || currentSurvey();
  const secondarySurvey = currentProject().surveys.find((survey) => survey.id === state.secondarySurveyId) || primarySurvey;
  const dsmLayer = layerDefinitions.dsm;
  const contourLayer = layerDefinitions.contours;

  fillSelect(els.primaryCompareSelect, currentProject().surveys.map((survey) => [survey.id, survey.label]), primarySurvey.id);
  fillSelect(els.secondaryCompareSelect, currentProject().surveys.map((survey) => [survey.id, survey.label]), secondarySurvey.id);
  fillSelect(els.primaryLayerCompareSelect, Object.entries(layerDefinitions).map(([key, layer]) => [key, layer.label]), state.primaryLayerKey);
  fillSelect(els.secondaryLayerCompareSelect, Object.entries(layerDefinitions).map(([key, layer]) => [key, layer.label]), state.secondaryLayerKey);
  els.toggleGuideDsm.checked = state.showGuideDsm;
  els.toggleGuideContours.checked = state.showGuideContours;
  els.toggleChangeHighlight.checked = state.showChangeHighlight;

  els.layerControls.innerHTML = Object.entries(layerDefinitions).map(([key, layer]) => `
    <button class="chip ${key === state.primaryLayerKey ? "active" : ""}" type="button" data-layer="${escapeHtml(key)}">
      ${escapeHtml(layer.label)}
    </button>
  `).join("");

  els.layerControls.querySelectorAll("[data-layer]").forEach((button) => {
    button.addEventListener("click", () => {
      state.primaryLayerKey = button.dataset.layer;
      state.layerKey = state.primaryLayerKey;
      resetView();
      renderLayers();
    });
  });

  els.compareModeControls.querySelectorAll("[data-compare-mode]").forEach((button) => {
    button.classList.toggle("active", button.dataset.compareMode === state.compareMode);
  });

  const needsSecondary = state.compareMode !== "single" || state.showChangeHighlight;
  const needsDsmGuide = state.showGuideDsm;
  const needsPrimaryContour = state.showGuideContours || state.showChangeHighlight;
  const needsSecondaryContour = state.showChangeHighlight;
  const [primarySrc, secondarySrc, guideDsmSrc, primaryGuideContourSrc, secondaryGuideContourSrc] = await Promise.all([
    resolveExistingAsset(surveyAssetCandidates(project.id, primarySurvey.id, area.id, primaryLayer.fileName)),
    needsSecondary ? resolveExistingAsset(surveyAssetCandidates(project.id, secondarySurvey.id, area.id, secondaryLayer.fileName)) : Promise.resolve(""),
    needsDsmGuide && dsmLayer ? resolveExistingAsset(surveyAssetCandidates(project.id, primarySurvey.id, area.id, dsmLayer.fileName)) : Promise.resolve(""),
    needsPrimaryContour && contourLayer ? resolveExistingAsset(surveyAssetCandidates(project.id, primarySurvey.id, area.id, contourLayer.fileName)) : Promise.resolve(""),
    needsSecondaryContour && contourLayer ? resolveExistingAsset(surveyAssetCandidates(project.id, secondarySurvey.id, area.id, contourLayer.fileName)) : Promise.resolve("")
  ]);
  // The comparison viewer displays the approved source exports directly. The
  // section-only edge cleanup below creates large canvases and temporary PNGs;
  // applying it to every comparison layer causes avoidable decode, memory, and
  // main-thread work without changing the underlying evidence.
  const [primaryDisplaySrc, secondaryDisplaySrc, guideDsmDisplaySrc, primaryGuideContourDisplaySrc, secondaryGuideContourDisplaySrc] = [
    primarySrc,
    secondarySrc,
    guideDsmSrc,
    primaryGuideContourSrc,
    secondaryGuideContourSrc
  ];
  if (!isCurrentTabRender(render)) return;
  const primaryExists = Boolean(primarySrc);
  const secondaryExists = Boolean(secondarySrc);
  const guideDsmExists = Boolean(guideDsmSrc);
  const guideContourExists = Boolean(primaryGuideContourSrc);
  const secondaryGuideContourExists = Boolean(secondaryGuideContourSrc);

  els.viewerTitle.textContent = `${area.label} ${primaryLayer.label}${state.compareMode === "single" ? "" : ` vs ${secondaryLayer.label}`}`;
  els.viewerBaseImage.removeAttribute("src");
  els.viewerGuideDsmImage.removeAttribute("src");
  els.viewerGuideContourImage.removeAttribute("src");
  els.viewerOverlayImage.removeAttribute("src");
  els.viewerHighlightImage.removeAttribute("src");
  els.viewerSliderImage.removeAttribute("src");
  els.viewerGuideDsmOverlay.classList.add("hidden");
  els.viewerGuideContourOverlay.classList.add("hidden");
  els.viewerTransparencyOverlay.classList.add("hidden");
  els.viewerHighlightOverlay.classList.add("hidden");
  els.viewerSliderOverlay.classList.add("hidden");
  els.sliderHandle.classList.add("hidden");
  els.transparencyControls.classList.add("hidden");

  if (primaryExists) {
    els.viewerBaseImage.src = primaryDisplaySrc || primarySrc;
    els.viewerBaseImage.alt = `${area.label} ${primaryLayer.label} ${primarySurvey.label}`;
  } else {
    els.viewerBaseImage.alt = `${area.label} ${primaryLayer.label} missing`;
  }

  const sameSurvey = primarySurvey.id === secondarySurvey.id;
  const sameLayer = primaryLayer.fileName === secondaryLayer.fileName;
  const canCompare = secondaryExists && !(sameSurvey && sameLayer);
  const canHighlight = canCompare && primaryLayer.fileName === secondaryLayer.fileName;
  const highlightActive = state.showChangeHighlight && canHighlight;

  els.secondaryLayerCompareSelect.disabled = state.showChangeHighlight;
  els.secondaryLayerCompareSelect.title = state.showChangeHighlight
    ? "Highlight change compares the same view type across two survey rounds."
    : "";
  els.toggleGuideDsm.disabled = highlightActive;
  els.toggleGuideDsm.parentElement?.classList.toggle("is-disabled", highlightActive);
  els.toggleGuideDsm.parentElement?.setAttribute(
    "title",
    highlightActive ? "Highlight change uses its own change overlay." : ""
  );
  els.toggleGuideContours.disabled = false;
  els.toggleGuideContours.parentElement?.classList.remove("is-disabled");
  els.toggleGuideContours.parentElement?.setAttribute("title", "");

  els.compareModeControls.querySelectorAll("[data-compare-mode]").forEach((button) => {
    const mode = button.dataset.compareMode;
    const disabled = highlightActive
      ? mode !== "single"
      : (mode !== "single" && !canCompare);
    button.disabled = disabled;
    button.title = disabled
      ? (
        highlightActive
          ? "Highlight change uses a single map view with the change mask overlaid on top."
          : "Choose a different survey or layer, or upload the missing secondary image, to use this mode."
      )
      : "";
  });

  if (!canCompare && state.compareMode !== "single") {
    state.compareMode = "single";
    els.compareModeControls.querySelectorAll("[data-compare-mode]").forEach((button) => {
      button.classList.toggle("active", button.dataset.compareMode === state.compareMode);
    });
  }

  if (!canHighlight) {
    state.showChangeHighlight = false;
    els.toggleChangeHighlight.checked = false;
  }

  if (state.showGuideDsm && guideDsmExists) {
    els.viewerGuideDsmOverlay.classList.remove("hidden");
    els.viewerGuideDsmImage.src = guideDsmDisplaySrc || guideDsmSrc;
    els.viewerGuideDsmImage.alt = `${area.label} colour elevation guide`;
  }

  if (state.showGuideContours && guideContourExists) {
    els.viewerGuideContourOverlay.classList.remove("hidden");
    els.viewerGuideContourImage.src = primaryGuideContourDisplaySrc || primaryGuideContourSrc;
    els.viewerGuideContourImage.alt = `${area.label} contour guide`;
  }

  if (state.compareMode === "transparency" && canCompare) {
    els.viewerTransparencyOverlay.classList.remove("hidden");
    els.transparencyControls.classList.remove("hidden");
    els.viewerOverlayImage.src = secondaryDisplaySrc || secondarySrc;
    els.viewerOverlayImage.alt = `${area.label} ${secondaryLayer.label} ${secondarySurvey.label}`;
  }

  if (state.compareMode === "slider" && canCompare) {
    els.viewerSliderOverlay.classList.remove("hidden");
    els.viewerSliderImage.src = secondaryDisplaySrc || secondarySrc;
    els.viewerSliderImage.alt = `${area.label} ${secondaryLayer.label} ${secondarySurvey.label}`;
    els.sliderHandle.classList.remove("hidden");
    updateSliderMask();
  }

  if (state.showChangeHighlight && canHighlight) {
    const highlightDisplaySrc = await prepareCompareHighlightAsset(
      primaryDisplaySrc || primarySrc,
      secondaryDisplaySrc || secondarySrc,
      {
        primaryContourPath: primaryGuideContourDisplaySrc || primaryGuideContourSrc,
        secondaryContourPath: secondaryGuideContourExists ? (secondaryGuideContourDisplaySrc || secondaryGuideContourSrc) : ""
      }
    );
    els.viewerHighlightOverlay.classList.remove("hidden");
    els.viewerHighlightImage.src = highlightDisplaySrc || secondaryDisplaySrc || secondarySrc;
    els.viewerHighlightImage.alt = `${area.label} change highlight ${secondarySurvey.label}`;
  }

  els.viewerCaption.textContent = buildViewerCaption({
    area,
    primaryLayer,
    secondaryLayer,
    primarySurvey,
    secondarySurvey,
    primaryExists,
    secondaryExists,
    mode: state.compareMode
  });
  renderCompareHighlightLegend({
    canHighlight,
    primarySurvey,
    secondarySurvey,
    contourAssisted: Boolean(primaryGuideContourSrc && secondaryGuideContourSrc)
  });
  updateViewerFullscreenButton();
  syncTransparencyControls(canCompare);
  applyViewerOpacities();
  applyViewTransform();

  const insightCards = [
    assetCard(
      "Current comparison",
      `${primarySurvey.shortDate} ${primaryLayer.label}${canCompare ? ` against ${secondarySurvey.shortDate} ${secondaryLayer.label}` : ` on its own for ${area.label}`}.`
    ),
    assetCard(
      "Best mode for this view",
      compareModeInsight(state.compareMode, canCompare, primaryLayer.label, secondaryLayer.label)
    ),
    assetCard(
      "Overlay helpers",
      overlayInsight({
        showGuideDsm: state.showGuideDsm && guideDsmExists,
        showGuideContours: state.showGuideContours && guideContourExists,
        showChangeHighlight: state.showChangeHighlight && canHighlight
      })
    ),
    assetCard(
      "What to look for",
      compareObservationHint(primaryLayer.label, secondaryLayer.label, state.compareMode)
    )
  ];

  if (!secondaryExists && !sameSurvey) {
    insightCards.push(assetCard(
      "Secondary survey missing",
      `${secondarySurvey.label} does not yet have a ${secondaryLayer.label.toLowerCase()} image for ${area.label}. Upload that view to unlock overlay and swipe comparison.`
    ));
  } else if (!canHighlight) {
    insightCards.push(assetCard(
      "Change highlight",
      "Highlight change works best when the primary and secondary views are the same type, for example aerial against aerial."
    ));
  } else {
    insightCards.push(assetCard(
      "Change highlight",
      "Turn on Highlight change to make differences between the two selected dates stand out more quickly."
    ));
  }

  els.compareInsightGrid.innerHTML = insightCards.join("");
}

async function renderSections() {
  const render = beginTabRender("sections");
  const baseArea = currentArea();
  const survey = currentSurvey();
  const project = currentProject();
  const geometryMap = await loadSharedSectionGeometry(currentProject().id, baseArea.id);
  const area = applySharedSectionGeometry(baseArea, geometryMap);
  state.sectionArea = area;
  const section = area.sections.find((item) => item.id === state.sectionId) || area.sections[0];
  const previousSectionId = state.sectionId;
  state.sectionId = section.id;
  if (previousSectionId !== state.sectionId) {
    syncUrlState();
  }
  fillSelect(els.sectionSelect, area.sections.map((item) => [item.id, item.label]), state.sectionId);
  els.sectionPanelTitle.textContent = `${area.label} ${section.label}`;
  updateSectionFullscreenButton();
  els.sectionOrthoBtn.classList.toggle("active", state.sectionBasemap === "ortho");
  els.sectionDsmBtn.classList.toggle("active", state.sectionBasemap === "dsm");

  const overlayCandidates = [
    ...surveyAssetCandidates(currentProject().id, survey.id, area.id, "section_lines.png"),
    ...sharedAreaAssetCandidates(currentProject().id, area.id, "section_lines.png")
  ];
  const basemapCandidates = surveyAssetCandidates(
    currentProject().id,
    survey.id,
    area.id,
    state.sectionBasemap === "ortho" ? "ortho.jpg" : "dsm.png"
  );

  const comparisonSurveyIds = activeSectionComparisonSurveyIds();
  const [surveyRows, basemapPath, overlayPath] = await Promise.all([
    Promise.all(project.surveys.map(async (profileSurvey) => ({
      survey: profileSurvey,
      rows: await loadSectionRowsForSurvey(project.id, profileSurvey, area.id, section.id)
    }))),
    resolveExistingAsset(basemapCandidates),
    resolveExistingAsset(overlayCandidates)
  ]);
  const basemapDisplayPath = await prepareSectionDisplayAsset(basemapPath);
  if (!isCurrentTabRender(render)) return;
  const basemapExists = Boolean(basemapPath);
  const overlayExists = Boolean(overlayPath);
  const surveyProfiles = project.surveys.map((profileSurvey, index) => {
    const match = surveyRows.find((item) => item.survey.id === profileSurvey.id);
    return {
      survey: profileSurvey,
      rows: match?.rows || [],
      color: SECTION_PROFILE_COLORS[index % SECTION_PROFILE_COLORS.length],
      selected: comparisonSurveyIds.includes(profileSurvey.id)
    };
  });
  const activeProfiles = surveyProfiles.filter((profile) => profile.selected && profile.rows.length);
  const anchorProfile = surveyProfiles.find((profile) => profile.survey.id === survey.id) || surveyProfiles[0];
  const anchorRows = anchorProfile?.rows || [];

  state.sectionRows = anchorRows;
  renderSectionMap(area, section, basemapDisplayPath || basemapPath, overlayPath, basemapExists, overlayExists, anchorRows);
  renderSectionHero(area, section, survey, activeProfiles, anchorRows);
  renderSectionProfileControls(surveyProfiles);
  els.sectionMetrics.innerHTML = sectionMetrics(anchorRows, area, survey, section).map((item) => metric(item.label, item.value, item.subtext)).join("");
  if (!anchorRows.length) {
    els.sectionDetails.innerHTML = [
      assetCard("Section data missing", `No section profile CSV is available yet for ${survey.label} in either the survey folder or the shared area assets.`),
      assetCard("What this area shows", area.summary),
      assetCard("Survey context", area.surveyNotes),
      assetCard("Map alignment note", geometryMap?.size ? "This area is already using the exported QGIS section geometry, so the line tracking should now follow the real section direction." : "The section guide is still using the fallback line positions. Exporting the QGIS section lines will tighten this further.")
      ].join("");
        drawSectionChart(activeProfiles, section, survey.id);
        renderSectionComparisonSummary(activeProfiles, survey.id);
        updateSectionHoverFeedback(activeProfiles, section, survey);
        return;
    }
  const minHeight = Math.min(...anchorRows.map((row) => row.height));
  const maxHeight = Math.max(...anchorRows.map((row) => row.height));
  const span = Math.max(...anchorRows.map((row) => row.distance)) - Math.min(...anchorRows.map((row) => row.distance));
  const hoverRow = nearestSectionRow(anchorRows, state.sectionHoverDistance);
  const comparedCount = activeProfiles.length;
  els.sectionDetails.innerHTML = [
    sectionInsightCard({
      eyebrow: "Section Story",
      title: "What this section shows",
      summary: `${section.label} gives one fixed slice through ${area.label}.`,
      body: `${area.summary} ${section.label} is a fixed cut through the area, so it helps us see how the ground rises, falls, and changes along one consistent line.`
    }),
    sectionInsightCard({
      eyebrow: "Live Reading",
      title: "Current reading",
      summary: hoverRow
        ? `${fixed(hoverRow.height, 2)} m at ${fixed(hoverRow.distance, 1)} m along the line.`
        : `${fixed(span, 1)} m section span with ${comparedCount > 1 ? `${comparedCount} survey rounds` : "one active survey round"}.`,
      body: hoverRow
        ? `At ${fixed(hoverRow.distance, 1)} m along the line, the ground is ${fixed(hoverRow.height, 2)} m high. Use the map marker and the chart together to understand exactly where that point sits.`
        : `This profile runs for ${fixed(span, 1)} m, from a lowest sampled height of ${fixed(minHeight, 2)} m up to ${fixed(maxHeight, 2)} m. ${comparedCount > 1 ? `${comparedCount} survey rounds are currently overlaid for comparison.` : "Move across the chart to inspect specific points."}`
    }),
    sectionInsightCard({
      eyebrow: "Visual Guide",
      title: "How to read the views",
      summary: state.sectionBasemap === "ortho"
        ? "Use the aerial image for ground appearance and context."
        : "Use colour elevation for quicker height reading.",
      body: state.sectionBasemap === "ortho"
        ? "Aerial View shows the real surface appearance underneath the section line. Move across the chart to follow the section, then click to lock a point before using the cards below. Switch to Colour Elevation when you want the height pattern to be easier to read at a glance."
        : "Colour Elevation makes changes in height easier to spot. Move across the chart to follow the section, then click to lock a point before using the cards below. Switch back to Aerial View when you want to relate the section line to visible features on the ground."
    }),
    sectionInsightCard({
      eyebrow: "Survey Context",
      title: "Survey context",
      summary: `${survey.shortDate} around low tide at ${area.lowTide}.`,
      body: `${survey.label} captured this area around low tide at ${area.lowTide}. ${activeProfiles.length > 1 ? "Use the survey profile toggles above the chart to compare up to three rounds along the same fixed line. " : ""}${area.surveyNotes}`
    })
  ].join("");
  drawSectionChart(activeProfiles, section, survey.id);
  renderSectionComparisonSummary(activeProfiles, survey.id);
  updateSectionHoverFeedback(activeProfiles, section, survey);
}

function renderWorkflow() {
  els.workflowGrid.innerHTML = currentProject().workflow.map((step) => `
    <article class="card">
      <p class="muted">Stage ${escapeHtml(step.stage)}</p>
      <h3>${escapeHtml(step.title)}</h3>
      <p>${escapeHtml(step.copy)}</p>
    </article>
  `).join("");
}

function renderWeather() {
  const project = currentProject();
  const survey = currentSurvey();
  const windowRange = weatherWindowForSurvey(project.surveys, survey.id);
  const surveyDateRange = surveyDateKeys(survey);
  const surveyDates = (surveyDateRange.length ? surveyDateRange : [survey.dateFrom, survey.dateTo])
    .filter(Boolean)
    .filter((value, index, array) => array.indexOf(value) === index);

  els.weatherSummary.textContent = `${survey.label} is shown with a focused weather and tide window from ${formatDashboardDate(windowRange.start)} to ${formatDashboardDate(windowRange.end)}. Survey markers are shown for the selected survey dates only.`;

  const params = new URLSearchParams({
    location: project.site?.name || environmentalContext.defaultLocationName,
    start: windowRange.start,
    end: windowRange.end,
    surveys: surveyDates.join(","),
    mode: "daily",
    limitDays: "92"
  });
  const src = `./weather-dashboard.html?${params.toString()}`;
  if (state.weatherFrameSrc !== src) {
    state.weatherFrameSrc = src;
    els.weatherFrame.src = src;
  }
}

function configuredPanoramaEmbed(surveyId, areaId) {
  const embedsBySurvey = projectConfig.branding?.panoramaEmbedsBySurvey || {};
  const directMatch = embedsBySurvey?.[surveyId]?.[areaId];
  if (directMatch) {
    return directMatch;
  }
  const fallbackMatch = Object.values(embedsBySurvey)
    .map((areas) => areas?.[areaId] || "")
    .find((value) => String(value || "").trim());
  return fallbackMatch || "";
}

const PANORAMA_AREA_GUIDES = {
  area1: {
    summary: "Outer-estuary panorama focused on the exposed outer margin and nearby beach edge.",
    stats: [
      ["Main focus", "Outer beach and bar edge", "Use this view to read how the lower estuary opens out towards the sea."],
      ["Best for", "Early exposure checks", "Helpful for seeing how much of the outer sand and beach face was visible during capture."]
    ],
    details: [
      ["What to look for", "Look across the outer bar, beach width, and the exposed edge of the lower estuary where tidal windows change quickly."],
      ["Why it matters", "This is one of the clearest places to explain how survey timing affects visible sand extent, especially before low water."],
      ["Client takeaway", "A wider exposed beach or bar here usually points to stronger low-tide access and a better view of outer-estuary change."]
    ]
  },
  area2: {
    summary: "Outer entrance panorama showing the estuary margin and the broad beach surface.",
    stats: [
      ["Main focus", "Entrance beach surface", "Best used for reading broad beach shape and shoreline position."],
      ["Best for", "Comparing sand spread", "Helpful for seeing whether sand is sitting higher, wider, or further seaward than before."]
    ],
    details: [
      ["What to look for", "Look at the width of exposed sand, the line of wet versus dry beach, and the overall shape of the entrance margin."],
      ["Why it matters", "This area gives a strong visual read on how the entrance beach is presenting from one survey round to the next."],
      ["Client takeaway", "If the exposed surface here appears broader or more continuous, it usually supports a build-up story rather than local erosion."]
    ]
  },
  area3: {
    summary: "Central entrance panorama useful for understanding bar shape, channel position, and change through time.",
    stats: [
      ["Main focus", "Central bar form", "Use this area to read bar shape, crest position, and nearby channel behaviour."],
      ["Best for", "Visible movement checks", "Helpful for spotting whether sand has shifted, stretched, or narrowed between rounds."]
    ],
    details: [
      ["What to look for", "Look for changes in the bar outline, the apparent high points, and how the channel edge sits against the sand body."],
      ["Why it matters", "This is one of the most legible places for clients to see estuary movement without needing to read a graph first."],
      ["Client takeaway", "A bar that looks fuller and more continuous over several rounds supports consistent build-up, while a broken or cut-back shape suggests redistribution or erosion."]
    ]
  },
  area4: {
    summary: "Harbour reach panorama covering the main low-tide central estuary view where exposed sandbars are easiest to compare.",
    stats: [
      ["Main focus", "Central estuary bars", "Use this panorama to compare the main exposed sand surfaces around low water."],
      ["Best for", "Core repeat comparisons", "This is one of the strongest client-facing views for explaining visible change over time."]
    ],
    details: [
      ["What to look for", "Look at bar width, exposed channel margins, and whether the central surfaces appear higher, flatter, or more cut through."],
      ["Why it matters", "This area often sits in one of the cleanest low-tide windows, so the exposed landform is easier to compare round to round."],
      ["Client takeaway", "If change is consistent here as well as in the section graphs, it gives stronger confidence that the broader central estuary is shifting rather than just one local patch."]
    ]
  },
  area5: {
    summary: "Inner transition panorama focused on the quieter zone between beach edge, mudflat, and returning water.",
    stats: [
      ["Main focus", "Cove edge and mudflat", "Useful for reading subtle shoreline adjustments in a more sheltered part of the estuary."],
      ["Best for", "Quieter change signals", "This view helps show smaller shape changes that are easier to miss in the more dynamic outer areas."]
    ],
    details: [
      ["What to look for", "Look at the cove edge, the outline of exposed mud or sand, and how far the open surface reaches into the shelter of the cove."],
      ["Why it matters", "Because this area is calmer, repeated change here can be a useful sign that the estuary is gradually reorganising rather than only reacting at the entrance."],
      ["Client takeaway", "Subtle expansion or retreat in this cove can help explain whether material is settling into sheltered zones or being stripped back out."]
    ]
  },
  area6: {
    summary: "Central sandbar panorama showing one of the key comparison zones where flood water can quickly change access after low tide.",
    stats: [
      ["Main focus", "Sandbar crest and cut-throughs", "Use this view to examine exposed bar shape and the low channels that begin to refill first."],
      ["Best for", "Post-low-tide response", "Helpful for understanding how quickly the visible landform starts to change once water returns."]
    ],
    details: [
      ["What to look for", "Look for bar height, the position of shallow cut-throughs, and where returning water begins to break the exposed surface apart."],
      ["Why it matters", "This is a strong area for explaining that apparent change can come from both real surface movement and the timing of flood water."],
      ["Client takeaway", "If the bar stays broad and high across rounds, that suggests resilience or build-up; if channels open earlier or cut deeper, it can point to weakening or redistribution."]
    ]
  },
  area7: {
    summary: "Upper-inner estuary panorama showing a calmer reach where late-day survey windows still give useful comparisons as the tide returns.",
    stats: [
      ["Main focus", "Inner-estuary margins", "Useful for reading how exposed edges and quieter sediment zones are holding their shape."],
      ["Best for", "Settling-zone checks", "This area helps show whether material is accumulating further inland rather than only at the mouth."]
    ],
    details: [
      ["What to look for", "Look at the edge lines of exposed sediment, the width of the inner flats, and any signs that channels are tightening or spreading."],
      ["Why it matters", "This reach often changes more gently than the entrance, so repeated patterns here can be especially informative."],
      ["Client takeaway", "Steady build-up inland can suggest sediment is continuing to settle up-estuary, while retreating edges may point to reworking or wash-back."]
    ]
  },
  area8: {
    summary: "Upper-reach panorama covering the broad mudflat and channel-edge relationships that are easiest to read.",
    stats: [
      ["Main focus", "Upper-estuary flats", "Use this panorama to compare how much of the upper estuary is exposed and where water is still holding."],
      ["Best for", "Upper-reach context", "Helpful for explaining how the inland end of the system behaves differently from the outer mouth."]
    ],
    details: [
      ["What to look for", "Look at the width of exposed upper flats, the channel edge position, and how much standing water remains across the reach."],
      ["Why it matters", "This is a useful context view because the upper estuary often responds on a different timing and with different sediment behaviour than the outer sections."],
      ["Client takeaway", "If the upper reach is staying wetter or narrower than expected, that can explain why some comparisons are weaker here than in the lower estuary."]
    ]
  }
};

function renderPanorama() {
  const survey = currentSurvey();
  const area = currentArea();
  const embedUrl = configuredPanoramaEmbed(survey.id, area.id);
  const hasEmbed = Boolean(String(embedUrl || "").trim());
  const guide = PANORAMA_AREA_GUIDES[area.id] || {
    summary: `Panorama view for ${area.label}.`,
    stats: [
      ["Main focus", area.label, "Area-specific panorama view."],
      ["Best for", "Visual context", "Use this view alongside the imagery and sections panels."]
    ],
    details: [
      ["What to look for", "Use this panorama as a visual context layer for the selected monitoring area."],
      ["Why it matters", "It gives a client-friendly view of the area alongside the measured survey outputs."]
    ]
  };

  els.panoramaSummary.textContent = hasEmbed
    ? guide.summary
    : `${guide.summary} Hosted tour link still to be added.`;

  if (hasEmbed) {
    els.panoramaFrame.src = embedUrl;
  } else {
    els.panoramaFrame.removeAttribute("src");
  }

  els.panoramaStats.innerHTML = guide.stats
    .map(([label, value, hint]) => metric(label, value, hint))
    .join("");

  els.panoramaDetails.innerHTML = [
    ...guide.details.map(([label, value]) => detail(label, value)),
    ...(hasEmbed ? [] : [detail("Current state", "No hosted panorama link has been added for this selected area yet.")])
  ].join("");
}

async function renderVolumeLegacy() {
  const project = currentProject();
  const survey = currentSurvey();
  const area = currentArea();
  const baselineSurvey = activeComparisonSurvey(project, survey);
  const volumeDataset = currentVolumeDataset();
  const areaDataset = currentAreaVolumeDataset();
  const sharedPolygons = await loadSharedAreaPolygons(project.id, area.id);
  const configuredPolygons = areaDataset?.polygons || [];
  const polygons = mergeVolumePolygons(configuredPolygons, sharedPolygons);
  const hasConfiguredRows = configuredPolygons.length > 0;
  const [baselineImageSrc, currentImageSrc] = await Promise.all([
    baselineSurvey ? resolveExistingAsset(surveyAssetCandidates(project.id, baselineSurvey.id, area.id, "ortho.jpg")) : Promise.resolve(""),
    resolveExistingAsset(surveyAssetCandidates(project.id, survey.id, area.id, "ortho.jpg"))
  ]);
  const baselineImageExists = Boolean(baselineImageSrc);
  const currentImageExists = Boolean(currentImageSrc);

  renderVolumePolygonOverlay(els.volumeBaselineOverlay, baselineImageExists ? polygons : []);
  renderVolumePolygonOverlay(els.volumeCurrentOverlay, currentImageExists ? polygons : []);

  const totals = configuredPolygons.reduce((acc, item) => {
    acc.gain += Number(item.gainM3 || 0);
    acc.loss += Number(item.lossM3 || 0);
    acc.net += Number(item.netM3 || 0);
    return acc;
  }, { gain: 0, loss: 0, net: 0 });

  const volumeLegendMarkup = `
    <div class="detail-item">
      <strong>Change colour key</strong>
      <div class="volume-change-key">
        <span class="volume-change-key__item"><span class="volume-change-key__swatch volume-change-key__swatch--red"></span>&lt; -0.20 m</span>
        <span class="volume-change-key__item"><span class="volume-change-key__swatch volume-change-key__swatch--orange"></span>-0.20 to -0.05 m</span>
        <span class="volume-change-key__item"><span class="volume-change-key__swatch volume-change-key__swatch--yellow"></span>-0.05 to 0.05 m</span>
        <span class="volume-change-key__item"><span class="volume-change-key__swatch volume-change-key__swatch--green"></span>0.05 to 0.20 m</span>
        <span class="volume-change-key__item"><span class="volume-change-key__swatch volume-change-key__swatch--blue"></span>&gt; 0.20 m</span>
      </div>
      <p>Blue and green show where the later survey stands higher or looks more built up. Yellow sits close to little or no change. Orange and red show where the earlier survey stood higher or where material appears to have been lost by the later survey.</p>
    </div>
  `;

  if (!baselineSurvey && !volumeDataset) {
    els.volumeSummary.textContent = `${survey.label} is the baseline round, so volume change is not yet available. Switch to a later survey round once a comparison has been calculated.`;
    els.volumeImageSummary.textContent = "The imagery panel will show baseline and repeat aerial views once a comparison round exists.";
    els.volumeBaselineLabel.textContent = "No baseline comparison yet";
    els.volumeCurrentLabel.textContent = survey.shortDate;
    els.volumeBaselineImage.removeAttribute("src");
    if (currentImageExists) {
      els.volumeCurrentImage.src = currentImageSrc;
      els.volumeCurrentImage.alt = `${area.label} ${survey.label} aerial view`;
      els.volumeCurrentCaption.textContent = `${area.label} in ${survey.label}. This acts as the visual baseline for future volume reporting.`;
    } else {
      els.volumeCurrentImage.removeAttribute("src");
      els.volumeCurrentCaption.textContent = "No aerial view has been uploaded yet for this area in the selected survey.";
    }
    els.volumeBaselineCaption.textContent = "Volume comparisons begin once a later survey round is available for the same area.";
    els.volumeMetricGrid.innerHTML = [
      metric("Selected survey", survey.shortDate, "Current round"),
      metric("Comparison status", "Baseline only", "Volume change starts on repeat rounds"),
      metric("Current area", area.label, area.overviewCode),
      metric("Next step", "Add repeat survey", "Then upload the sandbar volume results")
    ].join("");
    els.volumeMethod.innerHTML = [
      detail("How this will work", "Volume change will be calculated from one elevation surface minus another inside fixed sandbar polygons."),
      detail("What goes into the app", "Gain, loss, and net cubic metre values for each monitored sandbar, plus a short plain-English note.")
    ].join("");
    els.volumeNarrative.innerHTML = [
      detail("Why this matters", "This is the clearest way to explain whether the estuary bars are building up, flattening out, or eroding away between survey rounds."),
      detail("What clients should see", "A simple readout of where sediment has been gained, where it has been lost, and how much the net change is in cubic metres.")
    ].join("");
    els.volumeAreaGrid.innerHTML = `
      <article class="card">
        <p class="muted">${escapeHtml(area.overviewCode)} - ${escapeHtml(area.label)}</p>
        <h3>Awaiting first comparison dataset</h3>
        <p>Once a repeat survey has been processed, this page will show per-sandbar gain, loss, and net volume change for this area.</p>
      </article>
    `;
    return;
  }

  const baselineLabel = volumeDataset?.baselineSurveyId
    ? (project.surveys.find((item) => item.id === volumeDataset.baselineSurveyId)?.label || baselineSurvey?.label || "baseline survey")
    : (baselineSurvey?.label || "baseline survey");

  els.volumeSummary.textContent = `${survey.label} is being compared against ${baselineLabel} for ${area.label}. This view translates elevation-surface change into plain-English cubic metre results for monitored sandbars.`;
  els.volumeImageSummary.textContent = "These aerial views give clients a quick visual before-and-after context for the same monitored area. The cubic metre figures underneath explain how much material was gained or lost.";
  els.volumeBaselineLabel.textContent = baselineSurvey?.shortDate || "Baseline survey";
  els.volumeCurrentLabel.textContent = survey.shortDate;
  if (baselineImageExists) {
    els.volumeBaselineImage.src = baselineImageSrc;
    els.volumeBaselineImage.alt = `${area.label} ${baselineLabel} aerial view`;
    els.volumeBaselineCaption.textContent = `${area.label} before the measured change. Use this to see the earlier bar shape and exposed ground pattern.`;
  } else {
    els.volumeBaselineImage.removeAttribute("src");
    els.volumeBaselineCaption.textContent = `No baseline aerial view is currently available for ${area.label}.`;
  }
  if (currentImageExists) {
    els.volumeCurrentImage.src = currentImageSrc;
    els.volumeCurrentImage.alt = `${area.label} ${survey.label} aerial view`;
    els.volumeCurrentCaption.textContent = `${area.label} during the current survey round. The sandbar volume figures below describe how this surface differs from the earlier one.`;
  } else {
    els.volumeCurrentImage.removeAttribute("src");
    els.volumeCurrentCaption.textContent = `No current aerial view is currently available for ${area.label}.`;
  }
  els.volumeMetricGrid.innerHTML = [
    metric("Monitored sandbars", String(polygons.length), area.overviewCode),
    metric("Total gain", formatVolume(totals.gain), "Deposited sediment"),
    metric("Total loss", formatVolume(totals.loss), "Eroded sediment"),
    metric("Net change", formatVolume(totals.net), totals.net >= 0 ? "Overall build-up" : "Overall erosion")
  ].join("");

  els.volumeMethod.innerHTML = [
    detail("Comparison pair", `${baselineLabel} compared with ${survey.label}.`),
    detail("Calculation method", areaDataset?.method || volumeDataset?.method || "DSM difference raster clipped to fixed sandbar polygons."),
    detail("Grid note", areaDataset?.cellSize || volumeDataset?.cellSize || "Add cell size or processing note in admin once the calculation has been run."),
    detail("Area note", areaDataset?.notes || "Add a short survey-specific note here to explain what changed in this part of the estuary.")
  ].join("");

  els.volumeNarrative.innerHTML = polygons.length
    ? [
      detail("What this means", totals.net >= 0
        ? `Across ${area.label}, the monitored bars currently show a net build-up of ${formatVolume(totals.net)} over this comparison window.`
        : `Across ${area.label}, the monitored bars currently show a net erosion of ${formatVolume(Math.abs(totals.net))} over this comparison window.`),
      detail("How to explain it", "Gain means material has accumulated. Loss means material has been removed. Net change is the balance after both are considered together."),
      detail("Confidence", polygons.map((item) => `${item.label}: ${item.confidence || volumeChangeSettings.defaultConfidence}`).join(" | "))
    ].join("")
    : [
      detail("Awaiting area figures", `The comparison round exists for ${survey.label}, but no per-sandbar cubic metre figures have been entered yet for ${area.label}.`),
      detail("Next step", "Use the admin console to add the calculation method, area note, and one row per sandbar.")
    ].join("");

  els.volumeAreaGrid.innerHTML = polygons.length
    ? polygons.map((item) => `
      <article class="card">
        <div class="volume-card__meta">
          <div>
            <p class="muted">${escapeHtml(area.overviewCode)} - ${escapeHtml(item.id || "")}</p>
            <h3>${escapeHtml(item.label)}</h3>
          </div>
          <span class="chip">${escapeHtml(item.confidence || volumeChangeSettings.defaultConfidence)}</span>
        </div>
        <div class="volume-card__grid">
          <div class="volume-mini volume-mini--gain">
            <span class="muted">Gain</span>
            <strong>${escapeHtml(formatVolume(item.gainM3))}</strong>
          </div>
          <div class="volume-mini volume-mini--loss">
            <span class="muted">Loss</span>
            <strong>${escapeHtml(formatVolume(item.lossM3))}</strong>
          </div>
          <div class="volume-mini volume-mini--net">
            <span class="muted">Net</span>
            <strong>${escapeHtml(formatVolume(item.netM3))}</strong>
          </div>
        </div>
        <p>${escapeHtml(item.summary || "No plain-English summary added yet.")}</p>
      </article>
    `).join("")
    : `
      <article class="card">
        <p class="muted">${escapeHtml(area.overviewCode)} - ${escapeHtml(area.label)}</p>
        <h3>Ready for sandbar results</h3>
        <p>This survey pair is set up for volume reporting. Add the per-sandbar cubic metre rows in admin when the QGIS calculation is complete.</p>
      </article>
    `;
}

async function renderVolumePrevious() {
  const project = currentProject();
  const survey = currentSurvey();
  const area = currentArea();
  const baselineSurvey = activeComparisonSurvey(project, survey);
  const volumeDataset = currentVolumeDataset();
  const areaDataset = currentAreaVolumeDataset();
  const sharedPolygons = await loadSharedAreaPolygons(project.id, area.id);
  const configuredPolygons = areaDataset?.polygons || [];
  const polygons = mergeVolumePolygons(configuredPolygons, sharedPolygons);
  const hasConfiguredRows = configuredPolygons.length > 0;
  const [baselineImageSrc, currentImageSrc] = await Promise.all([
    baselineSurvey ? resolveExistingAsset(surveyAssetCandidates(project.id, baselineSurvey.id, area.id, "ortho.jpg")) : Promise.resolve(""),
    resolveExistingAsset(surveyAssetCandidates(project.id, survey.id, area.id, "ortho.jpg"))
  ]);
  const baselineImageExists = Boolean(baselineImageSrc);
  const currentImageExists = Boolean(currentImageSrc);

  renderVolumePolygonOverlay(els.volumeBaselineOverlay, polygons);
  renderVolumePolygonOverlay(els.volumeCurrentOverlay, polygons);

  const totals = configuredPolygons.reduce((acc, item) => {
    acc.gain += Number(item.gainM3 || 0);
    acc.loss += Number(item.lossM3 || 0);
    acc.net += Number(item.netM3 || 0);
    return acc;
  }, { gain: 0, loss: 0, net: 0 });

  if (!baselineSurvey && !volumeDataset) {
    els.volumeSummary.textContent = `${survey.label} is the baseline round, so volume change is not yet available. Switch to a later survey round once a comparison has been calculated.`;
    els.volumeImageSummary.textContent = "The imagery panel will show baseline and repeat aerial views once a comparison round exists.";
    els.volumeBaselineLabel.textContent = "No baseline comparison yet";
    els.volumeCurrentLabel.textContent = survey.shortDate;
    els.volumeBaselineImage.removeAttribute("src");
    if (currentImageExists) {
      els.volumeCurrentImage.src = currentImageSrc;
      els.volumeCurrentImage.alt = `${area.label} ${survey.label} aerial view`;
      els.volumeCurrentCaption.textContent = `${area.label} in ${survey.label}. This acts as the visual baseline for future volume reporting.`;
    } else {
      els.volumeCurrentImage.removeAttribute("src");
      els.volumeCurrentCaption.textContent = "No aerial view has been uploaded yet for this area in the selected survey.";
    }
    els.volumeBaselineCaption.textContent = "Volume comparisons begin once a later survey round is available for the same area.";
    els.volumeMetricGrid.innerHTML = [
      metric("Selected survey", survey.shortDate, "Current round"),
      metric("Comparison status", "Baseline only", "Volume change starts on repeat rounds"),
      metric("Current area", area.label, area.overviewCode),
      metric("Next step", "Add repeat survey", "Then upload the sandbar volume results")
    ].join("");
    els.volumeMethod.innerHTML = [
      detail("How this will work", "Volume change will be calculated from one elevation surface minus another inside fixed sandbar polygons."),
      detail("What goes into the app", "Gain, loss, and net cubic metre values for each monitored sandbar, plus a short plain-English note.")
    ].join("");
    els.volumeNarrative.innerHTML = [
      detail("Why this matters", "This is the clearest way to explain whether the estuary bars are building up, flattening out, or eroding away between survey rounds."),
      detail("What clients should see", "A simple readout of where sediment has been gained, where it has been lost, and how much the net change is in cubic metres.")
    ].join("");
    els.volumeAreaGrid.innerHTML = polygons.length
      ? polygons.map((item) => `
        <article class="card">
          <p class="muted">${escapeHtml(area.overviewCode)} - ${escapeHtml(item.id || "")}</p>
          <h3>${escapeHtml(item.label)}</h3>
          <p>${escapeHtml(item.notes || "Monitored sandbar polygon ready. Repeat-survey volume figures will slot into this shape once the comparison is processed.")}</p>
        </article>
      `).join("")
      : `
        <article class="card">
          <p class="muted">${escapeHtml(area.overviewCode)} - ${escapeHtml(area.label)}</p>
          <h3>Awaiting first comparison dataset</h3>
          <p>Once a repeat survey has been processed, this page will show per-sandbar gain, loss, and net volume change for this area.</p>
        </article>
      `;
    return;
  }

  const baselineLabel = volumeDataset?.baselineSurveyId
    ? (project.surveys.find((item) => item.id === volumeDataset.baselineSurveyId)?.label || baselineSurvey?.label || "baseline survey")
    : (baselineSurvey?.label || "baseline survey");

  els.volumeSummary.textContent = `${survey.label} is being compared against ${baselineLabel} for ${area.label}. This view translates elevation-surface change into plain-English cubic metre results for monitored sandbars.`;
  els.volumeImageSummary.textContent = "These aerial views give clients a quick visual before-and-after context for the same monitored area. The cubic metre figures underneath explain how much material was gained or lost.";
  els.volumeBaselineLabel.textContent = baselineSurvey?.shortDate || "Baseline survey";
  els.volumeCurrentLabel.textContent = survey.shortDate;
  if (baselineImageExists) {
    els.volumeBaselineImage.src = baselineImageSrc;
    els.volumeBaselineImage.alt = `${area.label} ${baselineLabel} aerial view`;
    els.volumeBaselineCaption.textContent = `${area.label} before the measured change. Use this to see the earlier bar shape and exposed ground pattern.`;
  } else {
    els.volumeBaselineImage.removeAttribute("src");
    els.volumeBaselineCaption.textContent = `No baseline aerial view is currently available for ${area.label}.`;
  }
  if (currentImageExists) {
    els.volumeCurrentImage.src = currentImageSrc;
    els.volumeCurrentImage.alt = `${area.label} ${survey.label} aerial view`;
    els.volumeCurrentCaption.textContent = `${area.label} during the current survey round. The sandbar volume figures below describe how this surface differs from the earlier one.`;
  } else {
    els.volumeCurrentImage.removeAttribute("src");
    els.volumeCurrentCaption.textContent = `No current aerial view is currently available for ${area.label}.`;
  }

  els.volumeMetricGrid.innerHTML = hasConfiguredRows
    ? [
      metric("Monitored sandbars", String(polygons.length), area.overviewCode),
      metric("Total gain", formatVolume(totals.gain), "Deposited sediment"),
      metric("Total loss", formatVolume(totals.loss), "Eroded sediment"),
      metric("Net change", formatVolume(totals.net), totals.net >= 0 ? "Overall build-up" : "Overall erosion")
    ].join("")
    : [
      metric("Monitored sandbars", String(polygons.length), area.overviewCode),
      metric("Comparison pair", `${baselineSurvey?.shortDate || "Baseline"} to ${survey.shortDate}`, "Imagery ready"),
      metric("Polygon setup", polygons.length ? "Ready" : "Missing", polygons.length ? "Fixed monitoring zones loaded" : "Add shared sandbar polygons"),
      metric("Next step", "Add m3 values", "Enter gain, loss, and net per sandbar in admin")
    ].join("");

  els.volumeMethod.innerHTML = [
    detail("Comparison pair", `${baselineLabel} compared with ${survey.label}.`),
    detail("Calculation method", areaDataset?.method || volumeDataset?.method || "DSM difference raster clipped to fixed sandbar polygons."),
    detail("Grid note", areaDataset?.cellSize || volumeDataset?.cellSize || "Add cell size or processing note in admin once the calculation has been run."),
    detail("Area note", areaDataset?.notes || "Add a short survey-specific note here to explain what changed in this part of the estuary.")
  ].join("");

  els.volumeNarrative.innerHTML = hasConfiguredRows
    ? [
      detail("What this means", totals.net >= 0
        ? `Across ${area.label}, the monitored bars currently show a net build-up of ${formatVolume(totals.net)} over this comparison window.`
        : `Across ${area.label}, the monitored bars currently show a net erosion of ${formatVolume(Math.abs(totals.net))} over this comparison window.`),
      detail("How to explain it", "Gain means material has accumulated. Loss means material has been removed. Net change is the balance after both are considered together."),
      detail("Confidence", polygons.map((item) => `${item.label}: ${item.confidence || volumeChangeSettings.defaultConfidence}`).join(" | "))
    ].join("")
    : [
      detail("Awaiting area figures", polygons.length
        ? `The comparison round exists for ${survey.label}, and the monitored polygons are loaded for ${area.label}, but no per-sandbar cubic metre figures have been entered yet.`
        : `The comparison round exists for ${survey.label}, but no monitored sandbar polygons or cubic metre figures have been entered yet for ${area.label}.`),
      detail("Next step", polygons.length
        ? "Use the admin console to add the gain, loss, and net values for each monitored sandbar."
        : "Add the shared sandbar polygons first, then enter the gain, loss, and net values in admin.")
    ].join("");

  els.volumeAreaGrid.innerHTML = hasConfiguredRows
    ? polygons.map((item) => `
      <article class="card">
        <div class="volume-card__meta">
          <div>
            <p class="muted">${escapeHtml(area.overviewCode)} - ${escapeHtml(item.id || "")}</p>
            <h3>${escapeHtml(item.label)}</h3>
          </div>
          <span class="chip">${escapeHtml(item.confidence || volumeChangeSettings.defaultConfidence)}</span>
        </div>
        <div class="volume-card__grid">
          <div class="volume-mini volume-mini--gain">
            <span class="muted">Gain</span>
            <strong>${escapeHtml(formatVolume(item.gainM3))}</strong>
          </div>
          <div class="volume-mini volume-mini--loss">
            <span class="muted">Loss</span>
            <strong>${escapeHtml(formatVolume(item.lossM3))}</strong>
          </div>
          <div class="volume-mini volume-mini--net">
            <span class="muted">Net</span>
            <strong>${escapeHtml(formatVolume(item.netM3))}</strong>
          </div>
        </div>
        <p>${escapeHtml(item.summary || "No plain-English summary added yet.")}</p>
      </article>
    `).join("")
    : polygons.length
      ? polygons.map((item) => `
        <article class="card">
          <p class="muted">${escapeHtml(area.overviewCode)} - ${escapeHtml(item.id || "")}</p>
          <h3>${escapeHtml(item.label)}</h3>
          <p>${escapeHtml(item.notes || "Fixed monitoring polygon loaded and ready for cubic metre reporting.")}</p>
        </article>
      `).join("")
      : `
        <article class="card">
          <p class="muted">${escapeHtml(area.overviewCode)} - ${escapeHtml(area.label)}</p>
          <h3>Ready for sandbar results</h3>
          <p>This survey pair is set up for volume reporting. Add the per-sandbar cubic metre rows in admin when the QGIS calculation is complete.</p>
        </article>
      `;
}

async function renderVolume() {
  const render = beginTabRender("volume");
  const project = currentProject();
  const selectedSurvey = currentSurvey();
  if (selectedSurvey.id === "2026-10-12" && !currentVolumeDataset()) {
    await renderPendingVolumeVerification(project, selectedSurvey, currentArea(), () => isCurrentTabRender(render));
    return;
  }
  const sandboxComparisonEntries = Object.entries(project.volumeChangeComparisons || {})
    .filter(([, entry]) => entry?.areas?.[volumeChangeSettings.sandboxAreaId]);
  const sandboxComparisonEntry = sandboxComparisonEntries
      .sort((a, b) => {
        const aIndex = project.surveys.findIndex((item) => item.id === a[0]);
        const bIndex = project.surveys.findIndex((item) => item.id === b[0]);
        return bIndex - aIndex;
      })[0]
    || null;
  const sandboxArea = areas().find((item) => item.id === volumeChangeSettings.sandboxAreaId) || currentArea();
  const area = sandboxArea;
  const survey = sandboxComparisonEntry
    ? (project.surveys.find((item) => item.id === sandboxComparisonEntry[0]) || currentSurvey())
    : currentSurvey();
  const volumeDataset = sandboxComparisonEntry ? sandboxComparisonEntry[1] : currentVolumeDataset();
  const baselineSurvey = volumeDataset?.baselineSurveyId
    ? (project.surveys.find((item) => item.id === volumeDataset.baselineSurveyId) || activeComparisonSurvey(project, survey))
    : activeComparisonSurvey(project, survey);
  const areaDataset = volumeDataset?.areas?.[sandboxArea.id] || null;
  const sharedPolygons = await loadSharedAreaPolygons(project.id, sandboxArea.id);
  if (!isCurrentTabRender(render)) return;
  const configuredPolygons = areaDataset?.polygons || [];
  const polygons = mergeVolumePolygons(configuredPolygons, sharedPolygons);
  const hasConfiguredRows = configuredPolygons.length > 0;
  const previewMode = areaDataset?.previewMode || "";
  const previewImageFile = areaDataset?.previewImage || "";
  const previewBaselineImageFile = areaDataset?.previewBaselineImage || "";
  const previewCurrentImageFile = areaDataset?.previewCurrentImage || "";
  const previewBaselineLabel = areaDataset?.previewBaselineLabel || "";
  const previewCurrentLabel = areaDataset?.previewCurrentLabel || "";
  const previewBaselineCaption = areaDataset?.previewBaselineCaption || "";
  const previewCurrentCaption = areaDataset?.previewCurrentCaption || "";
  const previewLabel = areaDataset?.previewLabel || "Sandbar Volume Change Preview";
  const previewCaption = areaDataset?.previewCaption
    || "This first preview places the measured change map over the latest aerial image so people can see where the monitored sandbar appears to be building up or wearing away inside the measured zone.";
  const viewerEmbedUrl = areaDataset?.viewerEmbedUrl || "";
  const viewerTitle = areaDataset?.viewerTitle || "Area Change Viewer";
  const viewerSummary = areaDataset?.viewerSummary
    || "Explore the tested area in 3D, then use the figures and supporting maps alongside it to interpret where material appears to have been gained or lost.";
  const viewerStats = areaDataset?.viewerStats || null;
  const viewerGuideTitle = areaDataset?.viewerGuideTitle || "How to read this viewer";
  const viewerGuideWhatIs = areaDataset?.viewerGuideWhatIs
    || "This model lets you look at the same part of the beach in 3D and see where the later survey looks higher or lower than the earlier one. Use it as a visual check alongside the simple figures and maps below.";
  const viewerGuideColours = areaDataset?.viewerGuideColours
    || "Show base terrain turns the latest beach surface on or off. With it on, you can see the actual shape of the most recent scan underneath the colours. With it off, the change colours are easier to read on their own. Bigger point size makes the surface look fuller and easier to see. Smaller point size makes it look finer and lighter.";
  const viewerGuideUse = areaDataset?.viewerGuideUse
    || "Start by turning the model around and zooming into the area you care about. If the view feels too busy, switch off Show base terrain to focus on the colour change only. If the model looks too thin or patchy, increase point size. If it looks too chunky, reduce point size for a cleaner look.";
  const trendData = area.id === volumeChangeSettings.sandboxAreaId ? await loadSandboxTrendData() : null;
  if (!isCurrentTabRender(render)) return;

  const [
    baselineImageSrc,
    currentImageSrc,
    previewImageSrc,
    previewBaselineImageSrc,
    previewCurrentImageSrc
  ] = await Promise.all([
    baselineSurvey ? resolveExistingAsset(surveyAssetCandidates(project.id, baselineSurvey.id, sandboxArea.id, "ortho.jpg")) : Promise.resolve(""),
    resolveExistingAsset(surveyAssetCandidates(project.id, survey.id, sandboxArea.id, "ortho.jpg")),
    previewImageFile
      ? resolveExistingAsset([
        surveyAssetPath(project.id, survey.id, sandboxArea.id, previewImageFile),
        baselineSurvey ? surveyAssetPath(project.id, baselineSurvey.id, sandboxArea.id, previewImageFile) : ""
      ])
      : Promise.resolve(""),
    previewBaselineImageFile
      ? resolveExistingAsset([
        baselineSurvey ? surveyAssetPath(project.id, baselineSurvey.id, sandboxArea.id, previewBaselineImageFile) : "",
        surveyAssetPath(project.id, survey.id, sandboxArea.id, previewBaselineImageFile)
      ])
      : Promise.resolve(""),
    previewCurrentImageFile
      ? resolveExistingAsset([
        surveyAssetPath(project.id, survey.id, sandboxArea.id, previewCurrentImageFile),
        baselineSurvey ? surveyAssetPath(project.id, baselineSurvey.id, sandboxArea.id, previewCurrentImageFile) : ""
      ])
      : Promise.resolve("")
  ]);
  if (!isCurrentTabRender(render)) return;
  const allReferenceMaps = await loadSandboxReferenceMaps(project.id, sandboxArea.id);
  if (!isCurrentTabRender(render)) return;

  const baselineImageExists = Boolean(baselineImageSrc);
  const currentImageExists = Boolean(currentImageSrc);
  const useSinglePreview = hasConfiguredRows && previewMode === "single" && Boolean(previewImageSrc);
  const usePairedPreview = hasConfiguredRows && previewMode === "pair" && Boolean(previewBaselineImageSrc) && Boolean(previewCurrentImageSrc);

  const totals = configuredPolygons.reduce((acc, item) => {
    acc.gain += Number(item.gainM3 || 0);
    acc.loss += Number(item.lossM3 || 0);
    acc.net += Number(item.netM3 || 0);
    return acc;
  }, { gain: 0, loss: 0, net: 0 });

  const setViewerState = (enabled) => {
    els.volumeViewerPanel.classList.toggle("is-hidden", !enabled);
    if (!enabled) {
      els.volumeViewerFrame.removeAttribute("src");
      els.volumeViewerTitle.textContent = "Area Change Viewer";
      els.volumeViewerSummary.textContent = "";
      els.volumeViewerGuide.innerHTML = "";
      els.volumeViewerStats.innerHTML = "";
      els.volumeViewerStats.classList.add("is-hidden");
      els.volumeViewerDetails.innerHTML = "";
      return;
    }

    els.volumeViewerTitle.textContent = viewerTitle;
    els.volumeViewerSummary.textContent = viewerSummary;
    els.volumeViewerGuide.innerHTML = `
      <div class="volume-viewer-guide__head">
        <p class="eyebrow">Before you start</p>
        <h3>${escapeHtml(viewerGuideTitle)}</h3>
      </div>
      <div class="volume-viewer-guide__grid">
        <article class="volume-viewer-guide__card">
          <strong>What this is</strong>
          <p>${escapeHtml(viewerGuideWhatIs)}</p>
        </article>
        <article class="volume-viewer-guide__card">
          <strong>What the colours show</strong>
          <p>${escapeHtml(viewerGuideColours)}</p>
        </article>
        <article class="volume-viewer-guide__card">
          <strong>How to use it</strong>
          <p>${escapeHtml(viewerGuideUse)}</p>
        </article>
      </div>
    `;
    els.volumeViewerFrame.src = viewerEmbedUrl;
    els.volumeViewerStats.innerHTML = "";
    els.volumeViewerStats.classList.add("is-hidden");
    els.volumeViewerDetails.innerHTML = [
      detail("How to use it", "Drag to orbit, scroll to zoom, and pan to inspect where the change surface sits against the underlying terrain."),
      detail("What the colours mean", "Cool colours show relative build-up, warmer colours show relative lowering, and the paired maps underneath give a flatter plan-view readout."),
      detail("Processing note", viewerStats
        ? `Grid size ${viewerStats.gridSize || "--"} with a reporting threshold of ${viewerStats.threshold || "--"}.`
        : "Viewer details will appear here once the trial metadata has been entered.")
    ].join("");
  };

  const setTrendState = (data) => {
    els.volumeTrendPanel.classList.toggle("is-hidden", !data);
    if (!data) {
      state.volumeLightboxLegendItems = [];
      els.volumeTrendBody.innerHTML = "";
      return;
    }

    const pairSummaries = trendPairSummaries(data.stats);
    const trendClasses = sortedTrendClasses(data.stats.trend_classes || []);
    const topClass = trendClasses[0] || null;
    state.volumeLightboxLegendItems = trendClasses.map((item) => ({
      label: item.label,
      description: trendClassExplanation(item.key),
      meta: `${formatSquareMetres(item.area_m2)} | ${fixed(item.percent_of_classified_area, 1)}% of the classified area`,
      color: `rgb(${item.color_rgba.slice(0, 3).join(",")})`
    }));
    els.volumeTrendBody.innerHTML = `
      <div class="volume-trend-top">
        <div class="volume-trend-callout">
          <div class="volume-trend-callout__head">
            <div>
              <span class="eyebrow">Plain-English takeaway</span>
              <h3>${escapeHtml(data.manifest.summary?.top_trend_class || topClass?.label || "Trend review")}</h3>
            </div>
            <p class="volume-trend-meta">${escapeHtml(`${formatSquareMetres(data.stats.classified_area?.valid_area_m2 || 0)} reviewed | ${fixed(data.stats.classified_area?.coverage_percent_of_boundary || 0, 1)}% coverage | ${fixed(data.stats.classification_threshold_m || 0, 2)} m threshold`)}</p>
          </div>
          <p>${escapeHtml(trendHeadline(topClass))}</p>
        </div>
        <div class="volume-trend-pairs">
          ${pairSummaries.map((item) => `
            <article class="volume-trend-pair-card">
              <p class="eyebrow">${escapeHtml(item.label)}</p>
              <h3>${escapeHtml(item.readoutTitle)}</h3>
              <p>${escapeHtml(item.readoutCopy)}</p>
              <div class="volume-card__grid">
                <div class="volume-mini volume-mini--gain">
                  <span class="muted">Material added</span>
                  <strong>${escapeHtml(formatVolume(item.added))}</strong>
                </div>
                <div class="volume-mini volume-mini--loss">
                  <span class="muted">Material removed</span>
                  <strong>${escapeHtml(formatVolume(item.removed))}</strong>
                </div>
                <div class="volume-mini volume-mini--net">
                  <span class="muted">Overall balance</span>
                  <strong>${escapeHtml(formatVolume(item.net))}</strong>
                </div>
              </div>
              <p class="muted">${escapeHtml(item.supportingCopy)}</p>
            </article>
          `).join("")}
        </div>
      </div>
      <figure class="volume-trend-map" data-area-id="${escapeAttr(sandboxArea.id)}">
        <button
          class="volume-trend-map__button"
          type="button"
          data-volume-lightbox-src="${escapeAttr(data.imageSrc)}"
          data-volume-lightbox-eyebrow="Trend analysis map"
          data-volume-lightbox-title="${escapeAttr(`${sandboxArea.label} trend analysis map`)}"
          data-volume-lightbox-caption="Expanded trend view with the class summary shown alongside it. Use the zoom controls to inspect the map in more detail."
          data-volume-lightbox-alt="Trend classification map for ${escapeAttr(data.manifest.area_label || sandboxArea.label)} across the available survey rounds"
          data-volume-lightbox-legend="trend-map"
          data-volume-lightbox-rotation="0"
        >
          <div class="volume-trend-map__stage">
          <img loading="lazy" decoding="async" src="${escapeAttr(data.imageSrc)}" alt="Trend classification map for ${escapeAttr(data.manifest.area_label || sandboxArea.label)} across the available survey rounds">
          </div>
        </button>
        <figcaption class="muted">Use this map as the long-term view. The 3D viewer focuses on the latest comparison, while this shows the broader multi-round pattern in one place.</figcaption>
      </figure>
      <div class="volume-trend-classes">
        ${trendClasses.map((item) => `
          <article class="volume-trend-class-card">
            <div class="volume-trend-class-card__head">
              <span class="volume-trend-swatch" style="background: rgb(${item.color_rgba.slice(0, 3).join(",")});"></span>
              <strong>${escapeHtml(item.label)}</strong>
            </div>
            <p>${escapeHtml(trendClassExplanation(item.key))}</p>
            <p class="muted">${escapeHtml(`${formatSquareMetres(item.area_m2)} | ${fixed(item.percent_of_classified_area, 1)}% of the classified area`)}</p>
          </article>
        `).join("")}
      </div>
    `;
  };

  setTrendState(trendData);
  els.volumeMetricGrid.classList.add("is-hidden");

  els.volumeSandboxBanner.innerHTML = `
    <strong>Demo Preview - ${escapeHtml(sandboxArea.overviewCode)}</strong>
    <p>This demo is now showing the latest Area 8 change-analysis package, including the September Scan 5 comparison figures, supporting flat maps, and the client-facing 3D review link.</p>
  `;

  if (!baselineSurvey && !volumeDataset) {
    setViewerState(false);
    els.volumeSummary.textContent = `${survey.label} is the baseline round, so sandbar change is not available yet. Switch to a later survey round once a comparison has been calculated.`;
    els.volumeImageSummary.textContent = "The image panel will show the first before-and-after sandbar preview once a later survey round exists.";
    renderVolumeReferenceGallery(currentImageExists ? [{
      eyebrow: "Current aerial view",
      title: survey.shortDate,
      badge: area.overviewCode,
      label: area.label,
      src: currentImageSrc,
      alt: `${area.label} ${survey.label} aerial view`,
      caption: `${area.label} in ${survey.label}. This acts as the visual starting point for later sandbar change reporting.`
    }] : []);
    els.volumeMetricGrid.innerHTML = [
      metric("Selected survey", survey.shortDate, "Current round"),
      metric("Comparison status", "Baseline only", "Change reporting starts on repeat rounds"),
      metric("Current area", area.label, area.overviewCode),
      metric("Next step", "Add the next survey", "Then upload the sandbar change results")
    ].join("");
    return;
  }

  setViewerState(Boolean(viewerEmbedUrl));

  const baselineLabel = volumeDataset?.baselineSurveyId
    ? (project.surveys.find((item) => item.id === volumeDataset.baselineSurveyId)?.label || baselineSurvey?.label || "baseline survey")
    : (baselineSurvey?.label || "baseline survey");

  if (!hasConfiguredRows) {
    const previewFallbackCards = [];
    if (currentImageExists) {
      previewFallbackCards.push({
        eyebrow: "Preview coming soon",
        title: `${area.label} test area`,
        badge: survey.shortDate,
        label: "Latest aerial context",
        src: currentImageSrc,
        alt: `${area.label} ${survey.label} aerial view`,
        caption: `${area.label} is ready for sandbar-change testing, but this area does not yet have a finished preview map or measured results.`
      });
    } else if (baselineImageExists) {
      previewFallbackCards.push({
        eyebrow: "Preview coming soon",
        title: `${area.label} test area`,
        badge: baselineSurvey?.shortDate || "Baseline",
        label: "Earlier aerial context",
        src: baselineImageSrc,
        alt: `${area.label} ${baselineLabel} aerial view`,
        caption: `${area.label} is ready for sandbar-change testing, but this area does not yet have a finished preview map or measured results.`
      });
    }
    renderVolumeReferenceGallery(previewFallbackCards);
    els.volumeSummary.textContent = `${area.label} is still in testing for sandbar volume change. ${area.label} currently shows the first working preview of what this page will become as more measured results are added.`;
    els.volumeImageSummary.textContent = "This area is set up for the workflow, but the finished preview map and measured sandbar figures have not been added yet.";
  } else {
    if (useSinglePreview) {
      renderVolumeReferenceGallery([{
        eyebrow: "Preview change map",
        title: previewLabel,
        badge: `${baselineSurvey?.shortDate || baselineLabel} to ${survey.shortDate}`,
        label: area.label,
        src: previewImageSrc,
        alt: `${area.label} sandbar change preview`,
        caption: previewCaption
      }], { single: true });
    els.volumeSummary.textContent = `${area.label} is being compared between ${baselineSurvey?.shortDate || baselineLabel} and ${survey.shortDate}. This first preview shows where the monitored sandbar appears to have built up or worn away over the short gap between surveys.`;
    els.volumeImageSummary.textContent = "The preview map keeps things simple: it shows the measured sandbar, where the change is concentrated, and how the later survey compares with the earlier one.";
    } else if (usePairedPreview) {
      renderVolumeReferenceGallery(allReferenceMaps.length ? allReferenceMaps : [
        {
          eyebrow: previewBaselineLabel || "Height change analysis",
          title: "Survey 1 vs Survey 2",
          badge: "Comparison 1",
          label: "Measured surface difference",
          src: previewBaselineImageSrc,
          alt: `${area.label} ${baselineLabel} volume change context`,
          caption: previewBaselineCaption || `${area.label} with the measured change overlay shown against the earlier survey context.`
        },
        {
          eyebrow: previewCurrentLabel || "Gain and loss classification",
          title: "Survey 1 vs Survey 2",
          badge: "Comparison 1",
          label: "Simplified class view",
          src: previewCurrentImageSrc,
          alt: `${area.label} ${survey.label} volume change context`,
          caption: previewCurrentCaption || `${area.label} with the measured change overlay shown against the later survey context.`
        }
      ], { grouped: allReferenceMaps.length > 0 });
      els.volumeSummary.textContent = `${area.label} is being compared between ${baselineSurvey?.shortDate || baselineLabel} and ${survey.shortDate}. This setup pairs the measured totals with a live 3D viewer and the full supporting comparison-map set so the change is easier to interpret from different angles.`;
      els.volumeImageSummary.textContent = "The full Area 8 comparison package through Scan 5 is shown here: the height-change maps first, then the simpler gain-and-loss class maps. Click any image to open it full screen and zoom in.";
    } else {
      const beforeAfterCards = [];
      if (baselineImageExists) {
        beforeAfterCards.push({
          eyebrow: "Earlier aerial view",
          title: baselineSurvey?.shortDate || "Earlier survey",
          badge: "Before",
          label: area.label,
          src: baselineImageSrc,
          alt: `${area.label} ${baselineLabel} aerial view`,
          caption: `${area.label} before the measured change. Use this to see the earlier sandbar shape and exposed ground pattern.`
        });
      }
      if (currentImageExists) {
        beforeAfterCards.push({
          eyebrow: "Later aerial view",
          title: survey.shortDate,
          badge: "After",
          label: area.label,
          src: currentImageSrc,
          alt: `${area.label} ${survey.label} aerial view`,
          caption: `${area.label} during the later survey round. The figures below describe how this surface differs from the earlier one.`
        });
      }
      renderVolumeReferenceGallery(beforeAfterCards);
      if (!beforeAfterCards.length) {
        renderVolumeReferenceGallery([]);
      }
      els.volumeSummary.textContent = `${survey.label} is being compared against ${baselineLabel} for ${area.label}. This view turns the measured surface change into a simple before-and-after sandbar story.`;
      els.volumeImageSummary.textContent = "These aerial views give quick visual context for the same monitored area. The figures underneath explain how much material appears to have been added or removed.";
    }
  }

  els.volumeMetricGrid.innerHTML = hasConfiguredRows
    ? [
      metric("Measured sandbar zones", String(polygons.length), area.overviewCode),
      metric("Material added", formatVolume(totals.gain), "More material appears in the later survey"),
      metric("Material removed", formatVolume(totals.loss), "Less material appears in the later survey"),
      metric("Overall balance", formatVolume(totals.net), totals.net >= 0 ? "More material overall in the later survey" : "Less material overall in the later survey")
    ].join("")
    : [
      metric("Measured sandbar zones", String(polygons.length), area.overviewCode),
      metric("Comparison pair", `${baselineSurvey?.shortDate || "Baseline"} to ${survey.shortDate}`, "Imagery ready"),
      metric("Polygon setup", polygons.length ? "Ready" : "Missing", polygons.length ? "Fixed monitoring zones loaded" : "Add shared sandbar polygons"),
      metric("Next step", "Add m3 values", "Enter added, removed, and overall balance per sandbar in admin")
    ].join("");

}

async function loadDemoVolumeRegistry() {
  if (!demoVolumeRegistryCachePromise) {
    demoVolumeRegistryCachePromise = fetch(demoVolumeRegistryPath)
      .then((response) => response.ok ? response.json() : null)
      .then((registry) => Array.isArray(registry?.comparisons) ? registry : null)
      .catch(() => null);
  }
  return demoVolumeRegistryCachePromise;
}

function volumeStatusLabel(status) {
  if (status === "published") return "Published";
  if (status === "pending-verification") return "Pending verification";
  return "Unavailable";
}

function volumeStatusDetail(status) {
  if (status === "published") return "Approved client-facing evidence";
  if (status === "pending-verification") return "Quantitative outputs withheld";
  return "Not published in this demo";
}

function surveyLabelForVolume(project, surveyId) {
  return project.surveys.find((survey) => survey.id === surveyId)?.shortDate || surveyId;
}

function comparisonIntervalDays(comparison) {
  const from = Date.parse(`${comparison.fromSurveyId}T12:00:00Z`);
  const to = Date.parse(`${comparison.toSurveyId}T12:00:00Z`);
  return Number.isFinite(from) && Number.isFinite(to) ? Math.round((to - from) / 86400000) : null;
}

function comparisonMapCards(comparison) {
  const interval = comparisonIntervalDays(comparison);
  return (comparison.maps || []).map((map) => ({
    eyebrow: map.kind === "height" ? "Elevation difference" : "Sediment classification",
    title: map.title,
    badge: comparison.title,
    label: interval ? `${interval} day interval` : "Comparison map",
    src: map.src,
    alt: `${comparison.title} ${map.title}`,
    caption: map.kind === "height"
      ? "Plan-view surface-height difference for the published comparison."
      : "Classification of observed sediment lowering and accumulation for the published comparison."
  }));
}

function renderRegistryTrend(trendData, trend) {
  if (!trendData) {
    els.volumeTrendPanel.classList.add("is-hidden");
    return;
  }
  const pairs = trendPairSummaries(trendData.stats);
  const classes = sortedTrendClasses(trendData.stats.trend_classes || []);
  state.volumeLightboxLegendItems = classes.map((item) => ({
    label: item.label,
    description: trendClassExplanation(item.key),
    meta: `${formatSquareMetres(item.area_m2)} | ${fixed(item.percent_of_classified_area, 1)}% of classified area`,
    color: `rgb(${item.color_rgba.slice(0, 3).join(",")})`
  }));
  els.volumeTrendPanel.classList.remove("is-hidden");
  els.volumeTrendBody.innerHTML = `
    <div class="volume-trend-callout">
      <div class="volume-trend-callout__head">
        <div>
          <p class="eyebrow">Published long-term evidence</p>
          <h3>${escapeHtml(trend.coverage)}</h3>
        </div>
        <p class="volume-trend-meta">${escapeHtml(trend.scope)}</p>
      </div>
      <p>${escapeHtml(trend.note)}</p>
    </div>
    <div class="volume-trend-pairs">
      ${pairs.map((pair) => `
        <article class="volume-trend-pair-card">
          <p class="eyebrow">${escapeHtml(pair.label)}</p>
          <h3>${escapeHtml(pair.readoutTitle)}</h3>
          <p>${escapeHtml(pair.readoutCopy)}</p>
          <p class="muted">${escapeHtml(pair.supportingCopy)}</p>
        </article>
      `).join("")}
    </div>
    <figure class="volume-trend-map">
      <button class="volume-trend-map__button" type="button"
        data-volume-lightbox-src="${escapeAttr(trendData.imageSrc)}"
        data-volume-lightbox-eyebrow="Published trend analysis"
        data-volume-lightbox-title="Survey Rounds 1 to 5 trend"
        data-volume-lightbox-caption="Approved long-term classification. Survey Round 6 is not included."
        data-volume-lightbox-alt="Published sediment trend classification map"
        data-volume-lightbox-legend="trend-map">
        <div class="volume-trend-map__stage"><img src="${escapeAttr(trendData.imageSrc)}" alt="Published sediment trend classification map"></div>
      </button>
      <figcaption class="muted">A separate long-term view of the approved Survey 1 to 5 monitoring scope.</figcaption>
    </figure>
  `;
}

async function renderRegistryVolume(registry) {
  const project = currentProject();
  const selectedSurvey = currentSurvey();
  const comparisons = registry.comparisons;
  const selectedComparison = comparisons.find((item) => item.id === state.volumeComparisonId)
    || comparisons.find((item) => item.toSurveyId === selectedSurvey.id)
    || comparisons.find((item) => item.status === "published" && item.evidenceType === "measured")
    || comparisons[0];
  if (!selectedComparison) return;
  state.volumeComparisonId = selectedComparison.id;
  const zones = Array.isArray(selectedComparison.zones) ? selectedComparison.zones : [];
  const selectedZone = zones.find((zone) => zone.id === state.volumeZoneId) || zones[0] || null;
  state.volumeZoneId = selectedZone?.id || null;
  const fromLabel = surveyLabelForVolume(project, selectedComparison.fromSurveyId);
  const toLabel = surveyLabelForVolume(project, selectedComparison.toSurveyId);
  const interval = comparisonIntervalDays(selectedComparison);
  const isMeasured = selectedComparison.status === "published" && selectedComparison.evidenceType === "measured";
  const trendData = await loadSandboxTrendData();

  els.volumeSandboxBanner.innerHTML = `
    <strong>Evidence-led sediment monitoring</strong>
    <p>${escapeHtml(volumeStatusLabel(selectedComparison.status))}: ${escapeHtml(selectedComparison.title)}. ${escapeHtml(volumeStatusDetail(selectedComparison.status))}.</p>
  `;
  els.volumeSummary.textContent = isMeasured
    ? `${selectedComparison.title} compares ${fromLabel} with ${toLabel}. Select a monitoring zone to understand where sediment accumulated or was removed.`
    : selectedComparison.summary;
  els.volumeMetricGrid.classList.remove("is-hidden");
  els.volumeMetricGrid.innerHTML = isMeasured && selectedZone ? [
    metric("Sediment accumulated", formatVolume(selectedZone.gainM3), "Material added in the later survey"),
    metric("Sediment removed", formatVolume(selectedZone.lossM3), "Material lowered in the later survey"),
    metric("Net change", formatVolume(selectedZone.netM3), selectedZone.netM3 >= 0 ? "Overall build-up" : "Overall lowering"),
    metric("Evidence status", selectedComparison.confidence || "Published", selectedComparison.coverage || "Approved comparison")
  ].join("") : [
    metric("Comparison", selectedComparison.title, `${fromLabel} to ${toLabel}`),
    metric("Status", volumeStatusLabel(selectedComparison.status), volumeStatusDetail(selectedComparison.status)),
    metric("Interval", interval ? `${interval} days` : "Not published", "Survey dates"),
    metric("Quantitative result", "Not published", "No figures are inferred")
  ].join("");

  const showViewer = isMeasured && Boolean(selectedComparison.viewerUrl);
  els.volumeViewerPanel.classList.toggle("is-hidden", !showViewer);
  if (showViewer) {
    els.volumeViewerTitle.textContent = "Existing 3D review viewer";
    els.volumeViewerSummary.textContent = `${selectedComparison.title} retains the existing demonstration viewer. Use the published maps and figures on this page as the authoritative quantitative evidence.`;
    els.volumeViewerGuide.innerHTML = detail("Viewing context", "Orbit and zoom to review terrain form. This viewer is available only for established published comparisons and is not used for Survey Round 6.");
    els.volumeViewerFrame.src = selectedComparison.viewerUrl;
    els.volumeViewerStats.classList.add("is-hidden");
    els.volumeViewerDetails.innerHTML = detail("Evidence boundary", "The figures and methodology shown below are the approved reporting record for this comparison.");
  } else {
    els.volumeViewerFrame.removeAttribute("src");
  }

  renderRegistryTrend(trendData, registry.trend);
  const mapCards = comparisonMapCards(selectedComparison);
  if (mapCards.length) {
    els.volumeImageSummary.textContent = "Compare the elevation-difference and sediment-classification maps side by side. Select either map to inspect it in detail.";
    renderVolumeReferenceGallery(mapCards);
  } else if (selectedComparison.status === "pending-verification") {
    const currentImage = await resolveExistingAsset(surveyAssetCandidates(project.id, selectedSurvey.id, volumeChangeSettings.sandboxAreaId, "ortho.jpg"));
    els.volumeImageSummary.textContent = "Survey Round 6 aerial evidence is available; no quantitative comparison map is published.";
    renderVolumeReferenceGallery(currentImage ? [{
      eyebrow: "Current aerial evidence", title: toLabel, badge: "Survey Round 6", label: "Visual review only", src: currentImage,
      alt: "Survey Round 6 aerial view", caption: "Use Compare and Sections for visual review while quantitative outputs remain pending verification."
    }] : []);
  } else {
    els.volumeImageSummary.textContent = "No client-facing comparison maps are published for this selection.";
    renderVolumeReferenceGallery([]);
  }

}

async function renderPendingVolumeVerification(project, survey, area, isCurrent = () => true) {
  const baselineSurvey = activeComparisonSurvey(project, survey);
  const currentImageSrc = await resolveExistingAsset(
    surveyAssetCandidates(project.id, survey.id, area.id, "ortho.jpg")
  );
  if (!isCurrent()) return;

  const hasHistoricalArea8Review = area.id === volumeChangeSettings.sandboxAreaId;
  if (hasHistoricalArea8Review) {
    els.volumeViewerPanel.classList.remove("is-hidden");
    els.volumeViewerTitle.textContent = "Historical Area 8 3D Sediment Change";
    els.volumeViewerSummary.textContent = "Use the established 3D review viewer for the approved historical Area 8 comparisons through Survey Round 5. Survey Round 6 is not included in this viewer.";
    els.volumeViewerGuide.innerHTML = detail(
      "Historical comparison only",
      "Orbit, zoom, and inspect the existing A→E terrain-change visualisation. It is retained for context and does not create a Scan F comparison or volume claim."
    );
    els.volumeViewerFrame.src = "./area8-change-viewer/index.html?embed=1";
    els.volumeViewerStats.classList.add("is-hidden");
    els.volumeViewerDetails.innerHTML = detail(
      "Evidence boundary",
      "This viewer is the established historical Area 8 sandbar review. Survey Round 6 quantitative and three-zone change outputs remain withheld pending verification."
    );

    // The self-mounting operational animation module observes this visible
    // panel and adds the experimental A→F visual review timeline above this
    // preserved historical context. It does not publish Scan F volumetrics.
    els.volumeTrendPanel.classList.remove("is-hidden");
    els.volumeTrendBody.innerHTML = `
      <div class="volume-trend-callout">
        <p class="eyebrow">Historical review context</p>
        <h3>Area 8 experimental sediment-change review through Survey Round 6</h3>
        <p>The timeline above contains experimental A→B through E→F display frames. The E→F visual is matched-cell evidence only; its registration, water, datum and candidate boundaries remain unverified. No Scan F volumetric figures are published.</p>
      </div>
    `;
  } else {
    els.volumeViewerPanel.classList.add("is-hidden");
    els.volumeViewerFrame.removeAttribute("src");
    els.volumeTrendPanel.classList.add("is-hidden");
    els.volumeTrendBody.innerHTML = "";
  }
  els.volumeMetricGrid.classList.remove("is-hidden");
  els.volumeSandboxBanner.innerHTML = `
    <strong>Demo Preview - ${escapeHtml(area.overviewCode)}</strong>
    <p>Survey Round 6 imagery and sections are available. Quantitative change outputs are not published in this demo while their provenance is being verified.</p>
  `;
  els.volumeSummary.textContent = `${survey.label} can be reviewed against ${baselineSurvey?.shortDate || "the previous survey"} using the imagery and section tools. Measured change figures and comparison maps are pending verification.`;
  const [historicReferenceMaps, scanSixReferenceMaps] = await Promise.all([
    loadSandboxReferenceMaps(project.id, area.id),
    loadScanSixReferenceMaps(survey.id, area.id)
  ]);
  if (!isCurrent()) return;
  const allReferenceMaps = [...historicReferenceMaps, ...scanSixReferenceMaps];
  els.volumeImageSummary.textContent = scanSixReferenceMaps.length
    ? "Historical reference maps and all available Scan 6 visual comparison exports are shown below. Scan 6 maps are provisional visual evidence only; quantitative figures, zones, and scientific approval remain withheld."
    : historicReferenceMaps.length
    ? "Published historic reference maps through Survey Round 5 are available below. Survey Round 6 imagery remains available in the Imagery, Compare and Sections tabs; its quantitative maps are withheld pending verification."
    : "The current aerial image is shown for visual context only; no quantitative change claim is being made for this round.";
  renderVolumeReferenceGallery(allReferenceMaps.length ? allReferenceMaps : (currentImageSrc ? [{
    eyebrow: "Current aerial view", title: survey.shortDate, badge: "Survey Round 6", label: area.label, src: currentImageSrc,
    alt: `${area.label} ${survey.label} aerial view`, caption: `${area.label} in ${survey.label}. Use the Compare and Sections tools for client-safe visual review while measured change outputs remain under verification.`
  }] : []), { grouped: allReferenceMaps.length > 0 });
  els.volumeMetricGrid.innerHTML = [
    metric("Selected survey", survey.shortDate, "Current round"),
    metric("Comparison status", "Pending verification", "Quantitative outputs withheld"),
    metric("Available evidence", "Imagery and sections", "Aerial, elevation, contours, and profiles"),
    metric("3D viewer", "Overall hosted viewer", "It may not represent the selected survey round or monitoring area")
  ].join("");
}

async function renderAdmin() {
  const project = currentProject();
  const survey = currentSurvey();
  const area = currentArea();
  if (!state.accessUsers.length) {
    try {
      await refreshAccessUsers();
    } catch (error) {
      els.accessUserStatus.innerHTML = detail("Report logins", error.message);
    }
  }
  if (!state.invitationsLoaded) {
    try {
      await refreshInvitations();
    } catch (error) {
      els.invitationStatus.innerHTML = detail("Client invitations", error.message);
    }
  }
  const areaHasOverride = Boolean(areaOverride(project, survey.id, area.id) && Object.keys(areaOverride(project, survey.id, area.id)).length);
  const volumeDataset = project.volumeChangeComparisons?.[survey.id]?.areas?.[area.id] || null;
  fillSelect(
    els.newSurveyBaseline,
    project.surveys.map((item) => [item.id, item.label]),
    project.surveys[project.surveys.length - 1]?.id || survey.id
  );
  if (!els.createSurveyStatus.innerHTML.trim()) {
    els.createSurveyStatus.innerHTML = detail("Create survey round", "Add the next survey here with its name and dates. The system will scaffold the folders and make it available in the dropdowns.");
  }
  const expectedFiles = assetSettings.expectedSurveyAssets.slice(0, 3).map((item) => ({
    id: item.inputId,
    label: item.label,
    description: item.description
  }));

  els.adminTargetSummary.textContent = `Uploads for ${survey.label} and ${area.label} will be written to survey-data/${project.id}/${survey.id}/${area.id}/.`;
  els.adminExpectedFiles.innerHTML = expectedFiles.map((item) => detail(item.label, item.description)).join("")
    + detail("Shared section assets", "Section-line imagery, section CSVs, line geometry, and sandbar polygons can now live once under shared-data and be reused across survey rounds.");
  els.adminMetadataSummary.textContent = `${area.overviewCode} in ${survey.label}. Edit the timing, monitoring context, weather notes, and interpretation here.`;
  populateAreaMetadataForm(area.id, survey.id);
  els.areaMetadataStatus.innerHTML = detail(
    "Survey area notes",
    areaHasOverride
      ? "This area is already using survey-specific notes for the selected round."
      : "This area is currently using the shared baseline notes. Save here to create a survey-specific version."
  );
  if (!els.adminUploadStatus.innerHTML.trim()) {
    els.adminUploadStatus.innerHTML = detail("Status", "Choose any subset of files and upload them. The readiness view will refresh afterwards.");
  }
  els.volumeAdminSummary.textContent = `${area.overviewCode} in ${survey.label}. Add one row per sandbar using label|gain|loss|net|confidence|summary.`;
  els.volumeMethodInput.value = volumeDataset?.method || project.volumeChangeComparisons?.[survey.id]?.method || volumeChangeSettings.defaultMethod;
  els.volumeCellSizeInput.value = volumeDataset?.cellSize || project.volumeChangeComparisons?.[survey.id]?.cellSize || "";
  els.volumeNotesInput.value = volumeDataset?.notes || "";
  els.volumeRowsInput.value = serialiseVolumeRows(volumeDataset?.polygons || []);
  els.volumeAdminStatus.innerHTML = detail(
    "Volume change",
    volumeDataset?.polygons?.length
      ? `${volumeDataset.polygons.length} sandbar row(s) currently saved for this survey and area.`
      : "No sandbar volume rows saved yet for this survey and area."
  );

  const coverage = await buildSurveyCoverage(project, survey);
  els.adminBoardSummary.innerHTML = [
    metric("Complete areas", String(coverage.completeAreas), "All files present"),
    metric("Partial areas", String(coverage.partialAreas), "Some files present"),
    metric("Missing areas", String(coverage.missingAreas), "No files present"),
    metric("Files present", `${coverage.presentFiles}/${coverage.totalFiles}`, "Expected files across this survey")
  ].join("");

  const manifestRows = await Promise.all(coverage.areas.map(async (item) => ({
    ...item,
    manifest: await loadManifest(project.id, survey.id, item.areaId)
  })));

  els.adminBoardGrid.innerHTML = manifestRows.map((item) => {
    const manifestStatus = item.manifest?.status || item.statusLabel.toLowerCase();
    const manifestUpdated = item.manifest?.lastUpdated
      ? new Date(item.manifest.lastUpdated).toLocaleString("en-GB")
      : "Not yet written";
    const presentText = item.presentFiles.length ? `Present: ${item.presentFiles.join(", ")}` : "No expected files uploaded yet.";
    const missingText = item.missingFiles.length ? `Missing: ${item.missingFiles.join(", ")}` : "All expected files are present.";
    return `
      <article class="card admin-board-card">
        <div class="admin-board-meta">
          <span class="chip">${escapeHtml(item.areaLabel)}</span>
          <span class="chip">${escapeHtml(capitalise(manifestStatus))}</span>
        </div>
        <h3>${item.presentCount}/${item.totalCount} files present</h3>
        <p>${escapeHtml(presentText)}</p>
        <p>${escapeHtml(missingText)}</p>
        <p>${escapeHtml(`Target: survey-data/${project.id}/${survey.id}/${item.areaId}/`)}</p>
        <p>${escapeHtml(`Manifest updated: ${manifestUpdated}`)}</p>
        <p><button class="area-action" type="button" data-admin-area="${escapeHtml(item.areaId)}">Manage This Area</button></p>
      </article>
    `;
  }).join("");

  els.adminBoardGrid.querySelectorAll("[data-admin-area]").forEach((button) => {
    button.addEventListener("click", () => {
      updateArea(button.dataset.adminArea);
      activateTab("admin");
    });
  });

  renderAccessUsersAdmin();
}

function updateArea(areaId) {
  const area = areas().find((item) => item.id === areaId) || areas()[0];
  state.areaId = area.id;
  state.sectionId = area.sections[0].id;
  state.sectionHoverDistance = null;
  state.layerKey = "ortho";
  resetView();
  fillSelect(els.areaSelect, areaSelectOptions(), state.areaId);
  renderShellStage();
  renderActiveTab();
  syncUrlState();
}

function renderSectionHero(area, section, survey, activeProfiles, rows) {
  const comparisonLabel = activeProfiles
    .map((profile) => profile.survey.shortDate || profile.survey.label)
    .filter(Boolean)
    .join(" vs ");

  els.sectionHeroTitle.textContent = `${area.label} ${section.label}`;
  els.sectionHeroSummary.textContent = `${section.label} is a fixed section through ${area.label}, making it easier to read change along one consistent line without losing the wider aerial context.`;
  els.sectionSurveyPill.innerHTML = `
    <span class="section-survey-pill__label">Survey Dates</span>
    <strong class="section-survey-pill__value">${escapeHtml(comparisonLabel || survey.shortDate || survey.label)}</strong>
  `;
  els.sectionHeroStats.innerHTML = "";
}

function sectionHeroStat(label, value, copy) {
  return `
    <article class="section-hero-stat">
      <span class="section-hero-stat__label">${escapeHtml(label)}</span>
      <strong class="section-hero-stat__value">${escapeHtml(value)}</strong>
      <span class="section-hero-stat__copy">${escapeHtml(copy)}</span>
    </article>
  `;
}

function renderAdminIfEnabled() {
  if (adminToolsEnabled()) {
    renderAdmin();
  }
}

function normaliseSectionId(value) {
  const text = String(value || "").trim();
  const match = text.match(/^A(\d+)-?(\d{2})$/i) || text.match(/^A(\d)(\d{2})$/i);
  if (!match) {
    return text;
  }
  return `A${Number(match[1])}-${match[2]}`;
}

function cleanCsvCell(value) {
  const text = String(value ?? "").trim();
  if (text.startsWith("\"") && text.endsWith("\"")) {
    return text.slice(1, -1).replace(/""/g, "\"");
  }
  return text;
}

async function loadSectionRows(path, sectionId) {
    const response = await fetch(path);
    if (!response.ok) return [];
    const text = await response.text();
    const targetSectionId = normaliseSectionId(sectionId);
    const lines = text.trim().split(/\r?\n/);
    const headers = (lines[0] || "").split(",").map((item) => cleanCsvCell(item).toLowerCase());
    const sectionIndex = headers.indexOf("section_id");
    const labelIndex = headers.indexOf("label");
    const sortOrderIndex = headers.indexOf("sort_order");
    const heightIndex = headers.indexOf("height_m");
    const distanceIndex = headers.indexOf("distance_m") >= 0 ? headers.indexOf("distance_m") : headers.indexOf("discance_m");
    return lines.slice(1).map((line) => {
      const columns = line.split(",").map(cleanCsvCell);
      const currentSectionId = columns[sectionIndex] ?? columns[0];
      const label = columns[labelIndex] ?? columns[1];
      const sortOrder = columns[sortOrderIndex] ?? columns[2];
      const height = columns[heightIndex] ?? columns[3];
      const distance = columns[distanceIndex] ?? columns[4];
      return {
        sectionId: normaliseSectionId(currentSectionId),
        label,
        sortOrder: Number(sortOrder),
        height: Number(height),
        distance: Number(distance)
      };
    }).filter((row) => row.sectionId === targetSectionId);
  }

async function loadSectionRowsFromCandidates(candidates, sectionId) {
  for (const candidate of Array.from(new Set(candidates)).filter(Boolean)) {
    const rows = await loadSectionRows(candidate, sectionId);
    if (rows.length) {
      return rows;
    }
  }
  return [];
}

async function loadSectionRowsForSurvey(projectId, survey, areaId, sectionId) {
  const csvCandidates = [
    ...surveyAssetCandidates(projectId, survey.id, areaId, "section_profiles.csv"),
    ...sharedAreaAssetCandidates(projectId, areaId, "section_profiles.csv")
  ];
  const rows = await loadSectionRowsFromCandidates(csvCandidates, sectionId);
  return normaliseSectionRows(rows);
}

function normaliseSectionRows(rows) {
  return rows
    .filter((row) => Number.isFinite(row.height) && Number.isFinite(row.distance))
    .sort((a, b) => a.distance - b.distance)
    .map((row) => ({
    ...row,
    height: row.height < -3 ? -3 : row.height
  }));
}

function nearestSectionRow(rows, targetDistance) {
  if (!rows.length || !Number.isFinite(targetDistance)) {
    return null;
  }
  return rows.reduce((best, row) => (
    Math.abs(row.distance - targetDistance) < Math.abs(best.distance - targetDistance) ? row : best
  ));
}

function buildSectionDifferenceSeries(anchorRows, compareRows) {
  const compareByDistance = new Map(compareRows.map((row) => [row.distance, row]));
  return anchorRows.flatMap((anchorRow) => {
    const compareRow = compareByDistance.get(anchorRow.distance);
    if (!compareRow) {
      return [];
    }
    if (anchorRow.height === 0 || compareRow.height === 0) {
      return [];
    }
    return [{
      distance: anchorRow.distance,
      delta: compareRow.height - anchorRow.height
      }];
    });
  }

function chartHoverDistanceFromPointer(event, svg, activeProfiles, metrics) {
  const { width, pad, minX, xSpan, plotWidth } = metrics;
  const rect = svg.getBoundingClientRect();
  const pointerX = ((event.clientX - rect.left) / rect.width) * width;
  const plotLeft = pad.left;
  const plotRight = pad.left + plotWidth;

  if (pointerX < plotLeft || pointerX > plotRight) {
    return null;
  }

  const hoverDistance = minX + (((pointerX - pad.left) / plotWidth) * xSpan);
  return clamp(hoverDistance, minX, minX + xSpan);
}

function focusedSectionComparison(anchorProfile, comparisonProfiles, hoverDistance = state.sectionHoverDistance) {
  if (!anchorProfile?.rows?.length || !comparisonProfiles.length) {
    return null;
  }

  const prepared = comparisonProfiles
    .map((profile) => ({
      ...profile,
      differences: buildSectionDifferenceSeries(anchorProfile.rows, profile.rows)
    }))
    .filter((profile) => profile.differences.length);

  if (!prepared.length) {
    return null;
  }

  const distance = Number.isFinite(hoverDistance)
    ? hoverDistance
    : null;

  const enriched = prepared.map((profile) => {
    const focusDifference = distance === null
      ? profile.differences.reduce((best, row) => (
        Math.abs(row.delta) > Math.abs(best.delta) ? row : best
      ), profile.differences[0])
      : nearestSectionRow(profile.differences, distance);
    return {
      ...profile,
      focusDifference
    };
  }).filter((profile) => profile.focusDifference);

  if (!enriched.length) {
    return null;
  }

  return enriched.reduce((best, profile) => {
    if (!best) {
      return profile;
    }
    return Math.abs(profile.focusDifference.delta) > Math.abs(best.focusDifference.delta)
      ? profile
      : best;
  }, null);
}

function sectionComparisonPairs(activeProfiles, hoverDistance = state.sectionHoverDistance) {
  if (activeProfiles.length < 2) {
    return [];
  }

  const orderedProfiles = [...activeProfiles].sort((left, right) => (
    String(left.survey.dateFrom || left.survey.id).localeCompare(String(right.survey.dateFrom || right.survey.id))
  ));

  return orderedProfiles.flatMap((profile, index) => {
    const nextProfile = orderedProfiles[index + 1];
    if (!nextProfile) {
      return [];
    }
    const differences = buildSectionDifferenceSeries(profile.rows, nextProfile.rows);
    if (!differences.length) {
      return [];
    }
    const focusDifference = Number.isFinite(hoverDistance)
      ? nearestSectionRow(differences, hoverDistance)
      : differences.reduce((best, row) => (
        Math.abs(row.delta) > Math.abs(best.delta) ? row : best
      ), differences[0]);
    if (!focusDifference) {
      return [];
    }
    return [{
      fromProfile: profile,
      toProfile: nextProfile,
      focusDifference
    }];
  });
}

function sectionInsetWindowRows(rows, centerDistance, radius = 6) {
  return rows.filter((row) => Math.abs(row.distance - centerDistance) <= radius);
}

function classifySectionTrend(steps) {
  const significantSteps = steps.map((step) => ({
    ...step,
    direction: step.delta > 0.03 ? "up" : step.delta < -0.03 ? "down" : "flat"
  }));
  const directions = significantSteps.map((step) => step.direction);
  const nonFlat = directions.filter((direction) => direction !== "flat");

  if (!nonFlat.length) {
    return {
      label: "Mostly stable",
      text: "The selected point changes very little across the active survey rounds, so this looks broadly stable rather than clearly building up or eroding."
    };
  }

  if (nonFlat.every((direction) => direction === "up")) {
    return {
      label: "Consistent build-up",
      text: "Each active survey sits a little higher than the one before it, suggesting repeated build-up at this point."
    };
  }

  if (nonFlat.every((direction) => direction === "down")) {
    return {
      label: "Consistent erosion",
      text: "Each active survey sits lower than the one before it, suggesting repeated lowering or erosion at this point."
    };
  }

  if (nonFlat[0] === "up" && nonFlat.includes("down")) {
    return {
      label: "Build then erosion",
      text: "The point rises in one step and then drops back in a later step, so the change is not consistently building in one direction."
    };
  }

  if (nonFlat[0] === "down" && nonFlat.includes("up")) {
    return {
      label: "Erosion then build",
      text: "The point drops first and then rises later, so the change appears to reverse rather than continue steadily."
    };
  }

  return {
    label: "Mixed change",
    text: "The active survey rounds do not show one simple direction of change here, so this point is best read as mixed or reversing."
  };
}

function renderSectionTrendMini(steps, orderedProfiles) {
  if (!els.sectionTrendMini) {
    return;
  }
  const maxHeight = Math.max(...orderedProfiles.map((profile) => profile.heightAtFocus));
  const minHeight = Math.min(...orderedProfiles.map((profile) => profile.heightAtFocus));
  const span = Math.max(0.12, maxHeight - minHeight);
  els.sectionTrendMini.innerHTML = orderedProfiles.map((profile) => {
    const barHeight = 14 + (((profile.heightAtFocus - minHeight) / span) * 38);
    return `
      <div class="section-trend-mini__step">
        <div class="section-trend-mini__bar" style="height:${fixed(barHeight, 1)}px;background:${profile.color}"></div>
        <span class="section-trend-mini__label">${escapeHtml(profile.survey.shortDate || profile.survey.label)}</span>
      </div>
    `;
  }).join("");
}

function openCurrentSectionComparisonSnapshot() {
  if (!state.sectionComparisonSnapshot) {
    return;
  }
  openSectionInsightOverlay(
    state.sectionComparisonSnapshot.eyebrow,
    state.sectionComparisonSnapshot.title,
    state.sectionComparisonSnapshot.summary,
    state.sectionComparisonSnapshot.body,
    true
  );
}

function sectionComparisonWarnings(orderedProfiles) {
  const warnings = [];
  const hasWaterSegment = orderedProfiles.some((profile) => profile.heightAtFocus <= -1.99);
  const hasBeyondSurveySegment = orderedProfiles.some((profile) => profile.heightAtFocus === 0);

  if (hasWaterSegment) {
    warnings.push("Flat lower-edge stretches usually mark water, so they are not reliable for comparison.");
  }

  if (hasBeyondSurveySegment) {
    warnings.push("Dotted or zero-height stretches usually mark where the survey area ended, so they are not reliable for comparison.");
  }

  return warnings;
}

function renderSectionComparisonSummary(profiles, anchorSurveyId = state.surveyId) {
  const activeProfiles = profiles.filter((profile) => profile.selected && profile.rows.length);
  const comparisonPairs = sectionComparisonPairs(activeProfiles);

  if (!comparisonPairs.length) {
    els.sectionComparisonSummary.classList.add("hidden");
    els.sectionAnalysisGrid.classList.remove("section-analysis-grid--with-comparison");
    state.sectionComparisonSnapshot = null;
    els.sectionDifferenceValue.innerHTML = `<p class="section-difference-card__value">--</p>`;
    els.sectionDifferenceSurveyLabel.textContent = "Live comparison along this section.";
    els.sectionDifferenceText.textContent = "Tick one or more survey rounds to compare the same fixed section.";
    els.sectionTrendLabel.textContent = "Awaiting comparison";
    els.sectionTrendText.textContent = "Tick one or more survey rounds to see whether this point is building up, eroding, or reversing.";
    els.sectionTrendMini.innerHTML = "";
    els.sectionDifferenceRange.textContent = "A short window around the current cursor position.";
    els.sectionDifferenceInset.innerHTML = "";
    return;
  }

  const focusDistance = comparisonPairs.reduce((best, pair) => {
    if (!best) {
      return pair.focusDifference;
    }
    return Math.abs(pair.focusDifference.delta) > Math.abs(best.delta)
      ? pair.focusDifference
      : best;
  }, null)?.distance;

  if (!Number.isFinite(focusDistance)) {
    els.sectionComparisonSummary.classList.add("hidden");
    els.sectionAnalysisGrid.classList.remove("section-analysis-grid--with-comparison");
    state.sectionComparisonSnapshot = null;
    els.sectionTrendMini.innerHTML = "";
    els.sectionDifferenceInset.innerHTML = "";
    return;
  }

  const focusedPairs = comparisonPairs.flatMap((pair) => {
    const fromRow = nearestSectionRow(pair.fromProfile.rows, focusDistance);
    const toRow = nearestSectionRow(pair.toProfile.rows, focusDistance);
    if (!fromRow || !toRow) {
      return [];
    }
    const delta = toRow.height - fromRow.height;
    const leadingColor = delta > 0.005
      ? pair.toProfile.color
      : delta < -0.005
        ? pair.fromProfile.color
        : "#eef4ff";
    const directionText = delta > 0.005
      ? `${pair.toProfile.survey.shortDate || pair.toProfile.survey.label} is above ${pair.fromProfile.survey.shortDate || pair.fromProfile.survey.label}`
      : delta < -0.005
        ? `${pair.fromProfile.survey.shortDate || pair.fromProfile.survey.label} is above ${pair.toProfile.survey.shortDate || pair.toProfile.survey.label}`
        : `${pair.toProfile.survey.shortDate || pair.toProfile.survey.label} matches ${pair.fromProfile.survey.shortDate || pair.fromProfile.survey.label}`;
    return [{
      ...pair,
      fromRow,
      toRow,
      delta,
      leadingColor,
      directionText
    }];
  });

  if (!focusedPairs.length) {
    els.sectionComparisonSummary.classList.add("hidden");
    els.sectionAnalysisGrid.classList.remove("section-analysis-grid--with-comparison");
    state.sectionComparisonSnapshot = null;
    els.sectionTrendMini.innerHTML = "";
    els.sectionDifferenceInset.innerHTML = "";
    return;
  }

  const orderedProfiles = [...new Map(focusedPairs.flatMap((pair) => [
    [pair.fromProfile.survey.id, pair.fromProfile],
    [pair.toProfile.survey.id, pair.toProfile]
  ])).values()]
    .map((profile) => {
      const focusRow = nearestSectionRow(profile.rows, focusDistance);
      return focusRow
        ? { ...profile, heightAtFocus: focusRow.height }
        : null;
    })
    .filter(Boolean)
    .sort((left, right) => String(left.survey.dateFrom || left.survey.id).localeCompare(String(right.survey.dateFrom || right.survey.id)));

  const trend = classifySectionTrend(focusedPairs);
  const warnings = sectionComparisonWarnings(orderedProfiles);

  els.sectionComparisonSummary.classList.remove("hidden");
  els.sectionAnalysisGrid.classList.add("section-analysis-grid--with-comparison");
  els.sectionDifferenceSurveyLabel.textContent = "";
  els.sectionDifferenceValue.innerHTML = focusedPairs.map((pair) => `
    <div class="section-difference-card__row">
      <span class="section-difference-card__row-label">${escapeHtml(`${pair.fromProfile.survey.shortDate || pair.fromProfile.survey.label} to ${pair.toProfile.survey.shortDate || pair.toProfile.survey.label}`)}</span>
      <p class="section-difference-card__value" style="color:${pair.leadingColor}">${pair.delta >= 0 ? "+" : ""}${fixed(pair.delta, 2)} m</p>
    </div>
  `).join("");
  els.sectionDifferenceText.textContent = "";
  els.sectionTrendLabel.textContent = trend.label;
  els.sectionTrendText.textContent = `${trend.text} At ${fixed(focusDistance, 1)} m along the section, the active profile point is being compared across ${orderedProfiles.length} survey rounds.`;
  renderSectionTrendMini(focusedPairs, orderedProfiles);
  els.sectionDifferenceRange.textContent = `Local zoom from ${fixed(Math.max(0, focusDistance - 6), 1)} m to ${fixed(focusDistance + 6, 1)} m.`;

  drawSectionDifferenceInset(
    orderedProfiles,
    focusDistance
  );

  const localZoomMarkup = els.sectionDifferenceInset.innerHTML
    ? `
      <div class="section-snapshot-localzoom">
        <strong>Local zoom</strong>
        <p>${escapeHtml(`Snapshot from ${fixed(Math.max(0, focusDistance - 6), 1)} m to ${fixed(focusDistance + 6, 1)} m around the selected point.`)}</p>
        <svg viewBox="0 0 380 150" role="img" aria-label="Local section comparison zoom snapshot">${els.sectionDifferenceInset.innerHTML}</svg>
      </div>
    `
    : "";

  const snapshotBody = `
    <div class="section-snapshot-body">
      <div class="detail-list">
        <div class="detail-item">
          <strong>Trend</strong>
          <p>${escapeHtml(trend.label)}</p>
        </div>
        <div class="detail-item">
          <strong>What it suggests</strong>
          <p>${escapeHtml(trend.text)}</p>
        </div>
        <div class="detail-item">
          <strong>Point along section</strong>
          <p>${escapeHtml(`${fixed(focusDistance, 1)} m along the fixed section line.`)}</p>
        </div>
        ${warnings.length ? `
          <div class="detail-item">
            <strong>Use with caution</strong>
            <p>${escapeHtml(warnings.join(" "))}</p>
          </div>
        ` : ""}
      </div>
      <div class="detail-list">
        ${focusedPairs.map((pair) => `
          <div class="detail-item">
            <strong>${escapeHtml(`${pair.fromProfile.survey.shortDate || pair.fromProfile.survey.label} to ${pair.toProfile.survey.shortDate || pair.toProfile.survey.label}`)}</strong>
            <p>${escapeHtml(`${pair.delta >= 0 ? "+" : ""}${fixed(pair.delta, 2)} m. ${pair.directionText}.`)}</p>
          </div>
        `).join("")}
      </div>
      <div class="detail-list">
        <div class="detail-item">
          <strong>Local window</strong>
          <p>${escapeHtml(`This snapshot focuses on ${fixed(Math.max(0, focusDistance - 6), 1)} m to ${fixed(focusDistance + 6, 1)} m around the selected point.`)}</p>
        </div>
      </div>
      ${localZoomMarkup}
    </div>
  `;
  state.sectionComparisonSnapshot = {
    eyebrow: "Section Snapshot",
    title: trend.label,
    summary: `${fixed(focusDistance, 1)} m along ${state.sectionId}. ${orderedProfiles.length} active survey rounds compared.`,
    body: snapshotBody
  };
}

function drawChart(profiles) {
  const area = state.sectionArea || currentArea();
  drawSectionChart(profiles, area.sections.find((item) => item.id === state.sectionId) || area.sections[0], state.surveyId);
}

  function renderSectionMap(area, section, basemapPath, overlayPath, basemapExists, overlayExists, rows) {
    els.sectionBaseImage.src = basemapExists ? basemapPath : "";
    els.sectionBaseImage.alt = `${area.label} ${state.sectionBasemap}`;
    els.sectionOverlayImage.src = overlayExists ? overlayPath : "";
    els.sectionOverlayImage.alt = `${area.label} section lines`;
    els.sectionHotspots.innerHTML = "";
    els.sectionQuickSelect.innerHTML = area.sections.map((item) => `
      <button class="chip ${item.id === section.id ? "active" : ""}" type="button" data-section-quick="${escapeHtml(item.id)}">
        ${escapeHtml(item.label)}
      </button>
    `).join("");

    els.sectionQuickSelect.querySelectorAll("[data-section-quick]").forEach((button) => {
      button.addEventListener("click", () => {
        state.sectionId = button.dataset.sectionQuick;
        state.sectionHoverDistance = null;
        renderSections();
        syncUrlState();
      });
    });

    els.sectionMapMarker.classList.add("hidden");
  }

  function activeSectionMapImage() {
    if (els.sectionOverlayImage?.naturalWidth && els.sectionOverlayImage?.naturalHeight) {
      return els.sectionOverlayImage;
    }
    if (els.sectionBaseImage?.naturalWidth && els.sectionBaseImage?.naturalHeight) {
      return els.sectionBaseImage;
    }
    return null;
  }

  function sectionImageFrame() {
    const image = activeSectionMapImage();
    const stage = els.sectionMapStage;
    if (!image || !stage) {
      return null;
    }
    const stageWidth = stage.clientWidth;
    const stageHeight = stage.clientHeight;
    const imageWidth = image.naturalWidth;
    const imageHeight = image.naturalHeight;
    if (!stageWidth || !stageHeight || !imageWidth || !imageHeight) {
      return null;
    }
    const imageAspect = imageWidth / imageHeight;
    const stageAspect = stageWidth / stageHeight;
    let renderWidth;
    let renderHeight;
    let offsetX = 0;
    let offsetY = 0;
    if (stageAspect > imageAspect) {
      renderHeight = stageHeight;
      renderWidth = renderHeight * imageAspect;
      offsetX = (stageWidth - renderWidth) / 2;
    } else {
      renderWidth = stageWidth;
      renderHeight = renderWidth / imageAspect;
      offsetY = (stageHeight - renderHeight) / 2;
    }
    return { offsetX, offsetY, renderWidth, renderHeight };
  }

  function sectionImagePointToStage(point) {
    const frame = sectionImageFrame();
    if (!frame) {
      return null;
    }
    return {
      left: `${frame.offsetX + ((point.x / 100) * frame.renderWidth)}px`,
      top: `${frame.offsetY + ((point.y / 100) * frame.renderHeight)}px`
    };
  }

function positionSectionHotspots() {
  els.sectionHotspots.querySelectorAll("[data-hotspot-x][data-hotspot-y]").forEach((button) => {
    const x = Number(button.dataset.hotspotX);
    const y = Number(button.dataset.hotspotY);
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      button.classList.remove("is-positioned");
      return;
    }
    const positioned = sectionImagePointToStage({ x, y });
    if (!positioned) {
      button.classList.remove("is-positioned");
      return;
    }
    button.style.left = positioned.left;
    button.style.top = positioned.top;
    button.classList.add("is-positioned");
  });
}

function renderSectionProfileControls(profiles) {
  els.sectionProfileControls.innerHTML = profiles.map((profile) => `
    <label class="section-profile-toggle ${profile.rows.length ? "" : "section-profile-toggle--disabled"}">
      <input type="checkbox" data-section-profile-survey="${escapeAttr(profile.survey.id)}" ${profile.selected ? "checked" : ""}>
      <span class="section-profile-toggle__swatch" style="background:${profile.color}"></span>
      <span class="section-profile-toggle__label">${escapeHtml(profile.survey.shortDate || profile.survey.label)}</span>
    </label>
  `).join("");

  els.sectionProfileControls.querySelectorAll("[data-section-profile-survey]").forEach((input) => {
    input.addEventListener("change", () => {
      const next = Array.from(els.sectionProfileControls.querySelectorAll("[data-section-profile-survey]:checked"))
        .map((element) => element.dataset.sectionProfileSurvey);
      state.sectionComparisonSurveyIds = next.length ? next : [state.surveyId];
      state.sectionHoverDistance = null;
      renderSections();
    });
  });

  const activeProfiles = profiles.filter((profile) => profile.selected && profile.rows.length);
  els.sectionProfileLegend.innerHTML = activeProfiles.map((profile) => `
    <span class="section-profile-legend__item">
      <span class="section-profile-legend__swatch" style="background:${profile.color}"></span>
      <span>${escapeHtml(profile.survey.shortDate || profile.survey.label)}</span>
    </span>
  `).join("");
}

function sectionChartDisplaySettings(section) {
  const projectId = currentProject()?.id;
  const areaId = currentArea()?.id;
  if (!projectId || !areaId || !section?.id) {
    return null;
  }
  return (
    SECTION_CHART_DISPLAY_OVERRIDES[`${projectId}:${areaId}:${section.id}`]
    || DEFAULT_SECTION_CHART_DISPLAY_BY_PROJECT[projectId]
    || null
  );
}

function drawSectionChart(profiles, section, anchorSurveyId = state.surveyId) {
  const width = 960;
  const height = 340;
  const pad = { top: 22, right: 22, bottom: 62, left: 62 };
  const activeProfiles = profiles.filter((profile) => profile.selected && profile.rows.length);
  const isComparisonMode = activeProfiles.length > 1;
  const allRows = activeProfiles.flatMap((profile) => profile.rows);

  if (!allRows.length) {
    els.profileChart.innerHTML = "";
    return;
  }

  const minX = Math.min(...allRows.map((row) => row.distance));
  const maxX = Math.max(...allRows.map((row) => row.distance));
  const displaySettings = sectionChartDisplaySettings(section);
  const rawMinY = Math.min(...allRows.map((row) => row.height));
  const rawMaxY = Math.max(...allRows.map((row) => row.height));
  const minY = Number.isFinite(displaySettings?.minDisplayHeight)
    ? Math.max(rawMinY, displaySettings.minDisplayHeight)
    : rawMinY;
  const maxY = Number.isFinite(displaySettings?.maxDisplayHeight)
    ? Math.min(rawMaxY, displaySettings.maxDisplayHeight)
    : rawMaxY;
  const xSpan = Math.max(1, maxX - minX);
  const ySpan = Math.max(1, maxY - minY);
  const xTicks = buildAxisTicks(minX, maxX, 4);
  const yTicks = buildAxisTicks(minY, maxY, 5);
  const plotWidth = width - pad.left - pad.right;
  const plotHeight = height - pad.top - pad.bottom;
  const hoverDistance = Number.isFinite(state.sectionHoverDistance)
    ? clamp(state.sectionHoverDistance, minX, maxX)
    : null;

  const buildPointString = (segment) => segment.map((point) => `${fixed(point.x, 2)},${fixed(point.y, 2)}`).join(" ");
  const profileSeries = activeProfiles.map((profile) => {
    const points = profile.rows.map((row, index) => {
      const x = pad.left + ((row.distance - minX) / xSpan) * plotWidth;
      const displayHeight = clamp(
        row.height,
        Number.isFinite(displaySettings?.minDisplayHeight) ? displaySettings.minDisplayHeight : row.height,
        Number.isFinite(displaySettings?.maxDisplayHeight) ? displaySettings.maxDisplayHeight : row.height
      );
      const y = height - pad.bottom - ((displayHeight - minY) / ySpan) * plotHeight;
      return {
        index,
        x,
        y,
        row,
        displayHeight,
        isClipped: (
          (Number.isFinite(displaySettings?.minDisplayHeight) && row.height < displaySettings.minDisplayHeight)
          || (Number.isFinite(displaySettings?.maxDisplayHeight) && row.height > displaySettings.maxDisplayHeight)
        )
      };
    });
    const buildSegments = (predicate) => {
      const segments = [];
      let current = [];
      points.forEach((point) => {
        if (predicate(point)) {
          current.push(point);
        } else if (current.length) {
          segments.push(current);
          current = [];
        }
      });
      if (current.length) {
        segments.push(current);
      }
      return segments;
    };
    return {
      ...profile,
      points,
      measuredSegments: buildSegments((point) => point.row.height !== 0),
      zeroSegments: buildSegments((point) => point.row.height === 0),
      clippedSegments: buildSegments((point) => point.isClipped),
      hoverRow: nearestSectionRow(profile.rows, hoverDistance)
    };
  });
  const anchorProfile = profileSeries.find((profile) => profile.survey.id === anchorSurveyId) || profileSeries[0];
  const activePoint = anchorProfile?.hoverRow
    ? (() => {
        const activeDisplayHeight = clamp(
          anchorProfile.hoverRow.height,
          Number.isFinite(displaySettings?.minDisplayHeight) ? displaySettings.minDisplayHeight : anchorProfile.hoverRow.height,
          Number.isFinite(displaySettings?.maxDisplayHeight) ? displaySettings.maxDisplayHeight : anchorProfile.hoverRow.height
        );
        return {
          x: pad.left + ((anchorProfile.hoverRow.distance - minX) / xSpan) * plotWidth,
          y: height - pad.bottom - ((activeDisplayHeight - minY) / ySpan) * plotHeight,
          row: anchorProfile.hoverRow
        };
      })()
    : null;
  const xTickMarkup = xTicks.map((tick) => {
    const x = pad.left + ((tick - minX) / xSpan) * plotWidth;
    return `
      <line x1="${fixed(x, 2)}" y1="${pad.top}" x2="${fixed(x, 2)}" y2="${height - pad.bottom}" stroke="rgba(255,255,255,0.08)"/>
      <line x1="${fixed(x, 2)}" y1="${height - pad.bottom}" x2="${fixed(x, 2)}" y2="${height - pad.bottom + 8}" stroke="rgba(255,255,255,0.28)"/>
      <text x="${fixed(x, 2)}" y="${height - 28}" text-anchor="middle" fill="#aab9d3" font-size="10">${formatAxisTick(tick)} m</text>
    `;
  }).join("");
  const yTickMarkup = yTicks.map((tick) => {
    const y = height - pad.bottom - ((tick - minY) / ySpan) * (height - pad.top - pad.bottom);
    return `
      <line x1="${pad.left}" y1="${fixed(y, 2)}" x2="${width - pad.right}" y2="${fixed(y, 2)}" stroke="rgba(255,255,255,0.08)"/>
      <line x1="${pad.left - 8}" y1="${fixed(y, 2)}" x2="${pad.left}" y2="${fixed(y, 2)}" stroke="rgba(255,255,255,0.28)"/>
      <text x="${pad.left - 12}" y="${fixed(y + 4, 2)}" text-anchor="end" fill="#aab9d3" font-size="10">${formatAxisTick(tick)} m</text>
    `;
  }).join("");
  const fillPolygons = profileSeries
    .filter((profile) => profile.survey.id === anchorSurveyId)
    .flatMap((profile) => profile.measuredSegments
      .filter((segment) => segment.length >= 2)
      .map((segment) => {
        const pointString = buildPointString(segment);
        const start = segment[0];
        const end = segment[segment.length - 1];
        return `<polyline fill="url(#sectionFill)" stroke="none" points="${fixed(start.x, 2)},${height - pad.bottom} ${pointString} ${fixed(end.x, 2)},${height - pad.bottom}"/>`;
      }))
    .join("");
  const profileLines = profileSeries.map((profile) => {
    const measuredLines = profile.measuredSegments
      .filter((segment) => segment.length >= 2)
      .map((segment) => {
        const strokeWidth = isComparisonMode
          ? (profile.survey.id === anchorSurveyId ? 1.6 : 1.35)
          : 2.2;
        return `<polyline fill="none" stroke="${profile.color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" points="${buildPointString(segment)}"/>`;
      })
      .join("");
    const zeroLines = profile.zeroSegments
      .map((segment) => {
        if (segment.length === 1) {
          const point = segment[0];
          return `<circle cx="${fixed(point.x, 2)}" cy="${fixed(point.y, 2)}" r="2.1" fill="${profile.color}" opacity="0.72"/>`;
        }
        const zeroStrokeWidth = isComparisonMode ? 1.15 : 1.6;
        return `<polyline fill="none" stroke="${profile.color}" opacity="0.6" stroke-width="${zeroStrokeWidth}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 5" points="${buildPointString(segment)}"/>`;
      })
      .join("");
    const clippedLines = displaySettings?.showClippedOverlay
      ? profile.clippedSegments
        .filter((segment) => segment.length >= 2)
        .map((segment) => {
          const overlayStrokeWidth = isComparisonMode
            ? (profile.survey.id === anchorSurveyId ? 1.75 : 1.55)
            : 2.35;
          return `<polyline fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="${overlayStrokeWidth}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 5" points="${buildPointString(segment)}"/>`;
        })
        .join("")
      : "";
    const hoverDot = profile.hoverRow && hoverDistance !== null
      ? (() => {
          const x = pad.left + ((profile.hoverRow.distance - minX) / xSpan) * plotWidth;
          const hoverDisplayHeight = clamp(
            profile.hoverRow.height,
            Number.isFinite(displaySettings?.minDisplayHeight) ? displaySettings.minDisplayHeight : profile.hoverRow.height,
            Number.isFinite(displaySettings?.maxDisplayHeight) ? displaySettings.maxDisplayHeight : profile.hoverRow.height
          );
          const y = height - pad.bottom - ((hoverDisplayHeight - minY) / ySpan) * plotHeight;
          return `<circle cx="${fixed(x, 2)}" cy="${fixed(y, 2)}" r="4.2" fill="${profile.color}" stroke="rgba(255,255,255,0.85)" stroke-width="1.5"/>`;
        })()
      : "";
    return `${zeroLines}${measuredLines}${clippedLines}${hoverDot}`;
  }).join("");
  const activeLabel = activePoint ? `
    <g>
      <circle cx="${fixed(activePoint.x, 2)}" cy="${fixed(activePoint.y, 2)}" r="5.5" fill="#f7688b"/>
      <rect x="${fixed(activePoint.x + 10, 2)}" y="${fixed(activePoint.y - 28, 2)}" width="74" height="22" rx="11" fill="rgba(8,14,26,0.88)" stroke="rgba(255,255,255,0.16)"/>
      <text x="${fixed(activePoint.x + 47, 2)}" y="${fixed(activePoint.y - 13, 2)}" text-anchor="middle" fill="#eef4ff" font-size="11">${fixed(activePoint.row.height, 2)} m</text>
    </g>
  ` : "";

  els.profileChart.innerHTML = `
    <defs>
      <linearGradient id="sectionFill" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stop-color="rgba(121, 167, 255, 0.36)"/>
        <stop offset="100%" stop-color="rgba(121, 167, 255, 0.02)"/>
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="${width}" height="${height}" rx="18" fill="transparent"/>
    ${xTickMarkup}
    ${yTickMarkup}
    <line x1="${pad.left}" y1="${height - pad.bottom}" x2="${width - pad.right}" y2="${height - pad.bottom}" stroke="rgba(255,255,255,0.3)"/>
    <line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${height - pad.bottom}" stroke="rgba(255,255,255,0.3)"/>
    ${fillPolygons}
    ${profileLines}
    ${hoverDistance !== null ? `<line x1="${fixed(pad.left + ((hoverDistance - minX) / xSpan) * plotWidth, 2)}" y1="${pad.top}" x2="${fixed(pad.left + ((hoverDistance - minX) / xSpan) * plotWidth, 2)}" y2="${height - pad.bottom}" stroke="rgba(247,104,139,0.38)" stroke-width="2" stroke-dasharray="6 6"/>` : ""}
    ${activeLabel}
    <text x="${width / 2}" y="${height - 10}" text-anchor="middle" fill="#aab9d3" font-size="13">Distance along section (m)</text>
    <text x="20" y="${height / 2}" text-anchor="middle" fill="#aab9d3" font-size="13" transform="rotate(-90 20 ${height / 2})">Height (m)</text>
  `;

  const chartMetrics = {
    width,
    height,
    pad,
    minX,
    xSpan,
    plotWidth,
    minY,
    ySpan,
    plotHeight
  };
  const updateSectionHoverFromPointer = (event) => {
    const nextHoverDistance = chartHoverDistanceFromPointer(event, els.profileChart, activeProfiles, {
      ...chartMetrics
    });
    if (nextHoverDistance === null) {
      if (state.sectionHoverDistance !== null) {
        state.sectionHoverDistance = null;
        drawSectionChart(profiles, section, anchorSurveyId);
        renderSectionComparisonSummary(profiles, anchorSurveyId);
        updateSectionHoverFeedback(profiles, section, currentSurvey());
      }
      return;
    }
    if (state.sectionHoverDistance === null || Math.abs(state.sectionHoverDistance - nextHoverDistance) > 0.12) {
      state.pendingSectionHoverDistance = nextHoverDistance;
      if (state.pendingSectionHoverFrame) {
        return;
      }
      state.pendingSectionHoverFrame = window.requestAnimationFrame(() => {
        state.pendingSectionHoverFrame = null;
        state.sectionHoverDistance = state.pendingSectionHoverDistance;
        state.pendingSectionHoverDistance = null;
        drawSectionChart(profiles, section, anchorSurveyId);
        renderSectionComparisonSummary(profiles, anchorSurveyId);
        updateSectionHoverFeedback(profiles, section, currentSurvey());
      });
    }
  };
  const updateSectionHoverImmediately = (event) => {
    const nextHoverDistance = chartHoverDistanceFromPointer(event, els.profileChart, activeProfiles, {
      ...chartMetrics
    });
    if (nextHoverDistance !== null) {
      state.sectionHoverDistance = nextHoverDistance;
      drawSectionChart(profiles, section, anchorSurveyId);
      renderSectionComparisonSummary(profiles, anchorSurveyId);
      updateSectionHoverFeedback(profiles, section, currentSurvey());
    }
  };
  const openSnapshotFromPointer = (event) => {
    const nextHoverDistance = chartHoverDistanceFromPointer(event, els.profileChart, activeProfiles, {
      ...chartMetrics
    });
    if (nextHoverDistance === null) {
      return;
    }
    state.sectionHoverDistance = nextHoverDistance;
    drawSectionChart(profiles, section, anchorSurveyId);
    renderSectionComparisonSummary(profiles, anchorSurveyId);
    updateSectionHoverFeedback(profiles, section, currentSurvey());
    openCurrentSectionComparisonSnapshot();
  };
  const clearSectionHover = () => {
    if (state.sectionHoverDistance !== null) {
      state.sectionHoverDistance = null;
      drawSectionChart(profiles, section, anchorSurveyId);
      renderSectionComparisonSummary(profiles, anchorSurveyId);
      updateSectionHoverFeedback(profiles, section, currentSurvey());
    }
  };

  els.profileChart.onmousemove = updateSectionHoverFromPointer;
  els.profileChart.onpointerdown = (event) => {
    if (event.pointerType === "mouse") {
      return;
    }
    state.sectionPointerId = event.pointerId;
    event.preventDefault();
    els.profileChart.setPointerCapture?.(event.pointerId);
    updateSectionHoverImmediately(event);
  };
  els.profileChart.onpointermove = (event) => {
    if (event.pointerType === "mouse") {
      return;
    }
    if (state.sectionPointerId !== null && event.pointerId !== state.sectionPointerId) {
      return;
    }
    event.preventDefault();
    updateSectionHoverFromPointer(event);
  };
  els.profileChart.onpointerrawupdate = els.profileChart.onpointermove;
  els.profileChart.onpointerup = (event) => {
    els.profileChart.releasePointerCapture?.(event.pointerId);
    if (state.sectionPointerId === event.pointerId) {
      state.sectionPointerId = null;
    }
    if (event.pointerType !== "mouse") {
      openSnapshotFromPointer(event);
    }
  };
  els.profileChart.onpointercancel = (event) => {
    els.profileChart.releasePointerCapture?.(event.pointerId);
    if (state.sectionPointerId === event.pointerId) {
      state.sectionPointerId = null;
    }
  };
  els.profileChart.onmouseleave = () => {
    clearSectionHover();
  };
  els.profileChart.onclick = (event) => {
    openSnapshotFromPointer(event);
  };
}

function drawSectionDifferenceInset(profiles, centerDistance) {
  const width = 380;
  const height = 150;
  const pad = { top: 16, right: 18, bottom: 30, left: 42 };
  const radius = 6;
  const validProfiles = profiles.filter((profile) => profile?.rows?.length);
  if (!validProfiles.length) {
    els.sectionDifferenceInset.innerHTML = "";
    return;
  }
  const allRows = validProfiles.flatMap((profile) => profile.rows);
  const minWindowX = Math.max(
    Math.min(...allRows.map((row) => row.distance)),
    centerDistance - radius
  );
  const maxWindowX = Math.min(
    Math.max(...allRows.map((row) => row.distance)),
    centerDistance + radius
  );
  const profileWindows = validProfiles.map((profile) => ({
    ...profile,
    windowRows: sectionInsetWindowRows(profile.rows, centerDistance, radius)
  }));
  const combinedRows = profileWindows.flatMap((profile) => profile.windowRows).filter((row) => Number.isFinite(row.height));

  if (!combinedRows.length) {
    els.sectionDifferenceInset.innerHTML = "";
    return;
  }

  const minX = Math.min(...combinedRows.map((row) => row.distance), minWindowX);
  const maxX = Math.max(...combinedRows.map((row) => row.distance), maxWindowX);
  const minY = Math.min(...combinedRows.map((row) => row.height));
  const maxY = Math.max(...combinedRows.map((row) => row.height));
  const xSpan = Math.max(1, maxX - minX);
  const ySpan = Math.max(0.4, maxY - minY);
  const plotWidth = width - pad.left - pad.right;
  const plotHeight = height - pad.top - pad.bottom;

  const pointString = (rows) => rows.map((row) => {
    const x = pad.left + ((row.distance - minX) / xSpan) * plotWidth;
    const y = height - pad.bottom - ((row.height - minY) / ySpan) * plotHeight;
    return `${fixed(x, 2)},${fixed(y, 2)}`;
  }).join(" ");

  const cursorX = pad.left + ((centerDistance - minX) / xSpan) * plotWidth;
  const baselineY = height - pad.bottom - ((0 - minY) / ySpan) * plotHeight;
  const insetTicks = [minX, centerDistance, maxX];

  const xTickMarkup = insetTicks.map((tick) => {
    const x = pad.left + ((tick - minX) / xSpan) * plotWidth;
    return `
      <line x1="${fixed(x, 2)}" y1="${pad.top}" x2="${fixed(x, 2)}" y2="${height - pad.bottom}" stroke="rgba(255,255,255,0.06)"/>
      <text x="${fixed(x, 2)}" y="${height - 10}" text-anchor="middle" fill="#9fb0cd" font-size="10">${fixed(tick, 1)} m</text>
    `;
  }).join("");

  const axisMarkup = `
    <line x1="${pad.left}" y1="${height - pad.bottom}" x2="${width - pad.right}" y2="${height - pad.bottom}" stroke="rgba(255,255,255,0.24)"/>
    <line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${height - pad.bottom}" stroke="rgba(255,255,255,0.18)"/>
    ${minY <= 0 && maxY >= 0 ? `<line x1="${pad.left}" y1="${fixed(baselineY, 2)}" x2="${width - pad.right}" y2="${fixed(baselineY, 2)}" stroke="rgba(255,255,255,0.16)" stroke-dasharray="4 4"/>` : ""}
  `;

  const profileMarkup = profileWindows.map((profile) => (
    `<polyline fill="none" stroke="${profile.color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${pointString(profile.windowRows)}"/>`
  )).join("");

  els.sectionDifferenceInset.innerHTML = `
    <rect x="0" y="0" width="${width}" height="${height}" rx="16" fill="transparent"/>
    ${xTickMarkup}
    ${axisMarkup}
    ${profileMarkup}
    <line x1="${fixed(cursorX, 2)}" y1="${pad.top}" x2="${fixed(cursorX, 2)}" y2="${height - pad.bottom}" stroke="rgba(247,104,139,0.32)" stroke-width="1.5" stroke-dasharray="5 5"/>
  `;
}

function updateSectionHoverFeedback(profiles, section, survey) {
  const currentProfile = profiles.find((profile) => profile.survey.id === survey.id) || profiles[0];
  const currentRows = currentProfile?.rows || [];
  if (!currentRows.length) {
    els.sectionStatusText.textContent = `No profile rows are available yet for ${section.label} in ${survey.shortDate}.`;
    updateSectionMapMarker(currentRows, section, state.sectionHoverDistance);
    return;
  }
  const hoverRow = nearestSectionRow(currentRows, state.sectionHoverDistance);
  const comparedProfiles = profiles.filter((profile) => profile.selected && profile.rows.length);
  if (hoverRow) {
    const comparisonText = comparedProfiles.length > 1
      ? ` ${comparedProfiles.map((profile) => {
        const comparisonRow = nearestSectionRow(profile.rows, state.sectionHoverDistance);
        return comparisonRow
          ? `${profile.survey.shortDate}: ${fixed(comparisonRow.height, 2)} m`
          : `${profile.survey.shortDate}: no data`;
      }).join(" | ")}`
      : "";
    els.sectionStatusText.textContent = `${section.label} at ${fixed(hoverRow.distance, 1)} m along the section line, height ${fixed(hoverRow.height, 2)} m in ${survey.shortDate}.${comparisonText}`;
  } else {
    els.sectionStatusText.textContent = comparedProfiles.length > 1
      ? `${section.label} loaded for ${survey.shortDate}. ${comparedProfiles.length} survey profiles are overlaid. Move across the profile to inspect the section location.`
      : `${section.label} loaded for ${survey.shortDate}. Move across the profile to inspect the section location.`;
  }
  updateSectionMapMarker(currentRows, section, state.sectionHoverDistance);
}

function updateSectionMapMarker(rows, section, hoverDistance = state.sectionHoverDistance) {
  if (!Number.isFinite(hoverDistance)) {
    els.sectionMapMarker.classList.add("hidden");
    return;
  }
  const hoverRow = nearestSectionRow(rows, hoverDistance);
  if (!hoverRow) {
    els.sectionMapMarker.classList.add("hidden");
    return;
  }
  const markerPoint = sectionPointForRow(section, hoverRow, rows);
  const positioned = sectionImagePointToStage(markerPoint);
  if (!positioned) {
    els.sectionMapMarker.classList.add("hidden");
    return;
  }
  els.sectionMapMarker.classList.remove("hidden");
  els.sectionMapMarker.style.left = positioned.left;
  els.sectionMapMarker.style.top = positioned.top;
}

function sectionPointForRow(section, row, rows) {
  const sourceRows = Array.isArray(rows) && rows.length ? rows : [row];
  const minDistance = Math.min(...sourceRows.map((item) => item.distance));
  const maxDistance = Math.max(...sourceRows.map((item) => item.distance));
  const span = Math.max(1, maxDistance - minDistance);
  const progress = clamp((row.distance - minDistance) / span, 0, 1);
  return pointAlongTrack(section.track, progress);
}

function pointAlongTrack(track, progress) {
  if (Array.isArray(track?.points) && track.points.length > 1) {
    const segments = [];
    let totalLength = 0;

    for (let index = 1; index < track.points.length; index += 1) {
      const start = track.points[index - 1];
      const end = track.points[index];
      const length = Math.hypot(end.x - start.x, end.y - start.y);
      segments.push({ start, end, length });
      totalLength += length;
    }

    const target = totalLength * progress;
    let traversed = 0;
    for (const segment of segments) {
      if (traversed + segment.length >= target) {
        const segmentProgress = segment.length ? (target - traversed) / segment.length : 0;
        return {
          x: segment.start.x + ((segment.end.x - segment.start.x) * segmentProgress),
          y: segment.start.y + ((segment.end.y - segment.start.y) * segmentProgress)
        };
      }
      traversed += segment.length;
    }
  }

  return {
    x: track.start.x + ((track.end.x - track.start.x) * progress),
    y: track.start.y + ((track.end.y - track.start.y) * progress)
  };
}

function buildAxisTicks(min, max, targetCount) {
  if (!Number.isFinite(min) || !Number.isFinite(max)) {
    return [];
  }
  if (min === max) {
    return [min];
  }
  const roughStep = Math.abs(max - min) / Math.max(1, targetCount - 1);
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(roughStep, 0.0001)));
  const residual = roughStep / magnitude;
  const niceResidual = residual >= 5 ? 5 : residual >= 2 ? 2 : 1;
  const step = niceResidual * magnitude;
  const start = Math.floor(min / step) * step;
  const end = Math.ceil(max / step) * step;
  const ticks = [];
  for (let value = start; value <= end + (step / 2); value += step) {
    ticks.push(Number(value.toFixed(6)));
  }
  return ticks;
}

function formatAxisTick(value) {
  return Number.isInteger(value) ? String(value) : fixed(value, 1);
}

function sectionMetrics(rows, area, survey, section) {
  if (!rows.length) {
    return [
      { label: "Section", value: section.label, subtext: "No sampled heights found yet" },
      { label: "Ground range", value: "n/a", subtext: "Waiting for CSV data" },
      { label: "Distance covered", value: "n/a", subtext: "Waiting for CSV data" },
      { label: "Survey timing", value: survey.shortDate, subtext: area.launchOffset }
    ];
  }
  const displaySettings = sectionChartDisplaySettings(section);
  const rawMinY = Math.min(...rows.map((row) => row.height));
  const rawMaxY = Math.max(...rows.map((row) => row.height));
  const minY = Number.isFinite(displaySettings?.minDisplayHeight)
    ? Math.max(rawMinY, displaySettings.minDisplayHeight)
    : rawMinY;
  const maxY = Number.isFinite(displaySettings?.maxDisplayHeight)
    ? Math.min(rawMaxY, displaySettings.maxDisplayHeight)
    : rawMaxY;
  const minX = Math.min(...rows.map((row) => row.distance));
  const maxX = Math.max(...rows.map((row) => row.distance));
  return [
    { label: "Section", value: section.label, subtext: `${rows.length} sampled profile points` },
    {
      label: "Ground range",
      value: `${fixed(minY, 2)} m to ${fixed(maxY, 2)} m`,
      subtext: (Number.isFinite(displaySettings?.minDisplayHeight) || Number.isFinite(displaySettings?.maxDisplayHeight))
        ? "Display range used for this section view"
        : "Lowest to highest sampled ground"
    },
    { label: "Distance covered", value: `${fixed(maxX - minX, 1)} m`, subtext: "Length of this fixed section line" },
    { label: "Survey timing", value: survey.shortDate, subtext: area.launchOffset }
  ];
}

function areas() {
  return Array.from({ length: areaSettings.count }, (_, index) => buildArea(index + 1));
}

function surveyOverrideKeys(project, surveyId) {
  const survey = project?.surveys?.find((item) => item.id === surveyId);
  return [surveyId, survey?.dateFrom, survey?.dateTo]
    .filter(Boolean)
    .filter((value, index, array) => array.indexOf(value) === index);
}

function areaOverrideStore(project, surveyId) {
  const stores = surveyOverrideKeys(project, surveyId)
    .map((key) => project?.surveyAreaOverrides?.[key] || {})
    .filter((store) => store && Object.keys(store).length);
  return Object.assign({}, ...stores);
}

function areaOverride(project, surveyId, areaId) {
  return areaOverrideStore(project, surveyId)?.[areaId] || {};
}

function effectiveAreaOverview(areaId, surveyId = state.surveyId) {
  const baseline = BASELINE_AREA_OVERVIEW[areaId] || {};
  const override = areaOverride(currentProject(), surveyId, areaId);
  return {
    ...baseline,
    ...override,
    tags: Array.isArray(override.tags)
      ? override.tags
      : Array.isArray(baseline.tags)
        ? baseline.tags
        : []
  };
}

function serialiseAreaMetadataForm() {
  const tags = els.metaTags.value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  return {
    statusLabel: els.metaStatusLabel.value.trim(),
    statusTone: els.metaStatusTone.value,
    purpose: els.metaPurpose.value.trim(),
    start: els.metaStart.value.trim(),
    finish: els.metaFinish.value.trim(),
    size: els.metaSize.value.trim(),
    lowTide: els.metaLowTide.value.trim(),
    lowTideHeight: els.metaLowTideHeight.value.trim(),
    launchOffset: els.metaLaunchOffset.value.trim(),
    estimatedDuration: els.metaEstimatedDuration.value.trim(),
    actualDuration: els.metaActualDuration.value.trim(),
    tideWindow: els.metaTideWindow.value.trim(),
    tideScore: Number.parseInt(els.metaTideScore.value.trim(), 10) || 0,
    tags,
    missionRole: els.metaMissionRole.value.trim(),
    operationalNote: els.metaOperationalNote.value.trim(),
    weatherNotes: els.metaWeatherNotes.value.trim(),
    surveyNotes: els.metaSurveyNotes.value.trim()
  };
}

function populateAreaMetadataForm(areaId, surveyId = state.surveyId) {
  const overview = effectiveAreaOverview(areaId, surveyId);
  els.metaStatusLabel.value = overview.statusLabel || "";
  els.metaStatusTone.value = overview.statusTone || "blue";
  els.metaPurpose.value = overview.purpose || "";
  els.metaStart.value = overview.start || "";
  els.metaFinish.value = overview.finish || "";
  els.metaSize.value = overview.size || "";
  els.metaLowTide.value = overview.lowTide || "";
  els.metaLowTideHeight.value = overview.lowTideHeight || "";
  els.metaLaunchOffset.value = overview.launchOffset || "";
  els.metaEstimatedDuration.value = overview.estimatedDuration || "";
  els.metaActualDuration.value = overview.actualDuration || "";
  els.metaTideWindow.value = overview.tideWindow || "";
  els.metaTideScore.value = String(overview.tideScore ?? "");
  els.metaTags.value = Array.isArray(overview.tags) ? overview.tags.join(", ") : "";
  els.metaMissionRole.value = overview.missionRole || "";
  els.metaOperationalNote.value = overview.operationalNote || "";
  els.metaWeatherNotes.value = overview.weatherNotes || "";
  els.metaSurveyNotes.value = overview.surveyNotes || "";
}

function areaSelectOptions() {
  return areas().map((area) => [area.id, `${area.overviewCode} - ${area.label}`, !isAreaSelectable(area.id)]);
}

function selectableAreaIds() {
  const visibleAreaIds = projectConfig.demo?.visibleAreaIds;
  return Array.isArray(visibleAreaIds) && visibleAreaIds.length
    ? visibleAreaIds
    : areas().map((area) => area.id);
}

function isAreaSelectable(areaId) {
  return selectableAreaIds().includes(areaId);
}

function firstSelectableAreaId() {
  return selectableAreaIds()[0] || areas()[0]?.id || "";
}

function imageryLayers(area) {
  return Object.fromEntries(
    Object.entries(area.layers).filter(([key]) => key !== "sections")
  );
}

function buildAreaLayers(areaLabel) {
  return Object.fromEntries(Object.entries(layerSettings).map(([key, layer]) => [
    key,
    {
      ...layer,
      description: `${layer.description} for ${areaLabel}.`
    }
  ]));
}

  function buildArea(number) {
    const key = `${areaSettings.idPrefix}${number}`;
    const areaLabel = `Area ${number}`;
    const overview = effectiveAreaOverview(key);
    const explicitTracks = EXPLICIT_SECTION_IMAGE_TRACKS[key];
    const sectionTracks = explicitTracks?.length
      ? explicitTracks.map((track) => explicitTrackToSectionTrack(track))
      : sectionSettings.defaultTracks;
  return {
    id: key,
    overviewCode: `${areaSettings.codePrefix}${number}`,
    day: overview?.day || areaSettings.defaultDay,
    label: overview?.title || areaLabel,
    summary: overview?.purpose || `${areaLabel} follows the same shared schema: ortho, DSM, contours, section overlay, and CSV-backed profile data.`,
    zone: overview?.zone || areaSettings.defaultZone,
    filterKey: overview?.filterKey || "all",
    statusLabel: overview?.statusLabel || areaSettings.defaultStatusLabel,
    statusTone: overview?.statusTone || overviewAreaTone(key, number - 1),
    size: overview?.size || "n/a",
    start: overview?.start || "n/a",
    finish: overview?.finish || "n/a",
    lowTide: overview?.lowTide || "n/a",
    lowTideHeight: overview?.lowTideHeight || "n/a",
    estimatedDuration: overview?.estimatedDuration || "n/a",
    actualDuration: overview?.actualDuration || "n/a",
    tideScore: overview?.tideScore ?? 0,
    launchOffset: overview?.launchOffset || "n/a",
    midOffsetMinutes: overview?.midOffset ?? 0,
    tideWindow: overview?.tideWindow || "n/a",
    missionRole: overview?.missionRole || "Monitoring area within the shared programme.",
    operationalNote: overview?.operationalNote || "Operational notes will be added as survey rounds are documented.",
    deliverables: overview?.deliverables || areaSettings.defaultDeliverables,
    weatherNotes: overview?.weatherNotes || "Weather notes will be added as survey rounds are documented.",
    surveyNotes: overview?.surveyNotes || "Interpretation notes will be added as survey rounds are documented.",
    cardNote: overview?.cardNote || areaSettings.defaultStatusLabel,
    tags: overview?.tags || areaSettings.defaultTags,
    statusNote: areaSettings.defaultStatusNote,
    layers: buildAreaLayers(areaLabel),
    sections: Array.from({ length: sectionSettings.countPerArea }, (_, index) => index + 1).map((section, index) => {
      const track = sectionTracks[index];
      return {
        id: `A${number}-${String(section).padStart(2, "0")}`,
        label: `Section ${section}`,
        note: `${areaLabel} profile extracted from the existing CSV output.`,
        hotspot: {
          x: (track.start.x + track.end.x) / 2,
          y: (track.start.y + track.end.y) / 2
        },
        track
      };
    })
  };
}

function currentProject() {
  return state.dataset.projects.find((project) => project.id === state.projectId);
}

function currentSurvey() {
  return currentProject().surveys.find((survey) => survey.id === state.surveyId) || currentProject().surveys[0];
}

function weatherWindowForSurvey(surveys, surveyId) {
  const current = surveys.find((item) => item.id === surveyId) || surveys[0];
  const explicitWindow = current?.weatherWindow || {};
  const anchor = current?.dateFrom || current?.dateTo || environmentalContext.fallbackSurveyEndDate;
  const end = explicitWindow.end || current?.dateTo || current?.dateFrom || environmentalContext.fallbackSurveyEndDate;
  return {
    start: explicitWindow.start || subtractMonths(anchor, environmentalContext.weatherWindowMonths),
    end
  };
}

function activeComparisonSurvey(project, survey) {
  if (survey.comparisonBaseline) {
    return project.surveys.find((item) => item.id === survey.comparisonBaseline) || null;
  }
  return project.surveys.find((item) => item.comparisonBaseline === survey.id) || null;
}

function currentVolumeDataset() {
  const project = currentProject();
  const survey = currentSurvey();
  return project.volumeChangeComparisons?.[survey.id] || null;
}

function currentAreaVolumeDataset() {
  return currentVolumeDataset()?.areas?.[currentArea().id] || null;
}

function formatVolume(value) {
  const number = Number(value || 0);
  const rounded = Math.abs(number) >= 100 ? number.toFixed(0) : number.toFixed(1);
  return `${rounded} m3`;
}

function formatSquareMetres(value) {
  const number = Number(value || 0);
  return `${number.toLocaleString("en-GB", { maximumFractionDigits: 0 })} m2`;
}

async function loadSandboxTrendData() {
  if (!sandboxTrendCachePromise) {
    sandboxTrendCachePromise = (async () => {
      const [manifestResponse, statsResponse, imageSrc] = await Promise.all([
        fetch(sandboxTrendPaths.manifest).catch(() => null),
        fetch(sandboxTrendPaths.stats).catch(() => null),
        resolveExistingAsset([sandboxTrendPaths.image])
      ]);
      if (!manifestResponse?.ok || !statsResponse?.ok || !imageSrc) {
        return null;
      }
      const [manifest, stats] = await Promise.all([
        manifestResponse.json(),
        statsResponse.json()
      ]);
      return { manifest, stats, imageSrc };
    })();
  }
  return sandboxTrendCachePromise;
}

function trendPairSummaries(stats) {
  const pairs = Array.isArray(stats?.classification_inputs?.cumulative_pairs)
    ? stats.classification_inputs.cumulative_pairs
    : [];
  return pairs.map((item) => {
    const label = String(item.pair || "")
      .replaceAll("->", " vs ")
      .trim() || "Survey pair";
    const net = Number(item.volume_stats?.net_volume_m3 || 0);
    return {
      label,
      added: Number(item.volume_stats?.added_volume_m3 || 0),
      removed: Number(item.volume_stats?.removed_volume_m3 || 0),
      net,
      readoutTitle: net >= 0 ? "Net build-up" : "Net lowering",
      readoutCopy: net >= 0
        ? `${label} ends with more material in the later survey overall.`
        : `${label} ends with less material in the later survey overall.`,
      supportingCopy: `${item.date_range || "Date range unavailable"} • ${item.interval_days || 0} day gap • ${fixed(item.volume_stats?.matching_cells_percent || 0, 1)}% of cells matched cleanly.`
    };
  });
}

async function loadSandboxReferenceMaps(projectId, areaId) {
  const groupedCards = await Promise.all(SANDBOX_REFERENCE_PAIRS.map(async (item) => {
    const heightPath = surveyAssetPath(projectId, item.surveyId, areaId, `${areaId}_${item.pair}_height_change_analysis.png`);
    const classPath = surveyAssetPath(projectId, item.surveyId, areaId, `${areaId}_${item.pair}_gain_loss_classification.png`);
    const packageLabel = item.surveyId === "2026-09-10" ? "September Scan 5" : "July";
    const [heightCard, classCard] = await Promise.all([
      resolveExistingAsset([heightPath]).then((src) => src ? {
        group: "height",
        eyebrow: "Height change analysis",
        title: item.title,
        badge: item.badge,
        label: item.window,
        src,
        thumbnailSrc: referenceMapThumbnailPath(src),
        alt: `${areaId} ${item.title} height change analysis`,
        caption: `${item.title} height change map for the Area 8 ${packageLabel} package. Use this to see where the later survey sits higher or lower across the measured footprint.`
      } : null),
      resolveExistingAsset([classPath]).then((src) => src ? {
        group: "classification",
        eyebrow: "Gain and loss classes",
        title: item.title,
        badge: item.badge,
        label: item.window,
        src,
        thumbnailSrc: referenceMapThumbnailPath(src),
        alt: `${areaId} ${item.title} gain and loss classification`,
        caption: `${item.title} simplified class map for the Area 8 ${packageLabel} package. This is the flatter client-facing read of the same comparison.`
      } : null)
    ]);
    return { heightCard, classCard };
  }));
  return [
    ...groupedCards.map((item) => item.heightCard).filter(Boolean),
    ...groupedCards.map((item) => item.classCard).filter(Boolean)
  ];
}

async function loadScanSixReferenceMaps(surveyId, areaId) {
  const registry = await loadDemoVolumeRegistry();
  if (!registry || areaId !== volumeChangeSettings.sandboxAreaId) return [];
  const scanSixComparisons = registry.comparisons.filter((comparison) => comparison.toSurveyId === surveyId);
  const cards = await Promise.all(scanSixComparisons.flatMap((comparison) => (comparison.maps || []).map(async (map) => {
    const src = await resolveExistingAsset([map.src]);
    if (!src) return null;
    const isHeight = map.kind === "height";
    return {
      group: isHeight ? "height" : "classification",
      eyebrow: isHeight ? "Scan 6 height-change review" : "Scan 6 gain and loss review",
      title: comparison.title,
      badge: "Provisional visual export",
      label: "Quantitative results withheld",
      src,
      thumbnailSrc: referenceMapThumbnailPath(src),
      alt: `${areaId} ${comparison.title} ${map.title}`,
      caption: `${comparison.title} ${isHeight ? "height-change" : "gain/loss"} map. This is a visual Scan 6 export only; volume figures, zones, and scientific approval remain withheld.`
    };
  })));
  return cards.filter(Boolean);
}

function renderVolumeReferenceGallery(cards, options = {}) {
  const validCards = cards.filter((item) => item?.src);
  const single = options.single ?? validCards.length === 1;
  const grouped = options.grouped ?? validCards.some((item) => item?.group);
  els.volumeImageryGrid.classList.toggle("volume-imagery-grid--single", single);
  els.volumeImageryGrid.classList.toggle("volume-imagery-grid--gallery", validCards.length > 2);
  els.volumeImageryGrid.classList.toggle("volume-imagery-grid--grouped", grouped && !single);

  const signature = JSON.stringify({
    single,
    grouped,
    cards: validCards.map((item) => [item.src, item.thumbnailSrc || item.src, item.title, item.label, item.group, item.badge, item.caption])
  });
  if (signature === state.volumeReferenceGallerySignature) return;
  state.volumeReferenceGallerySignature = signature;

  if (!validCards.length) {
    els.volumeImageryGrid.innerHTML = `
      <article class="card">
        <h3>Reference maps coming soon</h3>
        <p class="muted">Once the exported imagery is in place, this section will show the comparison maps here.</p>
      </article>
    `;
    return;
  }

  const renderCard = (item) => `
    <figure class="volume-reference-card">
      <button
        class="volume-reference-card__button"
        type="button"
        data-volume-lightbox-src="${escapeAttr(item.src)}"
        data-volume-lightbox-eyebrow="${escapeAttr(item.eyebrow || "Reference map")}"
        data-volume-lightbox-title="${escapeAttr(item.title || "Reference image")}"
        data-volume-lightbox-caption="${escapeAttr(item.caption || "")}"
        data-volume-lightbox-alt="${escapeAttr(item.alt || item.title || "Reference image")}"
      >
        <div class="volume-reference-stage">
          <img loading="lazy" decoding="async" fetchpriority="low" width="500" height="397" src="${escapeAttr(item.thumbnailSrc || item.src)}" alt="${escapeAttr(item.alt || item.title || "Reference image")}">
        </div>
      </button>
      <figcaption class="volume-reference-card__meta">
        <div class="volume-reference-card__copy">
          <p class="eyebrow">${escapeHtml(item.eyebrow || "Reference map")}</p>
          <strong>${escapeHtml(item.title || "Reference image")}</strong>
          <p class="muted">${escapeHtml(item.caption || "")}</p>
        </div>
        <div class="volume-reference-card__badges">
          ${item.badge ? `<span class="chip">${escapeHtml(item.badge)}</span>` : ""}
          ${item.label ? `<span class="chip">${escapeHtml(item.label)}</span>` : ""}
        </div>
      </figcaption>
    </figure>
  `;

  if (grouped && !single) {
    const groups = [
      { key: "height", title: "Height change analysis", copy: "Plan-view height-difference exports for each available survey comparison." },
      { key: "classification", title: "Gain and loss classes", copy: "Simplified gain/loss class views for the same comparison set." }
    ].map((group) => ({ ...group, items: validCards.filter((item) => item.group === group.key) })).filter((group) => group.items.length);
    els.volumeImageryGrid.innerHTML = groups.map((group) => `
      <section class="volume-reference-group"><div class="volume-reference-group__head"><div><p class="eyebrow">${escapeHtml(group.title)}</p><h3>${escapeHtml(group.title)}</h3><p class="muted">${escapeHtml(group.copy)}</p></div>
      <button class="chip volume-reference-group__compare" type="button" data-volume-compare-eyebrow="${escapeAttr(group.title)}" data-volume-compare-title="${escapeAttr(`${group.title} - ${currentArea()?.label || "Area"}`)}" data-volume-compare-caption="${escapeAttr(`Choose any two to four of the ${group.items.length} ${group.title.toLowerCase()} thumbnail maps for side-by-side review.`)}" data-volume-compare-items="${escapeAttr(JSON.stringify(group.items.map((item) => ({ src: item.src, thumbnailSrc: item.thumbnailSrc || item.src, title: item.title || "Reference image", alt: item.alt || item.title || "Reference image", label: item.label || item.badge || item.title || "Reference image" }))))}">Select 2–4 Maps to Compare</button></div>
      <div class="volume-reference-group__grid">${group.items.map(renderCard).join("")}</div></section>
    `).join("");
    return;
  }
  els.volumeImageryGrid.innerHTML = validCards.map(renderCard).join("");
}

function parseVolumeCompareItems(rawValue) {
  if (!rawValue) return [];
  try {
    const parsed = JSON.parse(rawValue);
    return Array.isArray(parsed) ? parsed.filter((item) => item && typeof item === "object" && item.src).map((item) => ({
      src: String(item.src), thumbnailSrc: String(item.thumbnailSrc || item.src), title: String(item.title || "Reference image"), alt: String(item.alt || item.title || "Reference image"), label: String(item.label || item.title || "Reference image")
    })) : [];
  } catch { return []; }
}

function renderVolumeComparePicker() {
  if (!els.volumeComparePickerGrid || !els.volumeComparePickerStatus || !els.volumeComparePickerOpen) return;
  const selected = new Set(state.volumeComparePickerSelected);
  const signature = JSON.stringify(state.volumeComparePickerItems.map((item) => [item.src, item.thumbnailSrc, item.title, item.alt, item.label]));
  if (signature !== state.volumeComparePickerSignature) {
    els.volumeComparePickerGrid.innerHTML = state.volumeComparePickerItems.map((item, index) => {
      const isSelected = selected.has(index);
      const selectionOrder = state.volumeComparePickerSelected.indexOf(index) + 1;
      return `<button class="volume-compare-picker__card ${isSelected ? "is-selected" : ""}" type="button" data-volume-compare-index="${index}" aria-pressed="${isSelected ? "true" : "false"}"><div class="volume-compare-picker__thumb"><img loading="lazy" decoding="async" fetchpriority="low" width="500" height="397" src="${escapeAttr(item.thumbnailSrc || item.src)}" alt="${escapeAttr(item.alt)}"></div><div class="volume-compare-picker__meta"><div class="volume-compare-picker__meta-head"><strong>${escapeHtml(item.label)}</strong><span class="volume-compare-picker__selection">${isSelected ? `Selected ${selectionOrder}` : "Select"}</span></div><span>${escapeHtml(item.title)}</span></div></button>`;
    }).join("");
    state.volumeComparePickerSignature = signature;
  }
  els.volumeComparePickerGrid.querySelectorAll("[data-volume-compare-index]").forEach((card) => {
    const index = Number(card.dataset.volumeCompareIndex);
    const isSelected = selected.has(index);
    card.classList.toggle("is-selected", isSelected);
    card.setAttribute("aria-pressed", isSelected ? "true" : "false");
    const selection = card.querySelector(".volume-compare-picker__selection");
    if (selection) selection.textContent = isSelected ? `Selected ${state.volumeComparePickerSelected.indexOf(index) + 1}` : "Select";
  });
  const count = state.volumeComparePickerSelected.length;
  els.volumeComparePickerStatus.textContent = count < 2 ? "Choose two to four thumbnail maps to compare." : count === 4 ? "Four maps selected. Compare is ready." : `${count} maps selected. You can add up to ${4 - count} more.`;
  els.volumeComparePickerOpen.disabled = count < 2;
}

function openVolumeComparePicker(eyebrow, title, caption, items = []) {
  if (!items.length || !els.volumeComparePicker) return;
  state.volumeComparePickerItems = items;
  state.volumeComparePickerSelected = [];
  els.volumeComparePickerEyebrow.textContent = eyebrow;
  els.volumeComparePickerTitle.textContent = title;
  els.volumeComparePickerCaption.textContent = caption || "Choose two to four thumbnail maps from the full set, then open them together.";
  renderVolumeComparePicker();
  els.volumeComparePicker.classList.remove("hidden");
  els.volumeComparePicker.setAttribute("aria-hidden", "false");
  document.body.classList.add("volume-lightbox-open");
}

function closeVolumeComparePicker() {
  if (!els.volumeComparePicker) return;
  els.volumeComparePicker.classList.add("hidden");
  els.volumeComparePicker.setAttribute("aria-hidden", "true");
  state.volumeComparePickerItems = [];
  state.volumeComparePickerSelected = [];
  state.volumeComparePickerSignature = "";
  els.volumeComparePickerGrid.innerHTML = "";
  if (els.volumeImageLightbox?.classList.contains("hidden")) document.body.classList.remove("volume-lightbox-open");
}

function resetVolumeComparePickerSelection() { state.volumeComparePickerSelected = []; renderVolumeComparePicker(); }

function toggleVolumeComparePickerItem(index) {
  if (!Number.isInteger(index) || index < 0 || index >= state.volumeComparePickerItems.length) return;
  const selected = new Set(state.volumeComparePickerSelected);
  if (selected.has(index)) selected.delete(index); else { if (selected.size >= 4) return; selected.add(index); }
  state.volumeComparePickerSelected = Array.from(selected).sort((a, b) => a - b);
  renderVolumeComparePicker();
}

function openSelectedVolumeCompareItems() {
  const items = state.volumeComparePickerSelected.map((index) => state.volumeComparePickerItems[index]).filter(Boolean);
  if (items.length < 2) return renderVolumeComparePicker();
  const eyebrow = els.volumeComparePickerEyebrow?.textContent || "Reference maps";
  const title = els.volumeComparePickerTitle?.textContent || "Comparison set";
  const caption = els.volumeComparePickerCaption?.textContent || "";
  closeVolumeComparePicker();
  openVolumeImageLightboxCompare(eyebrow, title, caption, items);
}

function renderVolumeImageLightboxCompareGrid(items = []) {
  if (!els.volumeImageLightboxCompareGrid || !els.volumeImageLightboxViewport) return;
  if (!items.length) {
    els.volumeImageLightboxCompareGrid.classList.add("hidden");
    els.volumeImageLightboxCompareGrid.innerHTML = "";
    els.volumeImageLightboxViewport.classList.remove("hidden");
    return;
  }
  els.volumeImageLightboxViewport.classList.add("hidden");
  els.volumeImageLightboxCompareGrid.classList.remove("hidden");
  els.volumeImageLightboxCompareGrid.innerHTML = items.map((item) => `<figure class="volume-image-lightbox__compare-item"><figcaption class="volume-image-lightbox__compare-label">${escapeHtml(item.label)}</figcaption><div class="volume-image-lightbox__compare-frame"><img src="${escapeAttr(item.src)}" alt="${escapeAttr(item.alt)}"></div></figure>`).join("");
}

function renderVolumeReferenceSelector(activeKey = "ab", availableKeys = []) {
  if (!els.volumeReferenceSelector) {
    return;
  }
  const options = [
    { key: "ab", label: "Survey 1 vs Survey 2" },
    { key: "ac", label: "Survey 1 vs Survey 3" },
    { key: "bc", label: "Survey 2 vs Survey 3" }
  ];
  els.volumeReferenceSelector.innerHTML = options.map((item) => {
    const isActive = item.key === activeKey;
    const isAvailable = availableKeys.includes(item.key);
    return `
      <span class="volume-reference-pill ${isActive ? "active" : ""} ${isAvailable ? "" : "is-disabled"}">
        <strong>${escapeHtml(item.label)}</strong>
        <span>${escapeHtml(isAvailable ? (isActive ? "Reference maps shown below" : "Available") : "Coming soon")}</span>
      </span>
    `;
  }).join("");
}

function sortedTrendClasses(items) {
  return [...items].sort((a, b) => Number(b.area_m2 || 0) - Number(a.area_m2 || 0));
}

function trendHeadline(topClass) {
  switch (topClass?.key) {
    case "consistent_accretion":
      return "The main pattern here is steady build-up, so this part of the footprint has mostly kept getting higher from one survey to the next.";
    case "consistent_erosion":
      return "The main pattern here is steady lowering, so this part of the footprint has mostly kept losing material from one survey to the next.";
    case "accretion_then_erosion":
      return "The main pattern here is build-up first, then lowering later. In plain English, material gathered during the earlier interval, then some of that gain was lost again by the latest survey.";
    case "erosion_then_accretion":
      return "The main pattern here is lowering first, then recovery later. In plain English, this area dipped during the earlier interval, then built back up by the latest survey.";
    case "stable":
      return "A large part of this footprint stayed broadly similar across all three rounds, so it did not move enough to count as a meaningful rise or fall.";
    default:
      return "This panel shows the longer-term story across all three survey rounds, not just one before-and-after pair.";
  }
}

function trendClassExplanation(key) {
  switch (key) {
    case "consistent_accretion":
      return "This part kept building up from round to round.";
    case "consistent_erosion":
      return "This part kept lowering from round to round.";
    case "accretion_then_erosion":
      return "This part built up first, then dropped back later.";
    case "erosion_then_accretion":
      return "This part lowered first, then built back up later.";
    case "stable":
      return "This part stayed broadly the same across the survey set.";
    case "new_latest_accretion":
      return "This part mainly changed in the latest interval, ending up higher by Survey Round 5.";
    case "new_latest_erosion":
      return "This part mainly changed in the latest interval, ending up lower by Survey Round 5.";
    case "earlier_accretion_now_stable":
      return "This part built up earlier, then mostly held that newer shape.";
    case "earlier_erosion_now_stable":
      return "This part lowered earlier, then mostly settled into that newer level.";
    default:
      return "This colour marks one of the repeated change patterns picked up across all three rounds.";
  }
}

function parseVolumeRows(text) {
  return String(text || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, index) => {
      const [label, gain, loss, net, confidence, summary] = line.split("|").map((item) => item.trim());
      return {
        id: `bar_${String(index + 1).padStart(2, "0")}`,
        label: label || `${volumeChangeSettings.rowLabelFallback} ${index + 1}`,
        gainM3: Number.parseFloat(gain || "0") || 0,
        lossM3: Number.parseFloat(loss || "0") || 0,
        netM3: Number.parseFloat(net || "0") || 0,
        confidence: confidence || volumeChangeSettings.defaultConfidence,
        summary: summary || volumeChangeSettings.defaultSummary
      };
    });
}

function serialiseVolumeRows(rows = []) {
  return rows.map((row) => [
    row.label,
    row.gainM3 ?? 0,
    row.lossM3 ?? 0,
    row.netM3 ?? 0,
    row.confidence || "",
    row.summary || ""
  ].join("|")).join("\n");
}

function formatDashboardDate(dateString) {
  if (!dateString) return "n/a";
  const date = new Date(`${dateString}T12:00:00`);
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function subtractMonths(dateString, months = 1) {
  const date = new Date(`${dateString}T12:00:00`);
  date.setMonth(date.getMonth() - months);
  return date.toISOString().slice(0, 10);
}

function currentArea() {
  return areas().find((area) => area.id === state.areaId) || areas()[0];
}

function surveyAssetPath(projectId, surveyId, areaId, fileName) {
  const survey = currentProject().surveys.find((item) => item.id === surveyId);
  const folder = survey?.dataFolder || surveyId;
  return `./${assetSettings.surveyRoot}/${projectId}/${folder}/${areaId}/${fileName}`;
}

function sharedAreaAssetPath(projectId, areaId, fileName) {
  return `./${assetSettings.sharedRoot}/${projectId}/${areaId}/${fileName}`;
}

// Reference-map thumbnails are deterministic public-safe derivatives of the
// authenticated source maps. Gallery and picker views use these lightweight
// WebP files; the original PNG remains the only source loaded in the lightbox.
function referenceMapThumbnailPath(src) {
  const source = String(src || "");
  if (!source.startsWith("./survey-data/") || !/\.png$/i.test(source)) return source;
  return source
    .replace("./survey-data/", "./assets/reference-map-thumbnails/survey-data/")
    .replace(/\.png$/i, ".webp");
}

  function assetFileNameVariants(areaId, fileName) {
    const configuredVariants = assetSettings.variants[fileName] || [];
    const areaSpecificVariants = assetSettings.areaSpecificVariants[areaId]?.[fileName] || [];
    const variants = [
      fileName,
      ...configuredVariants.map((variant) => variant.replace("{areaId}", areaId)),
      ...areaSpecificVariants
    ];
    return Array.from(new Set(variants));
  }

function surveyAssetCandidates(projectId, surveyId, areaId, fileName) {
  return assetFileNameVariants(areaId, fileName).map((variant) => surveyAssetPath(projectId, surveyId, areaId, variant));
}

function sharedAreaAssetCandidates(projectId, areaId, fileName) {
  return assetFileNameVariants(areaId, fileName).map((variant) => sharedAreaAssetPath(projectId, areaId, variant));
}

async function resolveExistingAsset(candidates) {
  for (const candidate of Array.from(new Set(candidates)).filter(Boolean)) {
    if (await assetExists(candidate)) {
      return candidate;
    }
  }
  return "";
}

async function fetchJsonAsset(candidates) {
  const assetPath = await resolveExistingAsset(candidates);
  if (!assetPath) {
    return null;
  }
  if (state.jsonAssetCache.has(assetPath)) {
    return { path: assetPath, json: state.jsonAssetCache.get(assetPath) };
  }
  const response = await fetch(assetPath).catch(() => null);
  if (!response || !response.ok) {
    return null;
  }
  const json = await response.json().catch(() => null);
  if (!json) {
    return null;
  }
  state.jsonAssetCache.set(assetPath, json);
  return { path: assetPath, json };
}

async function prepareSectionDisplayAsset(assetPath) {
  if (!assetPath) {
    return "";
  }
  if (state.processedSectionAssetCache.has(assetPath)) {
    return state.processedSectionAssetCache.get(assetPath);
  }

  try {
    const response = await fetch(assetPath);
    if (!response.ok) {
      return assetPath;
    }
    const blob = await response.blob();
    const bitmap = await createImageBitmap(blob);
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) {
      return assetPath;
    }
    context.drawImage(bitmap, 0, 0);
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    const { data } = imageData;
    const width = canvas.width;
    const height = canvas.height;
    const visited = new Uint8Array(width * height);
    const stack = [];

    const isNearBlack = (offset) => {
      const alpha = data[offset + 3];
      if (alpha === 0) {
        return false;
      }
      return data[offset] <= 40 && data[offset + 1] <= 40 && data[offset + 2] <= 40;
    };

    const pushPixel = (x, y) => {
      if (x < 0 || y < 0 || x >= width || y >= height) {
        return;
      }
      const index = y * width + x;
      if (visited[index]) {
        return;
      }
      const offset = index * 4;
      if (!isNearBlack(offset)) {
        return;
      }
      visited[index] = 1;
      stack.push(index);
    };

    for (let x = 0; x < width; x += 1) {
      pushPixel(x, 0);
      pushPixel(x, height - 1);
    }
    for (let y = 0; y < height; y += 1) {
      pushPixel(0, y);
      pushPixel(width - 1, y);
    }

    while (stack.length) {
      const index = stack.pop();
      const offset = index * 4;
      data[offset + 3] = 0;
      const x = index % width;
      const y = Math.floor(index / width);
      pushPixel(x - 1, y);
      pushPixel(x + 1, y);
      pushPixel(x, y - 1);
      pushPixel(x, y + 1);
    }

    context.putImageData(imageData, 0, 0);
    const processedBlob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!processedBlob) {
      return assetPath;
    }
    const objectUrl = URL.createObjectURL(processedBlob);
    state.processedSectionAssetCache.set(assetPath, objectUrl);
    return objectUrl;
  } catch {
    return assetPath;
  }
}

async function bitmapFromAssetPath(assetPath) {
  const response = await fetch(assetPath);
  if (!response.ok) {
    throw new Error(`Could not load asset: ${assetPath}`);
  }
  const blob = await response.blob();
  return createImageBitmap(blob);
}

async function prepareCompareHighlightAsset(primaryAssetPath, secondaryAssetPath, options = {}) {
  if (!primaryAssetPath || !secondaryAssetPath) {
    return "";
  }
  const primaryContourPath = options.primaryContourPath || "";
  const secondaryContourPath = options.secondaryContourPath || "";
  const cacheKey = `${primaryAssetPath}::${secondaryAssetPath}::${primaryContourPath}::${secondaryContourPath}`;
  if (state.processedHighlightAssetCache.has(cacheKey)) {
    return state.processedHighlightAssetCache.get(cacheKey);
  }

  try {
    const [primaryBitmap, secondaryBitmap, primaryContourBitmap, secondaryContourBitmap] = await Promise.all([
      bitmapFromAssetPath(primaryAssetPath),
      bitmapFromAssetPath(secondaryAssetPath),
      primaryContourPath ? bitmapFromAssetPath(primaryContourPath).catch(() => null) : Promise.resolve(null),
      secondaryContourPath ? bitmapFromAssetPath(secondaryContourPath).catch(() => null) : Promise.resolve(null)
    ]);

    const targetWidth = Math.max(primaryBitmap.width, secondaryBitmap.width);
    const targetHeight = Math.max(primaryBitmap.height, secondaryBitmap.height);
    const makeCanvas = () => {
      const canvas = document.createElement("canvas");
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      return canvas;
    };

    const primaryCanvas = makeCanvas();
    const secondaryCanvas = makeCanvas();
    const primaryContourCanvas = primaryContourBitmap ? makeCanvas() : null;
    const secondaryContourCanvas = secondaryContourBitmap ? makeCanvas() : null;
    const outputCanvas = makeCanvas();
    const primaryContext = primaryCanvas.getContext("2d", { willReadFrequently: true });
    const secondaryContext = secondaryCanvas.getContext("2d", { willReadFrequently: true });
    const primaryContourContext = primaryContourCanvas?.getContext("2d", { willReadFrequently: true }) || null;
    const secondaryContourContext = secondaryContourCanvas?.getContext("2d", { willReadFrequently: true }) || null;
    const outputContext = outputCanvas.getContext("2d", { willReadFrequently: true });
    if (!primaryContext || !secondaryContext || !outputContext) {
      return secondaryAssetPath;
    }

    primaryContext.drawImage(primaryBitmap, 0, 0, targetWidth, targetHeight);
    secondaryContext.drawImage(secondaryBitmap, 0, 0, targetWidth, targetHeight);
    if (primaryContourContext && primaryContourBitmap) {
      primaryContourContext.drawImage(primaryContourBitmap, 0, 0, targetWidth, targetHeight);
    }
    if (secondaryContourContext && secondaryContourBitmap) {
      secondaryContourContext.drawImage(secondaryContourBitmap, 0, 0, targetWidth, targetHeight);
    }
    const primaryData = primaryContext.getImageData(0, 0, targetWidth, targetHeight);
    const secondaryData = secondaryContext.getImageData(0, 0, targetWidth, targetHeight);
    const primaryContourData = primaryContourContext?.getImageData(0, 0, targetWidth, targetHeight)?.data || null;
    const secondaryContourData = secondaryContourContext?.getImageData(0, 0, targetWidth, targetHeight)?.data || null;
    const outputImage = outputContext.createImageData(targetWidth, targetHeight);
    const sourceA = primaryData.data;
    const sourceB = secondaryData.data;
    const output = outputImage.data;

    for (let index = 0; index < output.length; index += 4) {
      const alphaA = sourceA[index + 3] / 255;
      const alphaB = sourceB[index + 3] / 255;
      if (alphaA < 0.01 && alphaB < 0.01) {
        continue;
      }

      const redA = sourceA[index];
      const greenA = sourceA[index + 1];
      const blueA = sourceA[index + 2];
      const redB = sourceB[index];
      const greenB = sourceB[index + 1];
      const blueB = sourceB[index + 2];
      const luminanceA = (0.2126 * redA) + (0.7152 * greenA) + (0.0722 * blueA);
      const luminanceB = (0.2126 * redB) + (0.7152 * greenB) + (0.0722 * blueB);
      const colorDelta = (
        Math.abs(redA - redB)
        + Math.abs(greenA - greenB)
        + Math.abs(blueA - blueB)
      ) / 3;
      const alphaDelta = Math.abs(alphaA - alphaB) * 255;
      const contourA = primaryContourData
        ? (
          primaryContourData[index + 3] > 0
          && primaryContourData[index] > 120
          && primaryContourData[index] > primaryContourData[index + 1] + 24
          && primaryContourData[index] > primaryContourData[index + 2] + 24
        )
        : false;
      const contourB = secondaryContourData
        ? (
          secondaryContourData[index + 3] > 0
          && secondaryContourData[index] > 120
          && secondaryContourData[index] > secondaryContourData[index + 1] + 24
          && secondaryContourData[index] > secondaryContourData[index + 2] + 24
        )
        : false;
      const contourDelta = contourA !== contourB ? 56 : 0;
      const totalDelta = Math.max(colorDelta, alphaDelta * 1.35, contourDelta);

      if (totalDelta < 24) {
        continue;
      }

      const secondaryDominant = contourA !== contourB
        ? contourB
        : (alphaB > alphaA + 0.08 || luminanceB >= luminanceA);
      if (secondaryDominant) {
        output[index] = 64;
        output[index + 1] = 214;
        output[index + 2] = 255;
      } else {
        output[index] = 255;
        output[index + 1] = 111;
        output[index + 2] = 84;
      }

      output[index + 3] = clamp(Math.round((totalDelta - 18) * 4.1), 0, 210);
    }

    outputContext.putImageData(outputImage, 0, 0);
    const processedBlob = await new Promise((resolve) => outputCanvas.toBlob(resolve, "image/png"));
    if (!processedBlob) {
      return secondaryAssetPath;
    }
    const objectUrl = URL.createObjectURL(processedBlob);
    state.processedHighlightAssetCache.set(cacheKey, objectUrl);
    return objectUrl;
  } catch {
    return secondaryAssetPath;
  }
}

function walkCoordinates(coordinates, callback) {
  if (!Array.isArray(coordinates)) {
    return;
  }
  if (typeof coordinates[0] === "number") {
    callback(coordinates);
    return;
  }
  coordinates.forEach((child) => walkCoordinates(child, callback));
}

function geometryExtent(features) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  features.forEach((feature) => {
    walkCoordinates(feature?.geometry?.coordinates, ([x, y]) => {
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    });
  });

  if (!Number.isFinite(minX) || !Number.isFinite(minY) || !Number.isFinite(maxX) || !Number.isFinite(maxY)) {
    return null;
  }

  return { minX, minY, maxX, maxY };
}

function normaliseProjectedPoint(coordinate, extent) {
  const xSpan = Math.max(1, extent.maxX - extent.minX);
  const ySpan = Math.max(1, extent.maxY - extent.minY);
  return {
    x: clamp(((coordinate[0] - extent.minX) / xSpan) * 100, 0, 100),
    y: clamp(((extent.maxY - coordinate[1]) / ySpan) * 100, 0, 100)
  };
}

function polygonLabelPoint(points) {
  const xValues = points.map((point) => point.x);
  const yValues = points.map((point) => point.y);
  return {
    x: (Math.min(...xValues) + Math.max(...xValues)) / 2,
    y: (Math.min(...yValues) + Math.max(...yValues)) / 2
  };
}

  async function loadSharedSectionGeometry(projectId, areaId) {
    const asset = await fetchJsonAsset(sharedAreaAssetCandidates(projectId, areaId, "line-length.geojson"));
    const features = asset?.json?.features || [];
    const explicitTracks = EXPLICIT_SECTION_IMAGE_TRACKS[areaId];
    if (explicitTracks?.length && features.length) {
      const sortedFeatures = [...features].sort((a, b) => {
        const aOrder = Number(a?.properties?.sort_order || 0);
        const bOrder = Number(b?.properties?.sort_order || 0);
        return aOrder - bOrder;
      });
      return new Map(sortedFeatures.map((feature, index) => {
        const calibration = explicitTracks[index] || explicitTracks[explicitTracks.length - 1];
        const track = explicitTrackToSectionTrack(calibration);
        return [
          feature?.properties?.section_id || feature?.properties?.label,
          {
            hotspot: {
              x: (track.start.x + track.end.x) / 2,
              y: (track.start.y + track.end.y) / 2
            },
            track
          }
        ];
      }));
    }
    const overlayPath = await resolveExistingAsset(sharedAreaAssetCandidates(projectId, areaId, "section_lines.png"));
    const detectedTracks = overlayPath ? await detectSectionTracksFromImage(overlayPath, features.length) : [];
    if (detectedTracks.length === features.length && detectedTracks.length) {
    const sortedFeatures = [...features].sort((a, b) => {
      const aOrder = Number(a?.properties?.sort_order || 0);
      const bOrder = Number(b?.properties?.sort_order || 0);
      return aOrder - bOrder;
    });
    const sortedTracks = [...detectedTracks].sort((a, b) => a.hotspot.x - b.hotspot.x);
    return new Map(sortedFeatures.map((feature, index) => ([
      feature?.properties?.section_id || feature?.properties?.label,
      sortedTracks[index]
    ])));
  }
  const extent = geometryExtent(features);
  if (!extent) {
    return null;
  }

  const geometryMap = new Map();
  features.forEach((feature) => {
    const coordinates = feature?.geometry?.coordinates;
    if (!Array.isArray(coordinates) || coordinates.length < 2) {
      return;
    }
    const points = coordinates.map((coordinate) => normaliseProjectedPoint(coordinate, extent));
    const start = points[0];
    const end = points[points.length - 1];
    const sectionId = feature?.properties?.section_id || feature?.properties?.label;
    if (!sectionId) {
      return;
    }
    geometryMap.set(sectionId, {
      hotspot: {
        x: (start.x + end.x) / 2,
        y: (start.y + end.y) / 2
      },
      track: { start, end, points }
    });
  });

  return geometryMap;
}

async function detectSectionTracksFromImage(imagePath, expectedCount) {
  if (state.sectionTrackCache.has(imagePath)) {
    return state.sectionTrackCache.get(imagePath);
  }

  const tracks = await new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      const targetWidth = Math.min(1400, image.width);
      const scale = targetWidth / image.width;
      const targetHeight = Math.max(1, Math.round(image.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) {
        resolve([]);
        return;
      }
      context.drawImage(image, 0, 0, targetWidth, targetHeight);
      const { data } = context.getImageData(0, 0, targetWidth, targetHeight);
      const points = [];

      for (let y = 0; y < targetHeight; y += 1) {
        for (let x = 0; x < targetWidth; x += 1) {
          const offset = ((y * targetWidth) + x) * 4;
          const r = data[offset];
          const g = data[offset + 1];
          const b = data[offset + 2];
          const a = data[offset + 3];
          if (a > 0 && r > 180 && g < 100 && b < 100) {
            points.push({ x, y });
          }
        }
      }

      if (!points.length || !expectedCount) {
        resolve([]);
        return;
      }

      const minX = Math.min(...points.map((point) => point.x));
      const maxX = Math.max(...points.map((point) => point.x));
      const centroids = Array.from({ length: expectedCount }, (_, index) => (
        minX + (((index + 0.5) / expectedCount) * (maxX - minX))
      ));

      let clusters = Array.from({ length: expectedCount }, () => []);
      for (let iteration = 0; iteration < 10; iteration += 1) {
        clusters = Array.from({ length: expectedCount }, () => []);
        points.forEach((point) => {
          let bestIndex = 0;
          let bestDistance = Math.abs(point.x - centroids[0]);
          for (let index = 1; index < centroids.length; index += 1) {
            const distance = Math.abs(point.x - centroids[index]);
            if (distance < bestDistance) {
              bestIndex = index;
              bestDistance = distance;
            }
          }
          clusters[bestIndex].push(point);
        });

        centroids.forEach((_, index) => {
          if (clusters[index].length) {
            centroids[index] = clusters[index].reduce((sum, point) => sum + point.x, 0) / clusters[index].length;
          }
        });
      }

      const extracted = clusters
        .filter((cluster) => cluster.length)
        .map((cluster) => {
          const minY = Math.min(...cluster.map((point) => point.y));
          const maxY = Math.max(...cluster.map((point) => point.y));
          const topPoints = cluster.filter((point) => point.y <= minY + 3);
          const bottomPoints = cluster.filter((point) => point.y >= maxY - 3);
          const topX = topPoints.reduce((sum, point) => sum + point.x, 0) / Math.max(1, topPoints.length);
          const bottomX = bottomPoints.reduce((sum, point) => sum + point.x, 0) / Math.max(1, bottomPoints.length);
          const start = { x: (topX / targetWidth) * 100, y: (minY / targetHeight) * 100 };
          const end = { x: (bottomX / targetWidth) * 100, y: (maxY / targetHeight) * 100 };
          return {
            hotspot: {
              x: (start.x + end.x) / 2,
              y: (start.y + end.y) / 2
            },
            track: {
              start,
              end,
              points: [start, end]
            }
          };
        });

      resolve(extracted);
    };
    image.onerror = () => resolve([]);
    image.src = imagePath;
  });

  state.sectionTrackCache.set(imagePath, tracks);
  return tracks;
}

function applySharedSectionGeometry(area, geometryMap) {
  if (!geometryMap?.size) {
    return area;
  }
  return {
    ...area,
    sections: area.sections.map((section) => {
      const override = geometryMap.get(section.id);
      return override ? { ...section, ...override } : section;
    })
  };
}

async function loadSharedAreaPolygons(projectId, areaId) {
  const asset = await fetchJsonAsset(sharedAreaAssetCandidates(projectId, areaId, "sandbar-polygons.geojson"));
  const features = asset?.json?.features || [];
  const extent = geometryExtent(features);
  if (!extent) {
    return [];
  }

  return features.map((feature, index) => {
    const geometry = feature?.geometry;
    const rings = geometry?.type === "Polygon"
      ? geometry.coordinates
      : geometry?.type === "MultiPolygon"
        ? geometry.coordinates[0]
        : null;
    const ring = rings?.[0];
    if (!Array.isArray(ring) || ring.length < 3) {
      return null;
    }
    const points = ring.map((coordinate) => normaliseProjectedPoint(coordinate, extent));
    return {
      id: feature?.properties?.sandbar_id || `SB-${areaId}-${String(index + 1).padStart(2, "0")}`,
      label: feature?.properties?.label || `${volumeChangeSettings.rowLabelFallback} ${index + 1}`,
      areaId: feature?.properties?.area_id || areaId,
      notes: feature?.properties?.notes || "",
      sortOrder: Number(feature?.properties?.sort_order || index + 1),
      points,
      centroid: polygonLabelPoint(points)
    };
  }).filter(Boolean).sort((a, b) => a.sortOrder - b.sortOrder);
}

function normaliseCompareKey(value) {
  return String(value || "").trim().toLowerCase();
}

function mergeVolumePolygons(configuredRows = [], sharedPolygons = []) {
  if (!sharedPolygons.length) {
    return configuredRows;
  }

  const remainingRows = [...configuredRows];
  const merged = sharedPolygons.map((polygon, index) => {
    let rowIndex = remainingRows.findIndex((row) => normaliseCompareKey(row.label) === normaliseCompareKey(polygon.label));
    if (rowIndex === -1 && remainingRows[index]) {
      rowIndex = index;
    }
    const row = rowIndex >= 0 ? remainingRows.splice(rowIndex, 1)[0] : null;
    return {
      ...polygon,
      ...(row || {}),
      id: polygon.id,
      label: polygon.label,
      notes: polygon.notes
    };
  });

  return merged.concat(remainingRows);
}

function renderVolumePolygonOverlay(target, polygons = []) {
  target.innerHTML = polygons
    .filter((polygon) => Array.isArray(polygon.points) && polygon.points.length >= 3)
    .map((polygon) => {
      const pointString = polygon.points.map((point) => `${fixed(point.x, 2)},${fixed(point.y, 2)}`).join(" ");
      return `
        <g>
          <polygon points="${pointString}"></polygon>
          <text x="${fixed(polygon.centroid?.x ?? 50, 2)}" y="${fixed(polygon.centroid?.y ?? 50, 2)}">${escapeHtml(polygon.label)}</text>
        </g>
      `;
    }).join("");
}

function preferredSecondarySurveyId() {
  const selected = currentSurvey();
  return selected.comparisonBaseline
    || currentProject().surveys.find((survey) => survey.id !== selected.id)?.id
    || selected.id;
}

function defaultSectionComparisonSurveyIds() {
  const surveys = [...(currentProject()?.surveys || [])]
    .sort((a, b) => String(a.dateFrom).localeCompare(String(b.dateFrom)));
  const selectedIndex = surveys.findIndex((survey) => survey.id === state.surveyId);
  if (selectedIndex === -1) {
    return Array.from(new Set([state.surveyId, preferredSecondarySurveyId()].filter(Boolean)));
  }

  const previousIds = surveys
    .slice(Math.max(0, selectedIndex - 2), selectedIndex)
    .map((survey) => survey.id);

  const selectedIds = [
    ...previousIds,
    surveys[selectedIndex].id
  ];

  if (selectedIds.length < 2) {
    const fallbackId = preferredSecondarySurveyId();
    if (fallbackId && !selectedIds.includes(fallbackId)) {
      selectedIds.unshift(fallbackId);
    }
  }

  return Array.from(new Set(selectedIds.filter(Boolean)));
}

function mergeSectionComparisonSurveyIds(preferred = [], existing = []) {
  const validIds = new Set(currentProject().surveys.map((survey) => survey.id));
  const source = existing.length ? existing : preferred;
  const merged = Array.from(new Set(source.filter((id) => validIds.has(id))));
  return merged.length ? merged : [state.surveyId];
}

function activeSectionComparisonSurveyIds() {
  state.sectionComparisonSurveyIds = mergeSectionComparisonSurveyIds(defaultSectionComparisonSurveyIds(), state.sectionComparisonSurveyIds);
  return state.sectionComparisonSurveyIds;
}

function updateSectionFullscreenButton() {
  const isFullscreen = document.fullscreenElement === els.sectionWorkspace;
  els.sectionFullscreenBtn.textContent = isFullscreen ? "Exit Fullscreen" : "Fullscreen";
}

function updateViewerFullscreenButton() {
  const isFullscreen = document.fullscreenElement === els.layerWorkspace;
  els.viewerFullscreenBtn.textContent = isFullscreen ? "Exit Fullscreen" : "Fullscreen";
}

async function toggleSectionFullscreen() {
  if (document.fullscreenElement === els.sectionWorkspace) {
    await document.exitFullscreen();
    return;
  }
  await els.sectionWorkspace.requestFullscreen();
}

async function toggleViewerFullscreen() {
  if (document.fullscreenElement === els.layerWorkspace) {
    await document.exitFullscreen();
    return;
  }
  await els.layerWorkspace.requestFullscreen();
}

function zoom(multiplier) {
  state.scale = clamp(state.scale * multiplier, 1, 8);
  if (state.scale === 1) {
    state.panX = 0;
    state.panY = 0;
  }
  applyViewTransform();
}

function touchPoint(touch) {
  return {
    x: touch.clientX,
    y: touch.clientY
  };
}

function handleViewerTouchStart(event) {
  if (event.target.closest("#transparencyControls")) {
    return;
  }
  state.activeTouchGesture = true;
  state.viewerPointers.clear();

  if (event.touches.length >= 2) {
    state.touchGestureMode = "pinch";
    const first = touchPoint(event.touches[0]);
    const second = touchPoint(event.touches[1]);
    beginViewerPinchFromPair(first, second);
    event.preventDefault();
    return;
  }

  const touch = event.touches[0];
  if (!touch) {
    return;
  }
  state.lastTouchX = touch.clientX;
  state.lastTouchY = touch.clientY;
  if (state.compareMode === "slider" && state.scale <= 1) {
    state.touchGestureMode = "swipe";
    updateSwipeFromClientX(touch.clientX);
    event.preventDefault();
    return;
  }
  if (state.scale > 1) {
    state.touchGestureMode = "pan";
    state.isPanning = true;
    event.preventDefault();
  }
}

function handleViewerTouchMove(event) {
  if (!state.activeTouchGesture) {
    return;
  }

  if (event.touches.length >= 2) {
    if (state.touchGestureMode !== "pinch") {
      state.touchGestureMode = "pinch";
      beginViewerPinchFromPair(touchPoint(event.touches[0]), touchPoint(event.touches[1]));
    } else {
      updateViewerPinchFromPair(touchPoint(event.touches[0]), touchPoint(event.touches[1]));
    }
    event.preventDefault();
    return;
  }

  const touch = event.touches[0];
  if (!touch) {
    return;
  }

  if (state.touchGestureMode === "swipe" && state.compareMode === "slider" && state.scale <= 1) {
    updateSwipeFromClientX(touch.clientX);
    event.preventDefault();
    return;
  }

  if (state.touchGestureMode === "pan" && state.scale > 1) {
    state.panX += touch.clientX - state.lastTouchX;
    state.panY += touch.clientY - state.lastTouchY;
    state.lastTouchX = touch.clientX;
    state.lastTouchY = touch.clientY;
    applyViewTransform();
    event.preventDefault();
  }
}

function handleViewerTouchEnd(event) {
  if (event.touches.length >= 2) {
    beginViewerPinchFromPair(touchPoint(event.touches[0]), touchPoint(event.touches[1]));
    event.preventDefault();
    return;
  }
  if (event.touches.length === 1) {
    const touch = event.touches[0];
    state.lastTouchX = touch.clientX;
    state.lastTouchY = touch.clientY;
    state.touchGestureMode = state.scale > 1 ? "pan" : null;
    state.pinchStartDistance = null;
    event.preventDefault();
    return;
  }
  state.activeTouchGesture = false;
  state.touchGestureMode = null;
  state.isPanning = false;
  state.pinchStartDistance = null;
  state.pinchStartCenter = null;
  state.pinchStageCenter = null;
  applyViewTransform();
}

function viewerPointerPair() {
  const pointers = Array.from(state.viewerPointers.values());
  if (pointers.length < 2) {
    return null;
  }
  return [pointers[0], pointers[1]];
}

function pointerDistance(first, second) {
  return Math.hypot(second.x - first.x, second.y - first.y);
}

function pointerCenter(first, second) {
  return {
    x: (first.x + second.x) / 2,
    y: (first.y + second.y) / 2
  };
}

function beginViewerPinch() {
  const pair = viewerPointerPair();
  if (!pair) {
    return;
  }
  beginViewerPinchFromPair(pair[0], pair[1]);
}

function beginViewerPinchFromPair(first, second) {
  const stageRect = els.viewerStage.getBoundingClientRect();
  state.isPanning = false;
  state.isDraggingSwipe = false;
  state.activeViewerPointerId = null;
  state.pinchStartDistance = Math.max(1, pointerDistance(first, second));
  state.pinchStartScale = state.scale;
  state.pinchStartPanX = state.panX;
  state.pinchStartPanY = state.panY;
  state.pinchStartCenter = pointerCenter(first, second);
  state.pinchStageCenter = {
    x: stageRect.left + (stageRect.width / 2),
    y: stageRect.top + (stageRect.height / 2)
  };
}

function updateViewerPinch() {
  const pair = viewerPointerPair();
  if (!pair) {
    return;
  }
  updateViewerPinchFromPair(pair[0], pair[1]);
}

function updateViewerPinchFromPair(first, second) {
  if (!first || !second || !state.pinchStartDistance || !state.pinchStartCenter || !state.pinchStageCenter) {
    return;
  }
  const nextCenter = pointerCenter(first, second);
  const nextDistance = Math.max(1, pointerDistance(first, second));
  const nextScale = clamp(state.pinchStartScale * (nextDistance / state.pinchStartDistance), 1, 8);
  const startRelativeX = state.pinchStartCenter.x - state.pinchStageCenter.x - state.pinchStartPanX;
  const startRelativeY = state.pinchStartCenter.y - state.pinchStageCenter.y - state.pinchStartPanY;
  const scaleRatio = nextScale / Math.max(state.pinchStartScale, 0.001);

  state.scale = nextScale;
  state.panX = nextCenter.x - state.pinchStageCenter.x - (startRelativeX * scaleRatio);
  state.panY = nextCenter.y - state.pinchStageCenter.y - (startRelativeY * scaleRatio);
  if (state.scale === 1) {
    state.panX = 0;
    state.panY = 0;
  }
  applyViewTransform();
}

function resetView() {
  state.scale = 1;
  state.panX = 0;
  state.panY = 0;
  state.isPanning = false;
  state.isDraggingSwipe = false;
  state.activeViewerPointerId = null;
  state.viewerPointers.clear();
  state.pinchStartDistance = null;
  applyViewTransform();
}

function applyViewTransform() {
  clampPanToBounds();
  els.viewerTransform.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.scale})`;
  els.viewerStage.classList.toggle("is-pannable", state.scale > 1 && !state.isPanning);
  els.viewerStage.classList.toggle("is-panning", state.isPanning);
  updateSliderMask();
}

function clampPanToBounds() {
  if (state.scale <= 1) {
    state.panX = 0;
    state.panY = 0;
    return;
  }

  const metrics = getViewerImageMetrics();
  if (!metrics) {
    return;
  }

  const maxPanX = Math.max(0, ((metrics.displayWidth * state.scale) - metrics.stageWidth) / 2);
  const maxPanY = Math.max(0, ((metrics.displayHeight * state.scale) - metrics.stageHeight) / 2);
  state.panX = clamp(state.panX, -maxPanX, maxPanX);
  state.panY = clamp(state.panY, -maxPanY, maxPanY);
}

function getViewerImageMetrics() {
  const stageRect = els.viewerStage.getBoundingClientRect();
  if (!stageRect.width || !stageRect.height) {
    return null;
  }

  const image = [els.viewerBaseImage, els.viewerOverlayImage, els.viewerSliderImage]
    .find((item) => item.naturalWidth > 0 && item.naturalHeight > 0);

  if (!image) {
    return null;
  }

  const imageRatio = image.naturalWidth / image.naturalHeight;
  const stageRatio = stageRect.width / stageRect.height;
  let displayWidth = stageRect.width;
  let displayHeight = stageRect.height;

  if (imageRatio > stageRatio) {
    displayHeight = stageRect.width / imageRatio;
  } else {
    displayWidth = stageRect.height * imageRatio;
  }

  return {
    stageWidth: stageRect.width,
    stageHeight: stageRect.height,
    displayWidth,
    displayHeight
  };
}

function syncTransparencyControls(canCompare) {
  const showControls = state.compareMode === "transparency" && canCompare;
  els.transparencyControls.classList.toggle("hidden", !showControls);
  els.primaryOpacityRange.disabled = !showControls;
  els.secondaryOpacityRange.disabled = !showControls;
  els.primaryOpacityRange.value = String(Math.round(state.primaryOpacity * 100));
  els.secondaryOpacityRange.value = String(Math.round(state.secondaryOpacity * 100));
}

function applyViewerOpacities() {
  const baseOpacity = state.compareMode === "transparency" ? state.primaryOpacity : 1;
  const overlayOpacity = state.compareMode === "transparency" ? state.secondaryOpacity : 1;
  els.viewerBaseImage.style.opacity = String(baseOpacity);
  els.viewerTransparencyOverlay.style.opacity = String(overlayOpacity);
  els.viewerSliderOverlay.style.opacity = "1";
  els.viewerGuideDsmOverlay.style.opacity = state.showGuideDsm ? "0.38" : "0";
  els.viewerGuideContourOverlay.style.opacity = state.showGuideContours ? "0.92" : "0";
  els.viewerHighlightOverlay.style.opacity = state.showChangeHighlight ? "0.82" : "0";
}

function renderCompareHighlightLegend({ canHighlight, primarySurvey, secondarySurvey, contourAssisted = false }) {
  if (!els.compareHighlightLegend) {
    return;
  }
  if (!(state.showChangeHighlight && canHighlight)) {
    els.compareHighlightLegend.classList.add("hidden");
    els.compareHighlightLegend.innerHTML = "";
    return;
  }

  els.compareHighlightLegend.classList.remove("hidden");
  els.compareHighlightLegend.innerHTML = `
    <span class="compare-highlight-legend__item">
      <span class="compare-highlight-legend__swatch compare-highlight-legend__swatch--secondary"></span>
      <span>${secondarySurvey.shortDate} is higher or more exposed here</span>
    </span>
    <span class="compare-highlight-legend__item">
      <span class="compare-highlight-legend__swatch compare-highlight-legend__swatch--primary"></span>
      <span>${primarySurvey.shortDate} is higher or more exposed here</span>
    </span>
  `;
}

async function buildSurveyCoverage(project, survey) {
  const areaCoverage = await Promise.all(areas().map(async (area) => {
    const expected = Object.values(imageryLayers(area)).map((layer) => layer.fileName);
    const checks = await Promise.all(expected.map(async (fileName) => ({
      fileName,
      exists: Boolean(await resolveExistingAsset(surveyAssetCandidates(project.id, survey.id, area.id, fileName)))
    })));
    const presentFiles = checks.filter((item) => item.exists).map((item) => item.fileName);
    const missingFiles = checks.filter((item) => !item.exists).map((item) => item.fileName);
    const presentCount = presentFiles.length;
    const totalCount = expected.length;
    return {
      areaId: area.id,
      areaLabel: area.label,
      presentFiles,
      missingFiles,
      presentCount,
      totalCount,
      statusLabel: presentCount === 0 ? "Missing" : presentCount === totalCount ? "Complete" : "Partial"
    };
  }));

  return {
    completeAreas: areaCoverage.filter((item) => item.presentCount === item.totalCount).length,
    partialAreas: areaCoverage.filter((item) => item.presentCount > 0 && item.presentCount < item.totalCount).length,
    missingAreas: areaCoverage.filter((item) => item.presentCount === 0).length,
    presentFiles: areaCoverage.reduce((sum, item) => sum + item.presentCount, 0),
    totalFiles: areaCoverage.reduce((sum, item) => sum + item.totalCount, 0),
    areas: areaCoverage
  };
}

function buildViewerCaption({ area, primaryLayer, secondaryLayer, primarySurvey, secondarySurvey, primaryExists, secondaryExists, mode }) {
  if (!primaryExists) {
    return `No ${primaryLayer.label.toLowerCase()} asset has been uploaded yet for ${primarySurvey.label} in ${primarySurvey.assetFolder}/${area.id}/.`;
  }

  if (mode === "single") {
    return `${primaryLayer.description} Viewing ${primarySurvey.label} for ${area.label}.`;
  }

  if (primarySurvey.id === secondarySurvey.id) {
    if (primaryLayer.fileName !== secondaryLayer.fileName) {
      return `Comparing ${primaryLayer.label} and ${secondaryLayer.label} within ${primarySurvey.shortDate} for ${area.label}.`;
    }
    return `Choose a different secondary survey or a different secondary layer to compare ${primarySurvey.shortDate}.`;
  }

  if (!secondaryExists) {
    return `Primary image is loaded from ${primarySurvey.shortDate}, but the secondary ${secondaryLayer.label.toLowerCase()} image is missing for ${secondarySurvey.label}.`;
  }

  if (mode === "transparency") {
    return `Transparency comparison: ${primarySurvey.shortDate} ${primaryLayer.label} as the base image with ${secondarySurvey.shortDate} ${secondaryLayer.label} overlaid for ${area.label}.`;
  }

  if (mode === "slider") {
    return `Slider comparison: drag the handle to compare ${primarySurvey.shortDate} ${primaryLayer.label} and ${secondarySurvey.shortDate} ${secondaryLayer.label} for ${area.label}.`;
  }

  return `${primaryLayer.description} Viewing ${primarySurvey.label} for ${area.label}.`;
}

function compareModeInsight(mode, canCompare, primaryLabel, secondaryLabel) {
  if (!canCompare) {
    return "Use Single View while the second survey or second view is still missing. Overlay and Swipe will unlock as soon as the matching comparison image is available.";
  }

  if (mode === "transparency") {
    return `Overlay lets us fade ${primaryLabel.toLowerCase()} and ${secondaryLabel.toLowerCase()} together so edge shifts, channel drift, and exposed ground changes stand out faster.`;
  }

  if (mode === "slider") {
    return "Swipe is best when you want to inspect one shoreline, bar edge, or channel line closely from side to side.";
  }

  return "Single View is the cleanest way to inspect one image first, then switch on Overlay or Swipe once you know where to focus.";
}

function overlayInsight({ showGuideDsm, showGuideContours, showChangeHighlight }) {
  const active = [];
  if (showGuideDsm) active.push("colour elevation guide");
  if (showGuideContours) active.push("contour guide");
  if (showChangeHighlight) active.push("change highlight");

  if (!active.length) {
    return "Turn on the guide toggles when you want extra help reading slope, shape, contours, or likely areas of change.";
  }

  return `Active helpers: ${active.join(", ")}. These overlays add context without forcing you out of the main comparison view.`;
}

function compareObservationHint(primaryLabel, secondaryLabel, mode) {
  if (mode === "slider") {
    return `Drag the swipe handle along bar crests, channel edges, and wet-dry boundaries to compare ${primaryLabel.toLowerCase()} against ${secondaryLabel.toLowerCase()} edge by edge.`;
  }

  if (mode === "transparency") {
    return "Look for doubled edges, offset contours, and sandbar outlines that no longer sit on top of each other. Those usually show the story quickest.";
  }

  return `Start by reading the ${primaryLabel.toLowerCase()} on its own, then bring in ${secondaryLabel.toLowerCase()} or a second survey once you know which feature you want to inspect more closely.`;
}

function updateSwipeFromClientX(clientX) {
  const rect = els.viewerStage.getBoundingClientRect();
  if (!rect.width) {
    return;
  }
  state.swipePercent = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
  updateSliderMask();
}

function updateSliderMask() {
  const percent = `${state.swipePercent}%`;
  els.viewerSliderOverlay.style.clipPath = `inset(0 ${100 - state.swipePercent}% 0 0)`;
  els.sliderHandle.style.left = percent;
}

async function loadManifest(projectId, surveyId, areaId) {
  const manifestPath = surveyAssetPath(projectId, surveyId, areaId, "manifest.json");
  try {
    const response = await fetch(manifestPath);
    if (!response.ok) {
      return null;
    }
    return await response.json();
  } catch {
    return null;
  }
}

async function assetExists(src) {
  if (state.assetStatusCache.has(src)) {
    return state.assetStatusCache.get(src);
  }
  // Loading an Image merely to test it downloads and decodes the entire map.
  // All demo assets are same-origin and authenticated, so a HEAD response is
  // sufficient and retains the existing session access boundary.
  const request = fetch(src, { method: "HEAD" })
    .then((response) => response.ok)
    .catch(() => false);
  state.assetStatusCache.set(src, request);
  const result = await request;
  state.assetStatusCache.set(src, result);
  return result;
}

async function uploadSelectedFiles() {
  const uploads = assetSettings.expectedSurveyAssets.map((item) => ({
    input: byId(item.inputId),
    fileName: item.fileName
  }));
  const selected = uploads.filter((item) => item.input.files && item.input.files[0]);

  if (!selected.length) {
    els.adminUploadStatus.innerHTML = detail("Status", "No files selected yet.");
    return;
  }

  els.adminUploadStatus.innerHTML = detail("Status", `Uploading ${selected.length} file(s) to ${currentSurvey().assetFolder}/${currentArea().id}/.`);

  const results = [];
  for (const item of selected) {
    const file = item.input.files[0];
    const contentBase64 = await readFileAsBase64(file);
    const response = await fetch("/api/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        projectId: currentProject().id,
        surveyId: currentSurvey().id,
        areaId: currentArea().id,
        fileName: item.fileName,
        contentBase64
      })
    });
    const payload = await response.json().catch(() => ({}));
    results.push({
      ok: response.ok,
      fileName: item.fileName,
      message: payload.message || payload.error || (response.ok ? "Uploaded" : "Upload failed")
    });
  }

  state.assetStatusCache.clear();
  renderOverview();
  renderLayers();
  renderSections();
  renderAdminIfEnabled();

  els.adminUploadStatus.innerHTML = results.map((result) => detail(result.fileName, `${result.ok ? "Uploaded" : "Failed"}: ${result.message}`)).join("");
  uploads.forEach((item) => {
    item.input.value = "";
  });
}

async function saveAreaMetadata() {
  const project = currentProject();
  const survey = currentSurvey();
  const area = currentArea();
  const fields = serialiseAreaMetadataForm();

  els.areaMetadataStatus.innerHTML = detail(
    "Save survey area notes",
    `Saving survey-specific context for ${area.overviewCode} in ${survey.label}...`
  );

  const response = await fetch("/api/survey-area-metadata", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      projectId: project.id,
      surveyId: survey.id,
      areaId: area.id,
      fields
    })
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    els.areaMetadataStatus.innerHTML = detail("Save survey area notes", payload.error || "Could not save the survey-specific area notes.");
    return;
  }

  project.surveyAreaOverrides = project.surveyAreaOverrides || {};
  project.surveyAreaOverrides[survey.id] = project.surveyAreaOverrides[survey.id] || {};
  project.surveyAreaOverrides[survey.id][area.id] = payload.override;
  renderAll();
  activateTab("admin");
  els.areaMetadataStatus.innerHTML = detail(
    "Save survey area notes",
    `${area.overviewCode} now has survey-specific monitoring notes for ${survey.label}.`
  );
}

async function resetAreaMetadata() {
  const project = currentProject();
  const survey = currentSurvey();
  const area = currentArea();

  els.areaMetadataStatus.innerHTML = detail(
    "Reset survey area notes",
    `Resetting ${area.overviewCode} back to its baseline notes for ${survey.label}...`
  );

  const response = await fetch("/api/survey-area-metadata/reset", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      projectId: project.id,
      surveyId: survey.id,
      areaId: area.id
    })
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    els.areaMetadataStatus.innerHTML = detail("Reset survey area notes", payload.error || "Could not reset the survey-specific area notes.");
    return;
  }

  if (project.surveyAreaOverrides?.[survey.id]) {
    delete project.surveyAreaOverrides[survey.id][area.id];
    if (!Object.keys(project.surveyAreaOverrides[survey.id]).length) {
      delete project.surveyAreaOverrides[survey.id];
    }
  }
  renderAll();
  activateTab("admin");
  els.areaMetadataStatus.innerHTML = detail(
    "Reset survey area notes",
    `${area.overviewCode} is back on its baseline notes for ${survey.label}.`
  );
}

async function saveVolumeChange() {
  const project = currentProject();
  const survey = currentSurvey();
  const area = currentArea();
  const rows = parseVolumeRows(els.volumeRowsInput.value);

  els.volumeAdminStatus.innerHTML = detail(
    "Volume change",
    `Saving ${rows.length} sandbar row(s) for ${area.overviewCode} in ${survey.label}...`
  );

  const response = await fetch("/api/volume-change", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      projectId: project.id,
      surveyId: survey.id,
      areaId: area.id,
      method: els.volumeMethodInput.value.trim(),
      cellSize: els.volumeCellSizeInput.value.trim(),
      notes: els.volumeNotesInput.value.trim(),
      polygons: rows
    })
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    els.volumeAdminStatus.innerHTML = detail("Volume change", payload.error || "Could not save the sandbar volume results.");
    return;
  }

  project.volumeChangeComparisons = project.volumeChangeComparisons || {};
  project.volumeChangeComparisons[survey.id] = project.volumeChangeComparisons[survey.id] || {
    baselineSurveyId: survey.comparisonBaseline || null,
    areas: {}
  };
  project.volumeChangeComparisons[survey.id].baselineSurveyId = payload.record.baselineSurveyId;
  project.volumeChangeComparisons[survey.id].method = payload.record.method;
  project.volumeChangeComparisons[survey.id].cellSize = payload.record.cellSize;
  project.volumeChangeComparisons[survey.id].areas = project.volumeChangeComparisons[survey.id].areas || {};
  project.volumeChangeComparisons[survey.id].areas[area.id] = payload.record.area;

  renderAll();
  activateTab("admin");
  els.volumeAdminStatus.innerHTML = detail(
    "Volume change",
    `${rows.length} sandbar row(s) saved for ${area.overviewCode} in ${survey.label}.`
  );
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result);
      const commaIndex = text.indexOf(",");
      resolve(commaIndex >= 0 ? text.slice(commaIndex + 1) : text);
    };
    reader.onerror = () => reject(reader.error || new Error("Could not read file."));
    reader.readAsDataURL(file);
  });
}

async function createSurveyRound() {
  const name = els.newSurveyName.value.trim();
  const dateFrom = els.newSurveyStart.value;
  const dateTo = els.newSurveyEnd.value;
  const baselineSurveyId = els.newSurveyBaseline.value || currentProject().surveys[currentProject().surveys.length - 1]?.id || null;

  if (!name || !dateFrom || !dateTo) {
    els.createSurveyStatus.innerHTML = detail("Create survey round", "Please give the survey a name, a start date, and an end date.");
    return;
  }

  if (dateTo < dateFrom) {
    els.createSurveyStatus.innerHTML = detail("Create survey round", "The end date needs to be the same as or later than the start date.");
    return;
  }

  els.createSurveyStatus.innerHTML = detail("Create survey round", `Creating ${name} and preparing the survey folders...`);

  const response = await fetch("/api/surveys/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      projectId: currentProject().id,
      name,
      dateFrom,
      dateTo,
      comparisonBaseline: baselineSurveyId
    })
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    els.createSurveyStatus.innerHTML = detail("Create survey round", payload.error || "Could not create the new survey round.");
    return;
  }

  currentProject().surveys.push(payload.survey);
  currentProject().surveys.sort((a, b) => String(a.dateFrom).localeCompare(String(b.dateFrom)));
  state.surveyId = payload.survey.id;
  state.primarySurveyId = payload.survey.id;
  state.secondarySurveyId = payload.survey.comparisonBaseline || preferredSecondarySurveyId();
  state.sectionComparisonSurveyIds = defaultSectionComparisonSurveyIds();
  state.assetStatusCache.clear();
  els.newSurveyName.value = "";
  els.newSurveyStart.value = "";
  els.newSurveyEnd.value = "";
  els.createSurveyStatus.innerHTML = detail("Create survey round", `${payload.survey.label} created and ready for uploads.`);
  renderAll();
  activateTab("admin");
}

function renderCoverageCard(item) {
  const presentText = item.presentFiles.length ? `Present: ${item.presentFiles.join(", ")}` : "No expected files uploaded yet.";
  const missingText = item.missingFiles.length ? `Missing: ${item.missingFiles.join(", ")}` : "All expected files are present.";
  return `
    <article class="card">
      <p class="muted">${escapeHtml(item.areaLabel)} - ${escapeHtml(item.statusLabel)}</p>
      <h3>${item.presentCount}/${item.totalCount} files present</h3>
      <p>${escapeHtml(presentText)}</p>
      <p>${escapeHtml(missingText)}</p>
    </article>
  `;
}

function activateTab(tabName, options = {}) {
  const safeTab = (!adminToolsEnabled() || !state.adminMode) && tabName === "admin"
    ? "overview"
    : tabName;
  if (safeTab !== "sections") {
    closeSectionInsightOverlay();
  }
  suspendInactiveEmbeds(safeTab);
  state.activeTab = safeTab;
  document.querySelectorAll(".tab").forEach((item) => {
    item.classList.toggle("active", item.dataset.tab === safeTab);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.panel === safeTab);
  });
  renderShellToolbar();
  renderShellStage();
  syncUrlState();
  if (options.render !== false) {
    renderActiveTab();
  }
}

function scrollToActiveTabPanel(tabName) {
  if (!tabName || state.activeTab !== tabName) {
    return;
  }

  window.requestAnimationFrame(() => {
    if (state.activeTab !== tabName) {
      return;
    }

    const panel = Array.from(document.querySelectorAll(".tab-panel")).find((item) => item.dataset.panel === tabName);
    if (!panel) {
      return;
    }

    const tabsAreSticky = window.getComputedStyle(els.tabs).position === "sticky";
    const tabsHeight = tabsAreSticky ? Math.ceil(els.tabs.getBoundingClientRect().height) : 0;
    const targetTop = Math.max(0, window.scrollY + panel.getBoundingClientRect().top - tabsHeight - 16);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    window.scrollTo({ top: targetTop, behavior });
  });
}

function suspendInactiveEmbeds(nextTab) {
  if (nextTab !== "weather" && els.weatherFrame?.getAttribute("src")) {
    els.weatherFrame.removeAttribute("src");
    state.weatherFrameSrc = "";
  }
  if (nextTab !== "panorama" && els.panoramaFrame?.getAttribute("src")) {
    els.panoramaFrame.removeAttribute("src");
  }
  if (nextTab !== "volume" && els.volumeViewerFrame?.getAttribute("src")) {
    els.volumeViewerFrame.removeAttribute("src");
  }
}

function syncAdminVisibility() {
  const canShowAdmin = adminToolsEnabled() && state.adminMode;
  document.querySelectorAll("[data-admin-only='true']").forEach((item) => {
    item.classList.toggle("hidden", !canShowAdmin);
  });
  els.adminModeToggle.classList.toggle("hidden", !adminToolsEnabled());
  els.adminModeToggle.textContent = state.adminMode ? "Close Admin Console" : "Open Admin Console";
  if (!canShowAdmin && state.activeTab === "admin") {
    activateTab("overview", { render: false });
  } else {
    activateTab(state.activeTab || "overview", { render: false });
  }
}

function adminToolsEnabled() {
  return projectConfig.showAdminTools === true;
}

function isLocalHost() {
  return ["localhost", "127.0.0.1"].includes(window.location.hostname);
}

async function toggleAdminMode() {
  if (!adminToolsEnabled()) {
    return;
  }

  if (state.adminMode) {
    state.adminMode = false;
    window.localStorage.removeItem("fsm-admin-mode");
    syncAdminVisibility();
    return;
  }

  const password = window.prompt("Enter the admin password to open the admin console:");
  if (!password) {
    return;
  }

  const response = await fetch("/api/admin-auth", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password })
  });
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    window.alert(payload.error || "Could not open the admin console.");
    return;
  }

  state.adminMode = true;
  window.localStorage.setItem("fsm-admin-mode", "1");
  state.accessUsers = payload.users || [];
  syncAdminVisibility();
  activateTab("admin");
}

function renderAccessUsersAdmin() {
  const users = Array.isArray(state.accessUsers) ? state.accessUsers.slice() : [];
  const activeUsers = users.filter((item) => item.active && !item.expired);
  const expiredUsers = users.filter((item) => item.expired);
  const usedUsers = users.filter((item) => Number(item.loginCount || 0) > 0);
  const neverUsedUsers = users.filter((item) => !Number(item.loginCount || 0));

  els.accessUsersSummary.innerHTML = [
    metric("Active logins", String(activeUsers.length), "Can still open the report"),
    metric("Used at least once", String(usedUsers.length), "People who have actually signed in"),
    metric("Never used", String(neverUsedUsers.length), "Sent out but not opened yet"),
    metric("Expired logins", String(expiredUsers.length), "No longer usable")
  ].join("");

  const query = state.accessUsersFilter.toLocaleLowerCase();
  const visibleUsers = users
    .filter((user) => [user.label, user.username, user.notes].some((value) => String(value || "").toLocaleLowerCase().includes(query)))
    .sort((left, right) => {
      const statusRank = (user) => user.expired ? 2 : (user.active ? 0 : 1);
      return statusRank(left) - statusRank(right)
        || String(left.label || left.username).localeCompare(String(right.label || right.username));
    });
  if (els.accessUsersCount) {
    els.accessUsersCount.textContent = query
      ? `${visibleUsers.length} of ${users.length} login${users.length === 1 ? "" : "s"}`
      : `${users.length} login${users.length === 1 ? "" : "s"}`;
  }

  if (!users.length) {
    els.accessUsersGrid.innerHTML = `
      <article class="card">
        <h3>No saved report logins yet</h3>
        <p>Create the harbour login or a temporary contractor login above. You can always sign in yourself with the admin username and admin password.</p>
      </article>
    `;
    return;
  }

  if (!visibleUsers.length) {
    els.accessUsersGrid.innerHTML = `
      <article class="admin-access-empty">
        <h3>No matching logins</h3>
        <p>Try a different name, username, or note.</p>
      </article>
    `;
    return;
  }

  els.accessUsersGrid.innerHTML = visibleUsers.map((user) => {
    const expiresDisplay = user.expiresAt
      ? new Date(user.expiresAt).toLocaleString("en-GB")
      : "No expiry";
    const lastLoginDisplay = user.lastLoginAt
      ? new Date(user.lastLoginAt).toLocaleString("en-GB")
      : "Not used yet";
    const statusLabel = user.expired
      ? "Expired"
      : (user.active ? "Active" : "Disabled");
    return `
      <article class="admin-access-card" data-access-card="${escapeAttr(user.id)}">
        <div class="admin-access-card__summary">
          <div class="admin-access-card__identity">
            <h3>${escapeHtml(user.label || user.username)}</h3>
            <p>${escapeHtml(user.username)}</p>
          </div>
          <span class="admin-access-status admin-access-status--${escapeAttr(statusLabel.toLocaleLowerCase())}">${escapeHtml(statusLabel)}</span>
          <dl class="admin-access-card__activity">
            <div><dt>Last used</dt><dd>${escapeHtml(lastLoginDisplay)}</dd></div>
            <div><dt>Logins</dt><dd>${escapeHtml(String(user.loginCount || 0))}</dd></div>
            <div><dt>Expiry</dt><dd>${escapeHtml(expiresDisplay)}</dd></div>
          </dl>
        </div>
        <details class="admin-access-card__editor">
          <summary>Edit access</summary>
          <div class="admin-access-card__editor-body">
            <div class="admin-grid">
              <label>Display label<input type="text" data-access-field="label" value="${escapeAttr(user.label || user.username)}"></label>
              <label>Username<input type="text" value="${escapeAttr(user.username)}" disabled></label>
              <label>Password reset<input type="password" autocomplete="new-password" data-access-field="password" placeholder="Leave blank to keep current"></label>
              <label>Expires at<input type="datetime-local" data-access-field="expiresAt" value="${escapeAttr(datetimeLocalValue(user.expiresAt))}"></label>
              <label class="admin-access-checkbox"><input type="checkbox" data-access-field="lymington" ${Array.isArray(user.scopes) && user.scopes.includes("lymington") ? "checked" : ""}> Lymington Harbour client demo only</label>
              <label class="admin-span-2">Notes<textarea data-access-field="notes" placeholder="Notes for this login">${escapeHtml(user.notes || "")}</textarea></label>
              <label class="admin-access-checkbox"><input type="checkbox" data-access-field="active" ${user.active ? "checked" : ""}> Login is active</label>
            </div>
            <div class="admin-actions">
              <button class="area-action" type="button" data-access-update="${escapeAttr(user.id)}">Save changes</button>
              <button class="chip admin-access-delete" type="button" data-access-delete="${escapeAttr(user.id)}">Delete login</button>
            </div>
          </div>
        </details>
      </article>
    `;
  }).join("");
}

function renderInvitationsAdmin() {
  if (!els.invitationsGrid) {
    return;
  }
  const invitations = Array.isArray(state.invitations) ? state.invitations.slice() : [];
  if (!invitations.length) {
    els.invitationsGrid.innerHTML = `
      <article class="admin-access-empty">
        <h3>No client invitations yet</h3>
        <p>Create a time-limited invitation link for a prospective client. Invitation secrets are never shown again after creation.</p>
      </article>
    `;
    return;
  }

  els.invitationsGrid.innerHTML = invitations.map((invitation) => {
    const status = capitalise(invitation.status || "active");
    const expiry = invitation.expiresAt ? new Date(invitation.expiresAt).toLocaleString("en-GB") : "Unknown";
    const firstVisit = invitation.firstVisitAt ? new Date(invitation.firstVisitAt).toLocaleString("en-GB") : "Not opened";
    const lastVisit = invitation.lastVisitAt ? new Date(invitation.lastVisitAt).toLocaleString("en-GB") : "Not opened";
    const recipientDetail = [invitation.organisation, invitation.email].filter(Boolean).join(" · ");
    const canExtend = invitation.status !== "revoked";
    return `
      <article class="admin-access-card" data-invitation-card="${escapeAttr(invitation.id)}">
        <div class="admin-access-card__summary">
          <div class="admin-access-card__identity">
            <h3>${escapeHtml(invitation.recipientName)}</h3>
            <p>${escapeHtml(recipientDetail || "Client invitation")}</p>
          </div>
          <span class="admin-access-status admin-access-status--${escapeAttr(invitation.status || "active")}">${escapeHtml(status)}</span>
          <dl class="admin-access-card__activity admin-invitation-card__activity">
            <div><dt>First visit</dt><dd>${escapeHtml(firstVisit)}</dd></div>
            <div><dt>Last visit</dt><dd>${escapeHtml(lastVisit)}</dd></div>
            <div><dt>Visits</dt><dd>${escapeHtml(String(invitation.visitCount || 0))}</dd></div>
            <div><dt>Expires</dt><dd>${escapeHtml(expiry)}</dd></div>
          </dl>
        </div>
        <div class="admin-access-card__editor-body">
          <p class="muted">Invitation link secret is not stored and cannot be displayed again.</p>
          <div class="admin-actions">
            ${canExtend ? `<label>Extend by<select data-invitation-duration><option value="3">3 days</option><option value="7" selected>7 days</option><option value="14">14 days</option><option value="30">30 days</option></select></label><button class="area-action" type="button" data-invitation-extend="${escapeAttr(invitation.id)}">Extend Access</button>` : ""}
            ${invitation.status === "active" ? `<button class="chip admin-access-delete" type="button" data-invitation-revoke="${escapeAttr(invitation.id)}">Revoke Invitation</button>` : ""}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

async function refreshInvitations(statusCopy = "") {
  const response = await fetch("/api/invitations");
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || "Could not load client invitations.");
  }
  state.invitations = payload.invitations || [];
  state.invitationsLoaded = true;
  renderInvitationsAdmin();
  if (statusCopy) {
    els.invitationStatus.innerHTML = detail("Client invitations", statusCopy);
  }
}

async function createInvitation() {
  const recipientName = els.invitationRecipientInput.value.trim();
  const organisation = els.invitationOrganisationInput.value.trim();
  const email = els.invitationEmailInput.value.trim();
  const durationDays = Number(els.invitationDurationInput.value || 7);
  if (!recipientName || !organisation) {
    els.invitationStatus.innerHTML = detail("Client invitations", "Add the recipient name and organisation before creating an invitation.");
    return;
  }

  els.invitationStatus.innerHTML = detail("Client invitations", "Creating a secure, passwordless invitation link...");
  const response = await fetch("/api/invitations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ recipientName, organisation, email, durationDays })
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    els.invitationStatus.innerHTML = detail("Client invitations", payload.error || "Could not create the invitation.");
    return;
  }

  els.invitationRecipientInput.value = "";
  els.invitationOrganisationInput.value = "";
  els.invitationEmailInput.value = "";
  els.invitationDurationInput.value = "7";
  els.generatedInvitationUrl.value = payload.invitationUrl || "";
  els.generatedInvitation.classList.toggle("hidden", !payload.invitationUrl);
  state.invitationsLoaded = false;
  await refreshInvitations("Invitation created. Copy the link now; it cannot be recovered later.");
}

async function copyInvitationLink() {
  const invitationUrl = els.generatedInvitationUrl?.value || "";
  if (!invitationUrl) {
    return;
  }
  try {
    await navigator.clipboard.writeText(invitationUrl);
    els.invitationStatus.innerHTML = detail("Client invitations", "Invitation link copied. Share it only with the intended recipient.");
  } catch {
    els.generatedInvitationUrl.focus();
    els.generatedInvitationUrl.select();
    els.invitationStatus.innerHTML = detail("Client invitations", "Select and copy the invitation link manually.");
  }
}

async function updateInvitation(invitationId, action, durationDays = 7) {
  if (action === "revoke" && !window.confirm("Revoke this invitation immediately? Any active invitation session will end on its next request.")) {
    return;
  }
  els.invitationStatus.innerHTML = detail("Client invitations", action === "revoke" ? "Revoking invitation..." : "Extending invitation access...");
  const response = await fetch("/api/invitations/update", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: invitationId, action, durationDays })
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    els.invitationStatus.innerHTML = detail("Client invitations", payload.error || "Could not update the invitation.");
    return;
  }
  state.invitations = payload.invitations || [];
  state.invitationsLoaded = true;
  renderInvitationsAdmin();
  els.invitationStatus.innerHTML = detail("Client invitations", action === "revoke" ? "Invitation revoked. Existing invitation sessions end on their next request." : "Invitation access extended.");
}

async function refreshAccessUsers(statusCopy = "") {
  const response = await fetch("/api/access-users");
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || "Could not load report logins.");
  }
  state.accessUsers = payload.users || [];
  renderAccessUsersAdmin();
  if (statusCopy) {
    els.accessUserStatus.innerHTML = detail("Report logins", statusCopy);
  }
}

async function createAccessUser() {
  const username = els.accessUsernameInput.value.trim();
  const password = els.accessPasswordInput.value;
  const label = els.accessLabelInput.value.trim();
  const expiresAt = els.accessExpiresAtInput.value.trim();
  const notes = els.accessNotesInput.value.trim();
  const scopes = els.accessLymingtonScopeInput?.checked ? ["lymington"] : [];

  if (!username || !password) {
    els.accessUserStatus.innerHTML = detail("Report logins", "Add at least a username and password before creating a login.");
    return;
  }

  els.accessUserStatus.innerHTML = detail("Report logins", `Creating login ${username}...`);
  const response = await fetch("/api/access-users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, label, expiresAt, notes, scopes, active: true })
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    els.accessUserStatus.innerHTML = detail("Report logins", payload.error || "Could not create the report login.");
    return;
  }

  els.accessLabelInput.value = "";
  els.accessUsernameInput.value = "";
  els.accessPasswordInput.value = "";
  els.accessExpiresAtInput.value = "";
  if (els.accessLymingtonScopeInput) els.accessLymingtonScopeInput.checked = false;
  els.accessNotesInput.value = "";
  state.accessUsers = payload.users || [];
  renderAccessUsersAdmin();
  els.accessUserStatus.innerHTML = detail("Report logins", "New report login created.");
}

async function updateAccessUser(userId) {
  const card = els.accessUsersGrid.querySelector(`[data-access-card="${CSS.escape(userId)}"]`);
  if (!card) {
    return;
  }

  const payload = {
    id: userId,
    label: card.querySelector('[data-access-field="label"]')?.value.trim() || "",
    password: card.querySelector('[data-access-field="password"]')?.value || "",
    expiresAt: card.querySelector('[data-access-field="expiresAt"]')?.value.trim() || "",
    notes: card.querySelector('[data-access-field="notes"]')?.value.trim() || "",
    active: Boolean(card.querySelector('[data-access-field="active"]')?.checked),
    scopes: card.querySelector('[data-access-field="lymington"]')?.checked ? ["lymington"] : []
  };

  els.accessUserStatus.innerHTML = detail("Report logins", "Saving login changes...");
  const response = await fetch("/api/access-users/update", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    els.accessUserStatus.innerHTML = detail("Report logins", body.error || "Could not save login changes.");
    return;
  }

  state.accessUsers = body.users || [];
  renderAccessUsersAdmin();
  els.accessUserStatus.innerHTML = detail("Report logins", "Login updated.");
}

async function deleteAccessUser(userId) {
  if (!window.confirm("Delete this report login?")) {
    return;
  }

  els.accessUserStatus.innerHTML = detail("Report logins", "Deleting login...");
  const response = await fetch("/api/access-users/delete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: userId })
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    els.accessUserStatus.innerHTML = detail("Report logins", body.error || "Could not delete the report login.");
    return;
  }

  state.accessUsers = body.users || [];
  renderAccessUsersAdmin();
  els.accessUserStatus.innerHTML = detail("Report logins", "Login deleted.");
}

async function signOut() {
  await fetch("/api/site-auth/logout", { method: "POST" }).catch(() => null);
  window.localStorage.removeItem("fsm-admin-mode");
  window.location.href = "/login";
}

function datetimeLocalValue(value) {
  if (!value) {
    return "";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  const pad = (part) => String(part).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function capitalise(value) {
  const text = String(value || "");
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function fillSelect(select, options, value) {
  select.innerHTML = options.map((option) => {
    const [id, label, disabled = false] = option;
    return `<option value="${escapeAttr(id)}"${disabled ? " disabled" : ""}>${escapeHtml(label)}</option>`;
  }).join("");

  const optionExists = options.some(([id, , disabled = false]) => id === value && !disabled);
  select.value = optionExists ? value : (options.find(([, , disabled = false]) => !disabled)?.[0] || value);
}

function metric(label, value, subtext) {
  return `<article class="card"><p class="muted">${escapeHtml(label)}</p><h3>${escapeHtml(value)}</h3><p>${escapeHtml(subtext)}</p></article>`;
}

function detail(title, copy) {
  return `<div class="detail-item"><strong>${escapeHtml(title)}</strong><p>${escapeHtml(copy)}</p></div>`;
}

function assetCard(title, copy) {
  return `<article class="card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(copy)}</p></article>`;
}

function sectionInsightCard({ eyebrow, title, summary, body }) {
  return `
    <button
      class="section-insight-card"
      type="button"
      data-section-insight="true"
      data-section-insight-eyebrow="${escapeAttr(eyebrow)}"
      data-section-insight-title="${escapeAttr(title)}"
      data-section-insight-summary="${escapeAttr(summary)}"
      data-section-insight-body="${escapeAttr(body)}"
    >
      <span class="section-insight-card__eyebrow">${escapeHtml(eyebrow)}</span>
      <strong class="section-insight-card__title">${escapeHtml(title)}</strong>
      <span class="section-insight-card__summary">${escapeHtml(summary)}</span>
      <span class="section-insight-card__action">Open detail</span>
    </button>
  `;
}

function openSectionInsightOverlay(eyebrow, title, summary, body, allowHtml = false) {
  els.sectionInsightOverlayEyebrow.textContent = eyebrow;
  els.sectionInsightOverlayTitle.textContent = title;
  els.sectionInsightOverlaySummary.textContent = summary;
  els.sectionInsightOverlayBody.innerHTML = allowHtml ? body : `<p>${escapeHtml(body)}</p>`;
  els.sectionInsightOverlay.classList.remove("hidden");
  els.sectionInsightOverlay.setAttribute("aria-hidden", "false");
}

function closeSectionInsightOverlay() {
  els.sectionInsightOverlay.classList.add("hidden");
  els.sectionInsightOverlay.setAttribute("aria-hidden", "true");
}

function openVolumeImageLightbox(eyebrow, title, caption, src, alt, legendItems = [], rotation = 0) {
  if (!src || !els.volumeImageLightbox) {
    return;
  }
  closeVolumeComparePicker();
  state.volumeLightboxMode = "single";
  renderVolumeImageLightboxCompareGrid([]);
  els.volumeImageLightboxEyebrow.textContent = eyebrow;
  els.volumeImageLightboxTitle.textContent = title;
  els.volumeImageLightboxCaption.textContent = caption;
  els.volumeImageLightboxImage.src = src;
  els.volumeImageLightboxImage.alt = alt;
  state.volumeLightboxRotation = rotation;
  renderVolumeImageLightboxLegend(legendItems);
  els.volumeImageLightboxContent?.classList.toggle("has-legend", Boolean(legendItems.length));
  els.volumeImageLightbox.classList.remove("hidden");
  els.volumeImageLightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("volume-lightbox-open");
  setVolumeImageLightboxZoom(1);
  els.volumeImageLightboxViewport.scrollTop = 0;
  els.volumeImageLightboxViewport.scrollLeft = 0;
}

function openVolumeImageLightboxCompare(eyebrow, title, caption, items = []) {
  if (!items.length || !els.volumeImageLightbox) return;
  closeVolumeComparePicker();
  state.volumeLightboxMode = "compare";
  els.volumeImageLightboxEyebrow.textContent = eyebrow;
  els.volumeImageLightboxTitle.textContent = title;
  els.volumeImageLightboxCaption.textContent = caption;
  els.volumeImageLightboxImage.removeAttribute("src");
  els.volumeImageLightboxContent?.classList.remove("has-legend");
  renderVolumeImageLightboxLegend([]);
  renderVolumeImageLightboxCompareGrid(items);
  els.volumeImageLightbox.classList.remove("hidden");
  els.volumeImageLightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("volume-lightbox-open");
}

function closeVolumeImageLightbox() {
  if (!els.volumeImageLightbox) {
    return;
  }
  els.volumeImageLightbox.classList.add("hidden");
  els.volumeImageLightbox.setAttribute("aria-hidden", "true");
  els.volumeImageLightboxImage.removeAttribute("src");
  renderVolumeImageLightboxCompareGrid([]);
  state.volumeLightboxMode = "single";
  renderVolumeImageLightboxLegend([]);
  els.volumeImageLightboxContent?.classList.remove("has-legend");
  document.body.classList.remove("volume-lightbox-open");
  state.volumeLightboxZoom = 1;
  state.volumeLightboxRotation = 0;
}

function setVolumeImageLightboxZoom(value) {
  const nextZoom = clamp(value, 1, 4);
  state.volumeLightboxZoom = nextZoom;
  if (!els.volumeImageLightboxImage) {
    return;
  }
  els.volumeImageLightboxImage.style.width = "100%";
  els.volumeImageLightboxImage.style.maxWidth = "100%";
  els.volumeImageLightboxImage.style.maxHeight = "100%";
  els.volumeImageLightboxImage.style.transform = `${state.volumeLightboxRotation ? `rotate(${state.volumeLightboxRotation}deg) ` : ""}scale(${nextZoom})`.trim();
  els.volumeImageLightboxImage.style.transformOrigin = "center center";
}

function renderVolumeImageLightboxLegend(items = []) {
  if (!els.volumeImageLightboxLegend) {
    return;
  }
  if (!items.length) {
    els.volumeImageLightboxLegend.classList.add("is-hidden");
    els.volumeImageLightboxLegend.innerHTML = "";
    return;
  }
  els.volumeImageLightboxLegend.classList.remove("is-hidden");
  els.volumeImageLightboxLegend.innerHTML = `
    <div class="volume-image-lightbox__legend-head">
      <p class="eyebrow">Map Legend</p>
      <h4>Trend classes</h4>
    </div>
    <div class="volume-image-lightbox__legend-list">
      ${items.map((item) => `
        <article class="volume-image-lightbox__legend-item">
          <div class="volume-image-lightbox__legend-title">
            <span class="volume-trend-swatch" style="background:${escapeAttr(item.color)};"></span>
            <strong>${escapeHtml(item.label)}</strong>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

function fixed(value, digits) {
  return Number(value).toFixed(digits);
}

function byId(id) {
  return document.getElementById(id);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}
