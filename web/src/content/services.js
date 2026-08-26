// Every service page is generated from this list via /services/[slug].
// Add an entry here and the nav dropdown, services index, homepage grid
// and sitemap all pick it up automatically.

export const services = [
  {
    slug: 'dental-implants',
    title: 'Dental Implants',
    short: 'Permanent, natural-looking replacements for missing teeth.',
    image: '/images/d1.jpg',
    featured: true,
    duration: '2 – 5 visits',
    intro:
      'A dental implant is a titanium root placed into the jawbone to support a crown that looks, feels and functions like a natural tooth. Guided by detailed X-ray imaging, we place implants with precision so the final tooth sits exactly where it should.',
    benefits: [
      'Preserves jawbone that otherwise shrinks after tooth loss',
      'No grinding down of the healthy teeth on either side',
      'Chew and speak without the movement of a denture',
      'Designed to last decades with routine care',
    ],
    steps: [
      { title: 'Assessment & X-ray', body: 'A digital X-ray and OPG map bone volume and the position of nerves and sinuses before anything is planned.' },
      { title: 'Guided placement', body: 'The implant is placed under local anaesthetic using a surgical guide printed from your scan. Most patients return to work the next day.' },
      { title: 'Healing & integration', body: 'Bone fuses to the implant over 3 – 4 months. A temporary tooth keeps the gap filled meanwhile.' },
      { title: 'Final crown', body: 'A porcelain crown is shade-matched to your neighbouring teeth and fitted permanently.' },
    ],
    faqs: [
      { q: 'Is the procedure painful?', a: 'The placement itself is done under local anaesthetic and most patients report less discomfort than an extraction. Mild soreness for two to three days is normal.' },
      { q: 'Am I a candidate if I have been missing a tooth for years?', a: 'Often yes. Where bone has resorbed we can rebuild it with a graft or use shorter implants. The X-ray assessment tells us definitively.' },
      { q: 'How long do implants last?', a: 'With good hygiene and regular checkups, implants routinely last 20+ years. The crown on top may need replacing sooner.' },
    ],
  },
  {
    slug: 'root-canal-treatment',
    title: 'Root Canal Treatment',
    short: 'Save an infected tooth instead of losing it — usually in a single sitting.',
    image: '/images/d2.jpeg',
    featured: true,
    duration: '1 – 2 visits',
    intro:
      'When decay or trauma reaches the nerve, a root canal removes the infected pulp, disinfects the canal system and seals it. Using rotary instruments and an apex locator, most straightforward cases are completed comfortably in one appointment.',
    benefits: [
      'Ends the pain of an infected nerve',
      'Keeps your natural tooth root in place',
      'Single-sitting treatment for most uncomplicated cases',
      'Rotary instrumentation means less time in the chair',
    ],
    steps: [
      { title: 'Diagnosis', body: 'A radiograph confirms the extent of infection and the canal anatomy.' },
      { title: 'Cleaning & shaping', body: 'The pulp chamber is opened under anaesthetic and canals are cleaned with rotary files and irrigants.' },
      { title: 'Sealing', body: 'Canals are filled with a biocompatible material and the access cavity is closed.' },
      { title: 'Crown', body: 'A treated tooth is brittle, so we cap it with a crown to protect it against fracture.' },
    ],
    faqs: [
      { q: 'Does a root canal hurt?', a: 'The tooth is fully numbed, so the procedure itself is comfortable. The pain people associate with root canals is the infection beforehand.' },
      { q: 'Do I really need a crown afterwards?', a: 'For back teeth, yes — they take heavy chewing load and an uncrowned treated tooth can split. Front teeth are sometimes an exception.' },
    ],
  },
  {
    slug: 'clear-aligners',
    title: 'Clear Aligners',
    short: 'Straighten your teeth with removable, nearly invisible trays.',
    image: '/images/d3.jpg',
    featured: true,
    duration: '6 – 18 months',
    intro:
      'Clear aligners move teeth using a series of custom trays, each worn for one to two weeks. They are removable for eating and brushing, and virtually unnoticeable in conversation — which is why most adults choose them over fixed braces.',
    benefits: [
      'Nearly invisible — no metal brackets or wires',
      'Removable for meals, brushing and photographs',
      'Digital preview of your finished smile before you start',
      'Typically fewer clinic visits than fixed braces',
    ],
    steps: [
      { title: 'Digital scan', body: 'An intraoral scanner captures your bite in a few minutes — no impression trays.' },
      { title: 'Treatment simulation', body: 'You see a tooth-by-tooth animation of the planned movement and approve it before manufacture.' },
      { title: 'Wear your trays', body: 'Each set is worn 20 – 22 hours a day. We review progress every 6 – 8 weeks.' },
      { title: 'Retention', body: 'A retainer holds the result. Teeth drift for life, so retention is permanent.' },
    ],
    faqs: [
      { q: 'Will they affect my speech?', a: 'A slight lisp is common for the first two or three days and then disappears as your tongue adapts.' },
      { q: 'Can aligners fix any case?', a: 'They handle most crowding, spacing and mild bite issues. Severe skeletal discrepancies may still need fixed braces or surgery — we will tell you honestly at the consultation.' },
    ],
  },
  {
    slug: 'smile-makeover',
    title: 'Smile Makeover',
    short: 'Customised porcelain veneers, whitening and reshaping, planned as one design.',
    image: '/images/d4.webp',
    featured: true,
    duration: '2 – 4 visits',
    intro:
      'A smile makeover treats your smile as a single design rather than a set of separate repairs. We combine veneers, whitening, gum contouring and edge reshaping to a plan you approve on screen — and preview in your own mouth — before any enamel is touched.',
    benefits: [
      'Digital smile design previewed before treatment begins',
      'Trial smile fitted in your mouth so you see the result first',
      'Minimal-prep veneers conserve natural enamel',
      'Shade and shape matched to your face, not a catalogue',
    ],
    steps: [
      { title: 'Smile analysis', body: 'Photographs and a scan are used to design proportions that suit your face and lip line.' },
      { title: 'Trial smile', body: 'A temporary mock-up is placed over your teeth so you can see and approve the shape.' },
      { title: 'Preparation', body: 'Minimal enamel is reduced and final impressions are taken.' },
      { title: 'Bonding', body: 'Porcelain veneers are bonded and polished. The result is checked in natural light.' },
    ],
    faqs: [
      { q: 'Do veneers damage my teeth?', a: 'Modern minimal-prep veneers remove a fraction of a millimetre of enamel. In some cases no preparation is needed at all.' },
      { q: 'How long do they last?', a: 'Well-maintained porcelain veneers commonly last 10 – 15 years. Avoid using your front teeth to open things.' },
    ],
  },
  {
    slug: 'kids-dentistry',
    title: 'Kids Dentistry',
    short: 'Gentle, unhurried care that builds a child’s confidence with the dentist.',
    image: '/images/d5.jpeg',
    featured: true,
    duration: '30 – 45 min visits',
    intro:
      'Children are not small adults. Our paediatric appointments are longer, quieter and paced to the child — with tell-show-do explanations, preventive sealants and fluoride, and treatment only when it genuinely helps.',
    benefits: [
      'Tell-show-do approach that removes fear',
      'Sealants and fluoride to prevent cavities forming',
      'Space maintainers when a baby tooth is lost early',
      'Habit counselling for thumb-sucking and mouth breathing',
    ],
    steps: [
      { title: 'Meet-and-greet visit', body: 'The first appointment is often just a ride in the chair and a count of the teeth. No treatment.' },
      { title: 'Prevention', body: 'Cleaning, fluoride varnish and sealants on the biting surfaces of new molars.' },
      { title: 'Treatment if needed', body: 'Fillings or pulpectomy done in short sessions with plenty of breaks.' },
      { title: 'Growth monitoring', body: 'We track how the adult teeth are erupting and flag orthodontic needs early.' },
    ],
    faqs: [
      { q: 'When should my child first see a dentist?', a: 'By their first birthday, or within six months of the first tooth appearing. Early visits are about familiarity, not treatment.' },
      { q: 'Do cavities in baby teeth matter?', a: 'Yes. They cause pain, can infect the developing adult tooth underneath, and early loss crowds the permanent teeth.' },
    ],
  },
  {
    slug: 'full-mouth-rehabilitation',
    title: 'Full Mouth Rehabilitation',
    short: 'Rebuilding worn, broken or missing teeth across both arches.',
    image: '/images/d6.webp',
    featured: true,
    duration: '3 – 9 months',
    intro:
      'Where years of wear, grinding or tooth loss have collapsed the bite, individual fillings are not enough. Full mouth rehabilitation restores the height of the bite, the function of the joints and the appearance of the smile as one coordinated plan.',
    benefits: [
      'Restores comfortable chewing across both arches',
      'Relieves jaw joint strain caused by a collapsed bite',
      'Combines implants, crowns and onlays in one plan',
      'Sequenced in phases so cost and time are predictable',
    ],
    steps: [
      { title: 'Full records', body: 'Scans, photographs, bite registration and joint assessment.' },
      { title: 'Plan & preview', body: 'The rebuilt bite is designed digitally and trialled in temporary material.' },
      { title: 'Phased treatment', body: 'Work proceeds quadrant by quadrant so you always have teeth to chew with.' },
      { title: 'Final restorations', body: 'Definitive crowns, bridges or implant-supported teeth are fitted and the bite is refined.' },
    ],
    faqs: [
      { q: 'Will I be without teeth at any point?', a: 'No. Temporaries are in place throughout so you leave every appointment with a full smile.' },
      { q: 'Can this be done in stages to spread the cost?', a: 'Yes — we plan in quadrants and agree the sequence with you up front.' },
    ],
  },
  {
    slug: 'braces-orthodontics',
    title: 'Braces & Orthodontics',
    short: 'Metal, ceramic and lingual braces for children, teens and adults.',
    image: '/images/d7.jpeg',
    duration: '12 – 24 months',
    intro:
      'Fixed braces remain the most versatile way to correct crowding, gaps and bite problems. We offer conventional metal, tooth-coloured ceramic and lingual (behind-the-teeth) options, chosen to fit both the complexity of the case and how visible you want treatment to be.',
    benefits: [
      'Handles complex cases aligners cannot',
      'Ceramic and lingual options for discreet treatment',
      'Corrects bite, not just appearance',
      'Suitable from late childhood through adulthood',
    ],
    steps: [
      { title: 'Records & diagnosis', body: 'OPG, cephalogram and study models establish the skeletal pattern.' },
      { title: 'Bonding', body: 'Brackets are bonded and the first archwire placed. Around 90 minutes.' },
      { title: 'Adjustments', body: 'Wires are progressed every 4 – 6 weeks as teeth move into position.' },
      { title: 'Debond & retain', body: 'Braces are removed and a bonded or removable retainer holds the result.' },
    ],
    faqs: [
      { q: 'Am I too old for braces?', a: 'No. Teeth move at any age provided the gums and bone are healthy. A significant share of our orthodontic patients are adults.' },
      { q: 'Do braces hurt?', a: 'Teeth feel tender for two to three days after bonding and after each adjustment. Regular painkillers handle it comfortably.' },
    ],
  },
  {
    slug: 'teeth-whitening-cleaning',
    title: 'Teeth Whitening & Cleaning',
    short: 'Atraumatic scaling, polishing and professional whitening.',
    image: '/images/d8.jpeg',
    duration: '45 – 60 min',
    intro:
      'Professional cleaning removes the hardened plaque that brushing cannot reach, and is the single most effective thing you can do for long-term gum health. Whitening then lifts intrinsic stain safely, under supervision, without the enamel damage over-the-counter kits can cause.',
    benefits: [
      'Ultrasonic scaling that is gentle on enamel and roots',
      'Removes the tartar that drives gum disease',
      'Supervised whitening with desensitising protection',
      'Visible shade improvement in a single appointment',
    ],
    steps: [
      { title: 'Gum assessment', body: 'Pocket depths are checked to see whether simple scaling or deeper cleaning is needed.' },
      { title: 'Ultrasonic scaling', body: 'Tartar is removed above and just below the gumline.' },
      { title: 'Polish', body: 'Surface stain from tea, coffee and tobacco is polished away.' },
      { title: 'Whitening (optional)', body: 'In-chair whitening gel is applied with the gums isolated and protected.' },
    ],
    faqs: [
      { q: 'Does scaling loosen teeth or create gaps?', a: 'No. Tartar was holding space and hiding existing gum recession. Removing it is what allows the gums to heal and tighten.' },
      { q: 'How long does whitening last?', a: 'Typically one to two years, depending on how much tea, coffee, red wine and tobacco you consume.' },
    ],
  },
  {
    slug: 'jaw-correction',
    title: 'Jaw Correction',
    short: 'Orthognathic assessment and treatment for skeletal bite problems.',
    image: '/images/d1.jpg',
    duration: 'Assessment-led',
    intro:
      'Some bite problems come from the position of the jaws themselves rather than the teeth. Where an underbite, open bite or marked asymmetry has a skeletal cause, we plan combined orthodontic and surgical correction with a maxillofacial team.',
    benefits: [
      'Addresses the skeletal cause, not just tooth position',
      'Detailed imaging and planning of the surgical movement before theatre',
      'Improves chewing, breathing and facial balance',
      'Coordinated orthodontic and surgical timeline',
    ],
    steps: [
      { title: 'Skeletal analysis', body: 'Radiographic and cephalometric tracing quantify the discrepancy.' },
      { title: 'Pre-surgical orthodontics', body: 'Braces align each arch to fit together after the jaws are repositioned.' },
      { title: 'Surgery', body: 'The maxillofacial surgeon repositions the jaw to the digital plan.' },
      { title: 'Finishing', body: 'Orthodontics settles the final bite, followed by retention.' },
    ],
    faqs: [
      { q: 'Is surgery always necessary?', a: 'No. Mild discrepancies can be camouflaged orthodontically. Surgery is reserved for cases where the skeletal difference is too large to disguise.' },
    ],
  },
  {
    slug: 'oral-care-for-elderly',
    title: 'Oral Care for Elderly',
    short: 'Dentures, implant-retained teeth and dry-mouth care for older patients.',
    image: '/images/d2.jpeg',
    duration: 'Varies',
    intro:
      'Older patients face a specific set of problems: dry mouth from medication, root decay, worn restorations and loose dentures. We work at an unhurried pace, coordinate with your physician where needed, and prioritise comfort and the ability to eat well.',
    benefits: [
      'Implant-retained dentures that do not slip',
      'Management of medication-induced dry mouth',
      'Root-surface decay prevention with high-fluoride care',
      'Longer, unhurried appointments with step-free access',
    ],
    steps: [
      { title: 'Medical review', body: 'We review medication and medical history before planning anything.' },
      { title: 'Stabilise', body: 'Active decay and gum infection are treated first.' },
      { title: 'Restore function', body: 'Dentures relined or replaced, or implants placed to retain them.' },
      { title: 'Maintenance', body: 'Short recall intervals keep small problems from becoming big ones.' },
    ],
    faqs: [
      { q: 'My denture keeps slipping. Is there an alternative?', a: 'Two to four implants can retain a denture so it clips firmly into place. It remains removable for cleaning but does not move while eating.' },
    ],
  },
  {
    slug: 'digital-x-ray',
    title: 'Digital X-Ray & OPG Imaging',
    short: 'In-house digital X-ray — no referral, no second trip.',
    image: '/images/d3.jpg',
    duration: '10 min',
    intro:
      'Digital X-ray produces detailed images of your teeth, jawbone and surrounding structures at a low radiation dose. Having it in-house means implant planning, impacted-tooth assessment and root canal anatomy can all be resolved during your visit.',
    benefits: [
      'Detailed view of bone, teeth and surrounding anatomy',
      'Low radiation dose with digital sensors',
      'Scan and report in the same appointment',
      'Digital copy provided for your records',
    ],
    steps: [
      { title: 'Positioning', body: 'You sit comfortably while the X-ray is taken in seconds.' },
      { title: 'Image capture', body: 'The digital image is available on screen immediately.' },
      { title: 'Review', body: 'We walk you through the findings on screen in the same visit.' },
    ],
    faqs: [
      { q: 'Can I get an X-ray without being a patient here?', a: 'Yes — we accept referrals for X-ray and OPG imaging from other practices.' },
    ],
  },
  {
    slug: 'tooth-jewellery',
    title: 'Tooth Jewellery',
    short: 'A small crystal bonded to the enamel — reversible, painless, no drilling.',
    image: '/images/d4.webp',
    duration: '20 min',
    intro:
      'Tooth jewellery is a crystal or small gem bonded to the front surface of a tooth with the same adhesive used for orthodontic brackets. Nothing is drilled and no enamel is removed, so it can be taken off at any time with no lasting trace.',
    benefits: [
      'No drilling and no anaesthetic',
      'Completely reversible',
      'Fitted in a single short appointment',
      'Range of crystal colours and sizes',
    ],
    steps: [
      { title: 'Choose', body: 'Pick the stone and position.' },
      { title: 'Prepare', body: 'The enamel surface is cleaned and conditioned.' },
      { title: 'Bond', body: 'The crystal is bonded and light-cured. Done in about twenty minutes.' },
    ],
    faqs: [
      { q: 'How long does it stay on?', a: 'Typically six months to two years. It can be re-bonded if it comes loose.' },
      { q: 'Will it damage the tooth?', a: 'No. The adhesive bonds to enamel and is removed with a polish, leaving the surface intact.' },
    ],
  },
];

export const featuredServices = services.filter((s) => s.featured);

export function getService(slug) {
  return services.find((s) => s.slug === slug) || null;
}
