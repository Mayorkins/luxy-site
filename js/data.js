/* ============================================================
   LUXY — data.js
   Demo catalogue shaped exactly like a future Supabase schema:
   products / product_variants / collections / journal_articles
   — swap these arrays for table reads later, nothing else changes.
   ============================================================ */
export const MONEY = n => '$' + n.toLocaleString('en-US');
export const bySlug = (arr, s) => arr.find(x => x.slug === s);

export const CATEGORIES = [
  { slug:'women',       name:'WOMEN',       img:'cat-women',       cap:'Coats · Dresses · Tailoring' },
  { slug:'men',         name:'MEN',         img:'cat-men',         cap:'Tailoring · Knitwear' },
  { slug:'accessories', name:'ACCESSORIES', img:'cat-accessories', cap:'Bags · Belts · Scarves' },
  { slug:'footwear',    name:'FOOTWEAR',    img:'cat-footwear',    cap:'Boots · Loafers' },
];

export const PRODUCTS = [
  {
    slug:'oversized-wool-coat', name:'OVERSIZED WOOL COAT', cat:'Coats', price:780, compareAt:null,
    img:'p-coat', model:'look-01', collection:'NEW SEASON 26', featured:true, isNew:true,
    colors:[{n:'CHARCOAL',h:'#2E2B28'},{n:'BLACK',h:'#14120F'},{n:'CAMEL',h:'#A98A68'},{n:'IVORY',h:'#EFE9DC'}],
    sizes:['XS','S','M','L','XL'], soldOut:[],
    desc:'An architectural wool silhouette designed with a relaxed shoulder and precise tailoring.',
    material:'80% virgin wool, 20% cashmere. Woven in Biella, Italy.',
    care:'Dry clean only. Store on a wide hanger; rest 48h between wears.',
    fit:'Oversized. Take your usual size for the intended drape.',
  },
  {
    slug:'structured-leather-bag', name:'STRUCTURED LEATHER BAG', cat:'Bags', price:620, compareAt:null,
    img:'p-bag', model:'cat-accessories', collection:'NEW SEASON 26', featured:true, isNew:true,
    colors:[{n:'BLACK',h:'#14120F'},{n:'TAUPE',h:'#8B7463'},{n:'BROWN',h:'#4A352A'}],
    sizes:['ONE SIZE'], soldOut:[],
    desc:'A clean-lined carryall in vegetable-tanned leather with hand-finished edges.',
    material:'Full-grain vegetable-tanned leather. Solid brass fittings, matte finish.',
    care:'Wipe with a dry cloth. Condition twice a year.',
    fit:'28 × 20 × 12 cm. Fits a 13″ laptop.',
  },
  {
    slug:'wide-leg-trousers', name:'WIDE LEG TROUSERS', cat:'Trousers', price:340, compareAt:null,
    img:'p-trousers', model:'look-02', collection:'NEW SEASON 26', featured:true, isNew:true,
    colors:[{n:'TAUPE',h:'#8B7463'},{n:'BLACK',h:'#14120F'},{n:'STONE',h:'#B5B1AA'}],
    sizes:['XS','S','M','L','XL'], soldOut:['XS'],
    desc:'Fluid wool trousers with a long, unbroken line from waist to hem.',
    material:'96% wool, 4% elastane. Half-lined to the knee.',
    care:'Dry clean only. Steam, never iron.',
    fit:'High rise, full leg. Sits at the natural waist.',
  },
  {
    slug:'silk-evening-shirt', name:'SILK EVENING SHIRT', cat:'Shirts', price:290, compareAt:null,
    img:'p-shirt', model:'look-03', collection:'NEW SEASON 26', featured:true, isNew:true,
    colors:[{n:'IVORY',h:'#EFE9DC'},{n:'BLACK',h:'#14120F'},{n:'CLAY',h:'#B08A70'}],
    sizes:['XS','S','M','L','XL'], soldOut:[],
    desc:'Sandwashed silk with a soft collar — light enough to move, sharp enough to stay.',
    material:'100% sandwashed mulberry silk, 19 momme.',
    care:'Hand wash cold or dry clean.',
    fit:'Relaxed. Size down for a closer fit.',
  },
  {
    slug:'minimal-leather-boots', name:'MINIMAL LEATHER BOOTS', cat:'Footwear', price:540, compareAt:null,
    img:'p-boots', model:'look-01', collection:'NEW SEASON 26', featured:true, isNew:true,
    colors:[{n:'BLACK',h:'#14120F'},{n:'BROWN',h:'#4A352A'}],
    sizes:['36','37','38','39','40','41','42','43','44'], soldOut:['36','44'],
    desc:'An unbroken line ankle boot — no laces, no logos, one clean silhouette.',
    material:'Calf leather upper, leather sole with rubber insert. Made in Portugal.',
    care:'Brush after wear. Use shoe trees.',
    fit:'True to size. Half sizes — size up.',
  },
  {
    slug:'cashmere-knit', name:'CASHMERE KNIT', cat:'Knitwear', price:380, compareAt:null,
    img:'p-knit', model:'look-02', collection:'NEW SEASON 26', featured:true, isNew:true,
    colors:[{n:'CREAM',h:'#EFE9DC'},{n:'CHARCOAL',h:'#2E2B28'},{n:'TAUPE',h:'#8B7463'}],
    sizes:['XS','S','M','L','XL'], soldOut:[],
    desc:'Seven-gauge cashmere spun in Inner Mongolia. Weight you feel, bulk you don\'t.',
    material:'100% Grade-A cashmere.',
    care:'Hand wash cold, dry flat. Pilling is natural; comb gently.',
    fit:'Relaxed crew. True to size.',
  },
  {
    slug:'structured-blazer', name:'STRUCTURED BLAZER', cat:'Tailoring', price:560, compareAt:null,
    img:'p-blazer', model:'look-04', collection:'ARCHIVE 25', featured:false, isNew:false,
    colors:[{n:'CHARCOAL',h:'#2E2B28'},{n:'BLACK',h:'#14120F'}],
    sizes:['XS','S','M','L','XL'], soldOut:[],
    desc:'Soft-shouldered tailoring cut from high-twist wool that refuses to crease.',
    material:'100% high-twist wool. Canvas constructed, half-canvassed chest.',
    care:'Dry clean only.',
    fit:'Contemporary relaxed. Take your usual size.',
  },
  {
    slug:'wool-scarf', name:'WOOL SCARF', cat:'Accessories', price:180, compareAt:null,
    img:'p-scarf', model:'cat-accessories', collection:'NEW SEASON 26', featured:false, isNew:true,
    colors:[{n:'TAUPE',h:'#8B7463'},{n:'CREAM',h:'#EFE9DC'},{n:'CHARCOAL',h:'#2E2B28'}],
    sizes:['ONE SIZE'], soldOut:[],
    desc:'Brushed lambswool, generously proportioned for two full wraps.',
    material:'100% brushed lambswool. 200 × 45 cm.',
    care:'Dry clean or gentle hand wash.',
    fit:'One size.',
  },
  {
    slug:'minimal-belt', name:'MINIMAL BELT', cat:'Accessories', price:140, compareAt:null,
    img:'p-belt', model:'cat-accessories', collection:'ARCHIVE 25', featured:false, isNew:false,
    colors:[{n:'BLACK',h:'#14120F'},{n:'BROWN',h:'#4A352A'}],
    sizes:['S','M','L'], soldOut:[],
    desc:'A 2cm line of vegetable-tanned leather with a single brushed buckle.',
    material:'Full-grain leather, matte brass buckle.',
    care:'Wipe with a dry cloth.',
    fit:'S 75cm · M 85cm · L 95cm.',
  },
  {
    slug:'column-dress', name:'COLUMN DRESS', cat:'Dresses', price:460, compareAt:null,
    img:'p-dress', model:'cat-women', collection:'NEW SEASON 26', featured:true, isNew:true,
    colors:[{n:'BLACK',h:'#14120F'},{n:'IVORY',h:'#EFE9DC'}],
    sizes:['XS','S','M','L','XL'], soldOut:['XL'],
    desc:'One seam, no noise. A floor-skimming column cut on the bias.',
    material:'Triacetate blend with silk-touch finish. Made in Japan.',
    care:'Dry clean only.',
    fit:'Slim through the body. Size up between sizes.',
  },
  {
    slug:'fluid-trench', name:'FLUID TRENCH', cat:'Coats', price:690, compareAt:null,
    img:'p-trench', model:'look-05', collection:'NEW SEASON 26', featured:true, isNew:true,
    colors:[{n:'SAND',h:'#C4AF94'},{n:'BLACK',h:'#14120F'}],
    sizes:['XS','S','M','L','XL'], soldOut:[],
    desc:'Bonded cotton gabardine with the stiffness left out — it moves like weather.',
    material:'Bonded cotton gabardine, water-resistant finish. Made in England.',
    care:'Dry clean only. Reproof yearly.',
    fit:'Relaxed, belted. True to size.',
  },
];

/* looks — the Autumn Archive + SS26 collection editorial */
export const LOOKS = [
  { n:'01', img:'look-01', title:'THE OPENING', text:'The wool coat over everything — morning light does the rest.',
    items:['oversized-wool-coat','cashmere-knit','wide-leg-trousers','minimal-leather-boots'] },
  { n:'02', img:'look-02', title:'SOFT STRUCTURE', text:'Cashmere tucked sharp. Warmth without a single hard edge.',
    items:['cashmere-knit','wide-leg-trousers','minimal-leather-boots'] },
  { n:'03', img:'look-03', title:'AFTER HOURS', text:'Sandwashed silk and a column line. Evening, kept quiet.',
    items:['silk-evening-shirt','column-dress','structured-leather-bag'] },
  { n:'04', img:'look-04', title:'THE MENSWEAR NOTE', text:'Soft tailoring for the spaces between destinations.',
    items:['structured-blazer','silk-evening-shirt','wide-leg-trousers'] },
  { n:'05', img:'look-05', title:'THE FINALE', text:'A trench that moves like weather. Nothing else required.',
    items:['fluid-trench','minimal-belt','minimal-leather-boots'] },
];

/* shop-the-look hotspots — percentages over look-shop.jpg */
export const HOTSPOTS = [
  { x:50, y:24, slug:'oversized-wool-coat',  tag:'COAT' },
  { x:50, y:52, slug:'wide-leg-trousers',    tag:'TROUSERS' },
  { x:50, y:90, slug:'minimal-leather-boots',tag:'BOOTS' },
  { x:76, y:48, slug:'structured-leather-bag',tag:'BAG' },
];

/* journal */
export const ARTICLES = [
  {
    slug:'new-language-of-minimalism', title:'THE NEW LANGUAGE OF MINIMALISM',
    kicker:'ESSAY', img:'j-minimalism', author:'AMALIE HOLM', date:'August 18, 2026', read:'6 MIN',
    lede:'Minimalism was never about having less. It was about meaning every single thing you kept.',
    pull:'The silhouette is the sentence. Everything else is punctuation.',
    body:[
      'There is a version of quiet that reads as absence, and a version that reads as intent. The difference is precision. A shoulder placed exactly where the body ends. A hem that lands where the step breaks. Nothing added, but more importantly — nothing apologising for being there.',
      'We spent the season removing. Not because restraint is fashionable, but because everything we removed made the remaining lines louder. The coat lost its belt loops and gained a presence. The shirt lost its placket stitching and started to read better from across a room.',
      'This is the correction minimalism needed: not beige silence, but considered weight. Fabrics with memory. Colours that sit one shade off expectation — a cream that leans warm, a black that leans brown in afternoon light.',
      'The wardrobe that results doesn\'t ask for attention. It assumes it. That is the new language — fewer words, better chosen, spoken once.',
    ],
  },
  {
    slug:'the-art-of-tailoring', title:'THE ART OF TAILORING',
    kicker:'CRAFT', img:'j-tailoring', author:'JOSEF LIND', date:'August 4, 2026', read:'8 MIN',
    lede:'Two hundred and twenty steps stand between a bolt of cloth and a finished jacket. We counted.',
    pull:'A suit should make you stand differently without you noticing why.',
    body:[
      'Every LUXY jacket starts on a wooden table in a room that smells of wool and chalk. The cutter works standing, shears moving in long unbroken arcs — a habit from an era when hesitation meant waste.',
      'Canvas is shaped over steam. Lapels are hand-padded, stitch by stitch, so they roll rather than fold. None of this is visible when the jacket is worn. All of it is felt.',
      'We benchmark against one metric: how the garment behaves in year five. A fused blazer looks correct on day one and tired by winter. A canvassed one keeps learning the body that wears it.',
      'This is slow work and we have no plans to make it faster. Precision at this pace is not a limitation; it is the entire point.',
    ],
  },
  {
    slug:'inside-the-studio', title:'INSIDE THE STUDIO',
    kicker:'PROCESS', img:'j-studio', author:'THE STUDIO', date:'July 21, 2026', read:'5 MIN',
    lede:'Copenhagen, 7 a.m. The rails fill up before the coffee is ready.',
    pull:'Nothing goes on the rail that we wouldn\'t wear out of the building.',
    body:[
      'The studio faces north, which means the light never lies. Fabric is judged here at the worst hour, in the flattest light, by people who have touched enough cloth to notice a two-percent difference in cashmere by hand.',
      'Mornings are fittings. Afternoons are arguments — the good kind, over a centimetre of ease or the depth of a collar stand. The dress form in the corner is named after no one and has worn everything before anyone.',
      'A collection enters the room as sketches and leaves as thirty pieces that have each survived at least four rounds of removal. What remains is the season.',
    ],
  },
  {
    slug:'five-silhouettes-for-fall', title:'5 SILHOUETTES FOR FALL',
    kicker:'STYLE NOTES', img:'j-fall', author:'AMALIE HOLM', date:'August 11, 2026', read:'4 MIN',
    lede:'The season in five lines: the long coat, the wide trouser, the column, the trench, the clean boot.',
    pull:'Fall dressing is architecture you can walk in.',
    body:[
      'One: the long coat. Charcoal, unfussy, worn open until the weather insists otherwise.',
      'Two: the wide trouser. Full through the leg, hemmed to break once on a clean boot. It replaces everything denim was doing.',
      'Three: the column dress. Evening shape, daytime attitude, best under outerwear with more volume than itself.',
      'Four: the fluid trench. The transitional answer — belted when you mean it, open when you don\'t.',
      'Five: the minimal boot. No hardware to speak of. The whole look rests on it, literally and otherwise.',
    ],
  },
  {
    slug:'milan-after-dark', title:'MILAN AFTER DARK',
    kicker:'DISPATCH', img:'j-milan', author:'JOSEF LIND', date:'June 30, 2026', read:'5 MIN',
    lede:'Fashion week ends at midnight. The interesting part starts after.',
    pull:'At night the city dresses the way it actually wants to.',
    body:[
      'The shows are choreography. The streets after them are the research. We spent four evenings between Brera and the Navigli watching how people wear things when no camera is expected.',
      'Coats thrown over shoulders rather than worn. Silk at 2 a.m. in places silk has no business surviving. Black on black that only works because of the lamplight and the wet stone.',
      'The new collection \'s evening pieces were sketched from this. Not from the runway — from the walk home after it.',
    ],
  },
  {
    slug:'the-making-of-a-collection', title:'THE MAKING OF A COLLECTION',
    kicker:'PROCESS', img:'about-atelier', author:'THE STUDIO', date:'May 26, 2026', read:'7 MIN',
    lede:'From first sketch to final fitting: eleven months, four edits, thirty survivors.',
    pull:'A collection is finished not when nothing can be added, but when nothing can be removed.',
    body:[
      'Season two began, as every season does, with more ideas than we could use and one rule: nothing survives on sympathy.',
      'Sketch round one produced eighty-six looks. Edit one — ruthless, unsentimental — left forty. Prototype fittings removed another twelve on the grounds that they didn\'t move well enough to deserve the fabric.',
      'The final thirty went through fabric matching, construction review, and the studio\'s oldest test: the rail. Two weeks hanging in the middle of the room. Anything we stopped noticing was cut.',
      'What you see in the collection is what survived. The archive doesn\'t mourn the rest.',
    ],
  },
];

/* popular searches */
export const SUGGESTED = ['WOOL COAT','BLACK DRESS','LEATHER BAG','NEW ARRIVALS','CASHMERE','TRENCH'];

/* nav audience buckets (shop.html?for=women|men) */
export const FOR = {
  women: ['oversized-wool-coat','column-dress','silk-evening-shirt','wide-leg-trousers','cashmere-knit','minimal-leather-boots','structured-leather-bag','wool-scarf','fluid-trench'],
  men:   ['structured-blazer','wide-leg-trousers','silk-evening-shirt','cashmere-knit','minimal-leather-boots','minimal-belt','oversized-wool-coat'],
};

/* storage keys — prefixed so other portfolio sites never collide */
export const K = { bag:'luxy-bag', wish:'luxy-wish', recent:'luxy-recent', orders:'luxy-orders' };
