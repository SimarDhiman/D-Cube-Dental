// PLACEHOLDER blog content. Replace bodies with real articles — thin or
// duplicated health content actively hurts local search rankings.
// `body` is an array of paragraphs; `headings` interleave via the `h` key.

export const posts = [
  {
    slug: 'how-much-do-dental-implants-cost',
    title: 'What Dental Implants Actually Cost — And What Drives the Price',
    excerpt:
      'Why quotes for the "same" implant vary so widely, and the four factors that genuinely change what you pay.',
    date: '2026-07-18',
    author: 'Dr. A. Sharma',
    image: '/images/d1.jpg',
    readingMinutes: 6,
    body: [
      { p: 'The single most common question we are asked is what an implant costs. The honest answer is that the implant fixture itself is rarely the variable — what changes the total is everything around it.' },
      { h: 'The four things that move the price' },
      { p: 'First, whether you need bone grafting. If a tooth has been missing for years, the ridge may have resorbed and needs rebuilding before an implant can be anchored. Second, the material of the final crown — zirconia and layered porcelain differ in both cost and appearance.' },
      { p: 'Third, whether the case is guided. A printed surgical guide adds cost at the planning stage and removes cost later by avoiding misplacement. Fourth, how many implants share the load: four implants retaining a full arch is a fundamentally different quote from a single tooth.' },
      { h: 'Why the cheapest quote is often the most expensive' },
      { p: 'Unbranded implant systems are cheaper up front but can be impossible to service a decade later if the manufacturer has gone. If the abutment for your implant is no longer made, a failed crown means replacing the whole implant. Ask which system is being used and whether components will still be available in fifteen years.' },
      { h: 'What to ask at your consultation' },
      { p: 'Ask for the total written cost including the crown, not just the surgical phase. Ask whether a CBCT scan is included. Ask what happens, and who pays, if the implant fails to integrate. A clinic that answers all three directly is usually the one to trust.' },
    ],
  },
  {
    slug: 'is-a-root-canal-painful',
    title: 'Is a Root Canal Painful? What the Procedure Is Actually Like',
    excerpt:
      'The reputation comes from the infection, not the treatment. Here is what happens in the chair, minute by minute.',
    date: '2026-06-30',
    author: 'Dr. C. Verma',
    image: '/images/d2.jpeg',
    readingMinutes: 5,
    body: [
      { p: 'Root canal treatment has a worse reputation than almost any procedure in medicine, and it is almost entirely undeserved. The pain people remember is the abscess that sent them to the dentist — not the treatment that relieved it.' },
      { h: 'What actually happens' },
      { p: 'The tooth is numbed thoroughly and isolated with a rubber dam. A small access cavity is made through the biting surface. The inflamed pulp tissue is removed, the canals are shaped with fine rotary files, and irrigant solutions disinfect the space that instruments cannot physically reach.' },
      { p: 'An apex locator tells us precisely where the root ends, so the filling material stops exactly at the right point. The canals are then sealed and the access cavity closed.' },
      { h: 'Afterwards' },
      { p: 'Expect the tooth to feel tender to bite on for two to four days as the ligament around the root settles. Ordinary painkillers are enough for almost everyone. Severe pain after treatment is not normal — call us rather than waiting it out.' },
      { h: 'Why the crown matters' },
      { p: 'A treated back tooth has lost its internal structure and its blood supply. Without a crown, the long-term fracture rate is high, and a tooth that splits below the gumline usually cannot be saved. The crown is not an upsell; it is the part that makes the root canal worth doing.' },
    ],
  },
  {
    slug: 'clear-aligners-vs-braces',
    title: 'Clear Aligners vs Braces: Choosing Honestly',
    excerpt:
      'Aligners are not better than braces. They are better for some cases. Here is how to tell which one you are.',
    date: '2026-06-12',
    author: 'Dr. B. Kaur',
    image: '/images/d3.jpg',
    readingMinutes: 7,
    body: [
      { p: 'Almost every adult who walks in asking about straightening their teeth opens with "can I do it with the invisible ones?" Often the answer is yes. Sometimes it is no, and being told so plainly saves a great deal of money and time.' },
      { h: 'Where aligners win' },
      { p: 'Mild to moderate crowding, spacing, and relapse after childhood braces are all ideal aligner cases. Being removable, they also suit anyone with a job that involves speaking publicly, and they make cleaning far easier than fixed brackets.' },
      { h: 'Where fixed braces still win' },
      { p: 'Large rotations of round teeth, significant vertical movement, closing large extraction spaces, and any case requiring precise control of root position. Braces apply force through a bracket bonded rigidly to the tooth, which gives control an aligner tray cannot match.' },
      { h: 'The factor nobody mentions' },
      { p: 'Aligners only work while they are in your mouth. Twenty to twenty-two hours a day, every day, for a year or more. Patients who know they will not manage that are better served by braces, which work whether you are disciplined or not.' },
    ],
  },
];

export function getPost(slug) {
  return posts.find((p) => p.slug === slug) || null;
}
