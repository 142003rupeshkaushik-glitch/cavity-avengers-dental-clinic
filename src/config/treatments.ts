import { showDrafts } from "./site";

/**
 * Treatment pages.
 *
 * These are the treatments a general dental clinic typically offers. They are
 * published at the site owner's request; each page tells patients to confirm
 * availability with the clinic. If the clinic does NOT offer a treatment, set
 * its `status` to "draft": the page then returns 404 and disappears from the
 * menus, sitemap, form options and structured data.
 *
 * Copy here is general patient information. It must not promise outcomes,
 * quote prices, or claim equipment the clinic has not confirmed.
 */

export type TreatmentStatus = "draft" | "published";
export type ArtVariant =
  | "implant"
  | "canal"
  | "clean"
  | "whiten"
  | "align"
  | "smile"
  | "crown"
  | "kids"
  | "extract";

export type CategoryId = "general" | "restorative" | "replacement" | "gums-surgery" | "cosmetic" | "orthodontics";

export const categories: { id: CategoryId; name: string; blurb: string }[] = [
  { id: "general", name: "General and preventive care", blurb: "Check-ups, cleaning and care for children: the everyday dentistry that stops small problems growing." },
  { id: "restorative", name: "Repairing damaged teeth", blurb: "Treatments that save and strengthen teeth affected by decay, cracks or infection." },
  { id: "replacement", name: "Replacing missing teeth", blurb: "Fixed and removable options to restore your bite and smile after tooth loss." },
  { id: "gums-surgery", name: "Gum care and oral surgery", blurb: "Treating gum disease and removing teeth that can’t be saved or are causing trouble." },
  { id: "cosmetic", name: "Cosmetic dentistry", blurb: "Improving the colour, shape and balance of your smile." },
  { id: "orthodontics", name: "Straightening teeth", blurb: "Braces and clear aligners for crowded, gapped or misaligned teeth." },
];

export type Treatment = {
  slug: string;
  name: string;
  status: TreatmentStatus;
  /** Why it is (or isn't) confirmed — internal only, never rendered. */
  evidence: string;
  art: ArtVariant;
  category: CategoryId;
  /** Shown on the homepage treatment section. */
  featured?: boolean;
  /** Licensed stock photo (see docs/ASSET-MANIFEST.md). Representative, not the clinic. */
  image: { src: string; alt: string; position?: string };
  /** Typical number of visits, stated generally. */
  visits: string;
  /** What usually affects the cost. Never prices. */
  costFactors: string[];
  short: string;
  /** Local search phrase used in titles once published. */
  localTitle: string;
  metaDescription: string;
  intro: string;
  whenConsidered: string[];
  /** A real sequence, so it is rendered as numbered steps. */
  process: { title: string; body: string }[];
  aftercare: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const treatments: Treatment[] = [
  {
    slug: "dental-checkup",
    name: "Dental Check-up and Consultation",
    status: "published",
    evidence: "Standard service of any dental clinic. Published at site owner's request.",
    art: "smile",
    category: "general",
    featured: true,
    image: { src: "/images/stock/dental-checkup.webp", alt: "Dentist examining a smiling patient who holds a hand mirror" },
    visits: "A single visit; typically every six months, or as your dentist advises",
    costFactors: ["Whether X-rays are needed", "Whether a cleaning is done at the same visit"],
    short: "A thorough look at your teeth and gums, with clear advice on what, if anything, needs doing.",
    localTitle: "Dental Check-up in Mohan Garden, Uttam Nagar",
    metaDescription:
      "Book a dental check-up and consultation at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar. Find out what happens at a check-up and how often to go.",
    intro:
      "A check-up is where good dental care starts. The dentist examines your teeth, gums and mouth, spots problems while they are small, and explains your options in plain language before anything is done.",
    whenConsidered: [
      "It has been more than six months since your last visit.",
      "You have pain, sensitivity, bleeding gums or a broken tooth.",
      "You want a second opinion or a treatment plan explained.",
      "Before starting cosmetic or orthodontic treatment.",
    ],
    process: [
      { title: "Your concerns and history", body: "You tell the dentist about any problems, medicines and health conditions." },
      { title: "Examination", body: "Teeth, gums, bite, tongue and the soft tissues of the mouth are checked. X-rays may be suggested if something can’t be seen directly." },
      { title: "Findings explained", body: "The dentist shows you what they found and talks through options, timescales and costs." },
      { title: "Plan and next visit", body: "You agree on any treatment and when to come back for your next check-up." },
    ],
    aftercare: [
      "Brush twice a day with fluoride toothpaste and clean between teeth daily.",
      "Cut down on sugary snacks and drinks between meals.",
      "Book your next check-up at the interval your dentist recommends.",
    ],
    faqs: [
      { q: "How often should I have a check-up?", a: "Many people are advised every six months, but the right interval depends on your teeth and gums. Your dentist will recommend one for you." },
      { q: "Do I need an X-ray every time?", a: "No. X-rays are taken only when they are needed to see between teeth, under fillings or around roots." },
    ],
    related: ["teeth-cleaning", "tooth-fillings"],
  },
  {
    slug: "tooth-fillings",
    name: "Tooth-Coloured Fillings",
    status: "published",
    evidence: "Standard service of any dental clinic. Published at site owner's request.",
    art: "crown",
    category: "restorative",
    featured: true,
    image: { src: "/images/stock/tooth-fillings.webp", alt: "Dental curing light being used on a patient’s teeth" },
    visits: "Usually a single visit",
    costFactors: ["The size and number of cavities", "The filling material used"],
    short: "Repairs a cavity or small chip with a filling that matches your tooth colour.",
    localTitle: "Tooth Fillings in Uttam Nagar",
    metaDescription:
      "Tooth-coloured fillings for cavities and chipped teeth. Learn what to expect and enquire at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar.",
    intro:
      "When decay makes a hole in a tooth, the damaged part is removed and the space is filled. Tooth-coloured composite fillings are bonded to the tooth and shaded to blend in.",
    whenConsidered: [
      "A cavity found at a check-up or on an X-ray.",
      "Sensitivity to sweet, hot or cold food in one tooth.",
      "A small chip or a rough edge on a tooth.",
      "An old filling that is worn, cracked or leaking.",
    ],
    process: [
      { title: "Numbing", body: "The tooth is numbed with local anaesthesia if needed." },
      { title: "Removing decay", body: "The decayed or damaged part of the tooth is gently removed and cleaned." },
      { title: "Filling and setting", body: "Composite material is placed in layers and hardened with a curing light." },
      { title: "Shaping and polishing", body: "The filling is shaped to your bite and polished smooth." },
    ],
    aftercare: [
      "Wait for the numbness to wear off before eating, so you don’t bite your cheek.",
      "Mild sensitivity for a few days is common.",
      "Tell the clinic if your bite feels high or uneven.",
    ],
    faqs: [
      { q: "How long do fillings last?", a: "It varies with the size of the filling, your bite and how well the area is cleaned. Check-ups help catch worn fillings early." },
      { q: "Can a cavity heal on its own?", a: "Very early enamel changes can sometimes be stopped with fluoride and good cleaning, but a cavity that has formed a hole needs treatment." },
    ],
    related: ["root-canal-treatment", "dental-checkup"],
  },
  {
    slug: "dental-bridges",
    name: "Dental Bridges",
    status: "published",
    evidence: "Standard service of most dental clinics. Published at site owner's request.",
    art: "crown",
    category: "replacement",
    image: { src: "/images/stock/dental-bridges.webp", alt: "Dental models showing an implant-supported crown and a row of replacement teeth" },
    visits: "Usually two or three visits",
    costFactors: ["How many teeth the bridge replaces", "The bridge material", "Whether it is supported by teeth or implants"],
    short: "A fixed row of replacement teeth anchored to the teeth on either side of a gap.",
    localTitle: "Dental Bridges in Uttam Nagar",
    metaDescription:
      "How a dental bridge replaces one or more missing teeth. Enquire about bridges at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar.",
    intro:
      "A bridge fills a gap left by one or more missing teeth. Replacement teeth are joined to crowns that sit on the neighbouring teeth (or on implants), and the whole bridge is fixed in place.",
    whenConsidered: [
      "A gap from a lost or extracted tooth.",
      "Neighbouring teeth that already need crowns.",
      "You prefer a fixed option to a removable denture.",
    ],
    process: [
      { title: "Assessment", body: "The dentist checks the teeth either side of the gap and discusses bridge, implant and denture options." },
      { title: "Preparing the support teeth", body: "The neighbouring teeth are shaped under local anaesthesia and an impression or scan is taken." },
      { title: "Temporary bridge", body: "A temporary bridge may protect the teeth while the final one is made." },
      { title: "Fitting", body: "The final bridge is checked for fit, colour and bite, then cemented." },
    ],
    aftercare: [
      "Clean under the bridge daily with floss threaders or interdental brushes.",
      "Keep regular check-ups so the support teeth stay healthy.",
    ],
    faqs: [
      { q: "Bridge or implant: which is better?", a: "Each has advantages. A bridge relies on neighbouring teeth; an implant stands alone. Your dentist can explain which suits your mouth." },
    ],
    related: ["dental-implants", "dental-crowns"],
  },
  {
    slug: "dentures",
    name: "Dentures",
    status: "published",
    evidence: "Standard service of most dental clinics. Published at site owner's request.",
    art: "smile",
    category: "replacement",
    image: { src: "/images/stock/dentures.webp", alt: "Dentist holding a dental model of a full set of teeth" },
    visits: "Several visits over a few weeks",
    costFactors: ["Full or partial denture", "Acrylic or metal-based framework", "Whether implants are used to hold it in place"],
    short: "Removable replacement teeth, partial or complete, made to fit your mouth.",
    localTitle: "Dentures in Uttam Nagar",
    metaDescription:
      "Complete and partial dentures explained: fitting, getting used to them and care. Enquire at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar.",
    intro:
      "Dentures replace missing teeth with a removable appliance. A partial denture fills gaps between your own teeth; a complete denture replaces all the teeth in an upper or lower jaw.",
    whenConsidered: [
      "Several or all teeth are missing.",
      "An existing denture is loose, broken or uncomfortable.",
      "Implants or bridges are not suitable right now.",
    ],
    process: [
      { title: "Examination and impressions", body: "Your mouth is examined and impressions are taken." },
      { title: "Bite and tooth selection", body: "Your bite is recorded and the shape and shade of the teeth are chosen." },
      { title: "Try-in", body: "A trial version lets you and the dentist check appearance and fit before the final denture is made." },
      { title: "Fitting and adjustments", body: "The finished denture is fitted, with follow-up visits to ease any sore spots." },
    ],
    aftercare: [
      "Take dentures out to clean them daily and rinse after meals.",
      "Store them in water or a cleaning solution overnight, unless told otherwise.",
      "Sore spots are common at first; the clinic can adjust the fit.",
    ],
    faqs: [
      { q: "How long does it take to get used to dentures?", a: "Most people adapt to eating and speaking over a few weeks. Starting with soft food and practising speaking aloud helps." },
    ],
    related: ["dental-implants", "dental-bridges"],
  },
  {
    slug: "gum-treatment",
    name: "Gum Disease Treatment",
    status: "published",
    evidence: "Standard service of most dental clinics. Published at site owner's request.",
    art: "clean",
    category: "gums-surgery",
    image: { src: "/images/stock/gum-treatment.webp", alt: "Dentist checking a patient’s gums with a dental probe" },
    visits: "One to several visits, with regular reviews",
    costFactors: ["How advanced the gum disease is", "How many areas of the mouth need deep cleaning"],
    short: "Deep cleaning and care for bleeding, swollen or receding gums.",
    localTitle: "Gum Treatment in Uttam Nagar",
    metaDescription:
      "Bleeding or swollen gums? Learn about gum disease treatment and deep cleaning, and enquire at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar.",
    intro:
      "Gum disease starts when plaque irritates the gums. Caught early (gingivitis) it can usually be reversed; if it progresses (periodontitis) it can loosen teeth, so treatment aims to control it and keep teeth healthy.",
    whenConsidered: [
      "Gums that bleed when brushing or flossing.",
      "Red, swollen or tender gums.",
      "Persistent bad breath or a bad taste.",
      "Gums pulling back or teeth feeling loose.",
    ],
    process: [
      { title: "Gum assessment", body: "The dentist measures the spaces around each tooth and may take X-rays." },
      { title: "Deep cleaning", body: "Plaque and tartar are removed from above and below the gumline, numbing the area if needed." },
      { title: "Home-care routine", body: "You are shown how to clean effectively at home, which is essential for results." },
      { title: "Review", body: "The gums are re-checked after healing, and further treatment planned if needed." },
    ],
    aftercare: [
      "Some tenderness and sensitivity after deep cleaning is normal.",
      "Clean between teeth every day with floss or interdental brushes.",
      "If you smoke, stopping greatly helps the gums heal.",
    ],
    faqs: [
      { q: "Is gum disease linked to general health?", a: "Research has linked gum disease to conditions such as diabetes. Tell your dentist about your medical history so they can plan your care." },
    ],
    related: ["teeth-cleaning", "dental-checkup"],
  },
  {
    slug: "wisdom-tooth-removal",
    name: "Wisdom Tooth Removal",
    status: "published",
    evidence: "Standard service of most dental clinics. Published at site owner's request.",
    art: "extract",
    category: "gums-surgery",
    image: { src: "/images/stock/wisdom-tooth-removal.webp", alt: "Dentist studying dental X-rays on a light box" },
    visits: "Usually one visit, plus a follow-up check",
    costFactors: ["Whether the tooth has come through or is impacted", "How many wisdom teeth are removed", "Whether a referral to an oral surgeon is needed"],
    short: "Removal of wisdom teeth that are painful, infected or don’t have room to come through.",
    localTitle: "Wisdom Tooth Removal in Uttam Nagar",
    metaDescription:
      "When wisdom teeth need removing and how to recover. Enquire about wisdom tooth removal at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar.",
    intro:
      "Wisdom teeth are the last molars to come through, usually in the late teens or twenties. If there isn’t room, they can get stuck (impacted) and cause pain, infection or damage to neighbouring teeth.",
    whenConsidered: [
      "Pain, swelling or a bad taste at the back of the mouth.",
      "Repeated gum infection around a partly erupted tooth.",
      "Decay in the wisdom tooth or the tooth in front of it.",
      "An X-ray showing a problem developing.",
    ],
    process: [
      { title: "X-ray and assessment", body: "An X-ray shows the tooth’s position and its roots, so the dentist can plan the removal or refer you if needed." },
      { title: "Numbing", body: "The area is numbed with local anaesthesia." },
      { title: "Removal", body: "The tooth is removed; sometimes a small cut in the gum or dividing the tooth is needed. Stitches may be placed." },
      { title: "Recovery advice", body: "You get written aftercare instructions and a follow-up plan." },
    ],
    aftercare: [
      "Expect some swelling and stiffness for a few days.",
      "Eat soft food and avoid smoking and straws while it heals.",
      "Contact the clinic if pain gets worse after a few days, or if you have a fever.",
    ],
    faqs: [
      { q: "Do all wisdom teeth need removing?", a: "No. Wisdom teeth that are healthy and in a good position can often be left alone and monitored." },
    ],
    related: ["tooth-extraction", "dental-checkup"],
  },
  {
    slug: "veneers",
    name: "Dental Veneers",
    status: "published",
    evidence: "Common cosmetic service. Published at site owner's request.",
    art: "whiten",
    category: "cosmetic",
    image: { src: "/images/stock/veneers.webp", alt: "Dentist matching a tooth shade guide to a patient’s smile", position: "center 30%" },
    visits: "Usually two or three visits",
    costFactors: ["Composite or porcelain veneers", "How many teeth are treated"],
    short: "Thin shells that cover the front of teeth to change their colour or shape.",
    localTitle: "Dental Veneers in Uttam Nagar",
    metaDescription:
      "Composite and porcelain veneers explained: who they suit and what’s involved. Enquire at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar.",
    intro:
      "Veneers are thin layers of tooth-coloured composite or porcelain bonded to the front of teeth. They can mask discolouration, chips, small gaps or uneven edges.",
    whenConsidered: [
      "Stains that whitening can’t lift.",
      "Chipped, worn or uneven front teeth.",
      "Small gaps between front teeth.",
    ],
    process: [
      { title: "Smile consultation", body: "You discuss the look you want, and the dentist checks your teeth and gums are healthy." },
      { title: "Preparation", body: "A thin layer of enamel may be removed so the veneer sits naturally. Impressions or scans are taken." },
      { title: "Bonding", body: "Veneers are checked for fit and shade, then bonded in place and polished." },
    ],
    aftercare: [
      "Avoid biting hard objects such as pens or ice with veneered teeth.",
      "Keep up regular check-ups and cleaning.",
    ],
    faqs: [
      { q: "Are veneers reversible?", a: "If enamel is removed to fit them, the change is permanent and the teeth will always need a covering. Ask about no-preparation options." },
    ],
    related: ["teeth-whitening", "cosmetic-dentistry"],
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    status: "published",
    evidence: "Not confirmed. Proposed in brief only.",
    art: "implant",
    category: "replacement",
    featured: true,
    image: { src: "/images/stock/dental-implants.webp", alt: "Model of a dental implant supporting a crown, next to natural teeth" },
    visits: "Several visits over a few months, including healing time",
    costFactors: ["How many implants are needed", "Whether bone grafting is required first", "The type of crown, bridge or denture fitted on top"],
    short: "A fixed replacement for a missing tooth, anchored in the jawbone.",
    localTitle: "Dental Implants in Uttam Nagar",
    metaDescription:
      "Learn how dental implants replace missing teeth and enquire about an implant consultation at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar.",
    intro:
      "A dental implant is a small post placed in the jawbone that holds a replacement tooth. Because it is anchored like a natural root, it does not rest on the gums or rely on neighbouring teeth.",
    whenConsidered: [
      "One or more teeth are missing and you want a fixed option.",
      "A removable denture feels loose or uncomfortable.",
      "You would rather not file down healthy teeth for a bridge.",
    ],
    process: [
      { title: "Consultation and planning", body: "The dentist examines your mouth, discusses your health history and checks whether the bone can support an implant, usually with an X-ray or scan." },
      { title: "Placing the implant", body: "The implant post is placed in the jawbone under local anaesthesia." },
      { title: "Healing", body: "The bone is given time to bond with the implant. The dentist will tell you how long this is likely to take in your case." },
      { title: "Fitting the tooth", body: "A crown, bridge or denture is attached to the implant and adjusted for your bite." },
    ],
    aftercare: [
      "Brush and clean between teeth around the implant every day.",
      "Keep regular check-ups so the gums and bone around the implant can be monitored.",
      "Tell your dentist about smoking or conditions like diabetes, which can affect healing.",
    ],
    faqs: [
      { q: "Is everyone suitable for implants?", a: "Not always. Bone volume, gum health and general health all matter. A consultation is the only way to know what is suitable for you." },
      { q: "Does the procedure hurt?", a: "It is carried out under local anaesthesia. Some soreness afterwards is common; your dentist will explain how to manage it." },
    ],
    related: ["dental-bridges", "dentures"],
  },
  {
    slug: "root-canal-treatment",
    name: "Root Canal Treatment",
    status: "published",
    evidence:
      "Possible: a patient review surfaced in search results mentions a root canal at this clinic. Needs owner confirmation.",
    art: "canal",
    category: "restorative",
    featured: true,
    image: { src: "/images/stock/root-canal-treatment.webp", alt: "Dentist using a dental microscope while treating a patient" },
    visits: "Usually one to three visits",
    costFactors: ["Which tooth is treated (back teeth have more canals)", "How complex the infection is", "Whether a crown is needed afterwards"],
    short: "Treats infection inside a tooth so the tooth can be kept.",
    localTitle: "Root Canal Treatment in Uttam Nagar",
    metaDescription:
      "What root canal treatment involves, when it is needed and how to enquire at Cavity Avengers Dental Clinic in Mohan Garden, Uttam Nagar, Delhi.",
    intro:
      "Root canal treatment removes infected or inflamed pulp from inside a tooth, cleans and seals the canals, and lets you keep the natural tooth instead of having it removed.",
    whenConsidered: [
      "Lasting toothache, especially when biting or at night.",
      "Sensitivity to hot or cold that lingers after the trigger is gone.",
      "Swelling or a pimple-like bump on the gum near a tooth.",
      "A deep cavity or crack that has reached the nerve.",
    ],
    process: [
      { title: "Diagnosis", body: "The dentist examines the tooth and takes an X-ray to see the extent of the infection." },
      { title: "Cleaning the canals", body: "Under local anaesthesia, the infected pulp is removed and the canals are cleaned and shaped." },
      { title: "Sealing", body: "The canals are filled and sealed. This may take one visit or several, depending on the tooth." },
      { title: "Restoring the tooth", body: "Many treated teeth, particularly back teeth, are protected with a crown afterwards." },
    ],
    aftercare: [
      "Avoid chewing hard food on the tooth until it is fully restored.",
      "Mild tenderness for a few days is common; contact the clinic if pain or swelling gets worse.",
      "Keep up brushing, flossing and check-ups.",
    ],
    faqs: [
      { q: "Is a root canal painful?", a: "The treatment is done under local anaesthesia and is usually comparable to having a filling. It is often the pain of the infection that people remember." },
      { q: "Can I just have the tooth removed instead?", a: "Sometimes, but keeping your natural tooth is generally preferred. Your dentist can explain the options for your situation." },
    ],
    related: ["dental-crowns", "tooth-extraction"],
  },
  {
    slug: "teeth-cleaning",
    name: "Teeth Cleaning",
    status: "published",
    evidence: "Not confirmed. Proposed in brief only.",
    art: "clean",
    category: "general",
    featured: true,
    image: { src: "/images/stock/teeth-cleaning.webp", alt: "Dentist examining a patient’s teeth with a mirror and probe" },
    visits: "Usually a single visit",
    costFactors: ["The amount of tartar build-up", "Whether deeper cleaning below the gums is needed"],
    short: "Professional removal of plaque and tartar that brushing leaves behind.",
    localTitle: "Teeth Cleaning in Mohan Garden",
    metaDescription:
      "Professional teeth cleaning (scaling and polishing) explained. Enquire about a cleaning appointment at Cavity Avengers Dental Clinic, Mohan Garden.",
    intro:
      "A professional cleaning, also called scaling and polishing, removes hardened tartar and stains from your teeth and along the gumline, where brushing at home cannot reach.",
    whenConsidered: [
      "Gums that bleed when you brush.",
      "Visible tartar or staining on the teeth.",
      "Bad breath that does not go away.",
      "As part of a routine check-up.",
    ],
    process: [
      { title: "Check-up", body: "The dentist looks at your teeth and gums to decide what kind of cleaning you need." },
      { title: "Scaling", body: "Tartar is removed from the tooth surfaces and just below the gumline." },
      { title: "Polishing", body: "Teeth are polished to remove surface stains and leave them smoother, which helps slow new plaque." },
      { title: "Home-care advice", body: "You get advice on brushing, cleaning between teeth and when to come back." },
    ],
    aftercare: [
      "Some sensitivity for a day or two is normal.",
      "Brush twice a day and clean between your teeth daily.",
      "Ask your dentist how often you should have a cleaning.",
    ],
    faqs: [
      { q: "Does scaling damage enamel?", a: "No. Professional scaling removes tartar, not tooth structure." },
      { q: "How often should I get a cleaning?", a: "It depends on your gum health. Your dentist will recommend an interval that suits you." },
    ],
    related: ["gum-treatment", "dental-checkup"],
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    status: "published",
    evidence: "Not confirmed. Proposed in brief only.",
    art: "whiten",
    category: "cosmetic",
    featured: true,
    image: { src: "/images/stock/teeth-whitening.webp", alt: "Dentist holding a tooth shade guide next to a smiling patient’s teeth" },
    visits: "One in-clinic visit, or a few weeks of supervised home use",
    costFactors: ["In-clinic or take-home method", "How many sessions are needed for the shade you want"],
    short: "Dentist-supervised lightening of natural tooth colour.",
    localTitle: "Teeth Whitening in Uttam Nagar",
    metaDescription:
      "How professional teeth whitening works, who it suits and how to enquire at Cavity Avengers Dental Clinic in Mohan Garden, Uttam Nagar.",
    intro:
      "Professional whitening uses a bleaching gel to lighten the natural colour of your teeth. A dentist checks first that your teeth and gums are healthy enough for it.",
    whenConsidered: [
      "Teeth have yellowed or darkened over time.",
      "Staining from tea, coffee or tobacco.",
      "You want a brighter shade before an occasion.",
    ],
    process: [
      { title: "Assessment", body: "The dentist checks for decay, gum problems and existing fillings or crowns, which do not change colour." },
      { title: "Shade record", body: "Your current shade is noted so you can see the change." },
      { title: "Whitening", body: "Gel is applied in the clinic, or trays are provided for supervised use at home, depending on the method chosen." },
      { title: "Review", body: "The result is checked and you are told how to keep it." },
    ],
    aftercare: [
      "Temporary sensitivity is common and usually settles.",
      "Limit strongly staining food and drink for a short while after treatment.",
      "Results vary from person to person and fade gradually over time.",
    ],
    faqs: [
      { q: "Will whitening work on crowns or fillings?", a: "No. Whitening only changes natural tooth colour, so existing restorations may need replacing to match." },
      { q: "Is whitening safe?", a: "When assessed and supervised by a dentist, it is a commonly used cosmetic treatment. Over-the-counter products used without advice can irritate gums." },
    ],
    related: ["cosmetic-dentistry", "teeth-cleaning"],
  },
  {
    slug: "braces-and-aligners",
    name: "Braces and Aligners",
    status: "published",
    evidence: "Not confirmed. Proposed in brief only.",
    art: "align",
    category: "orthodontics",
    featured: true,
    image: { src: "/images/stock/braces-and-aligners.webp", alt: "Person fitting a clear aligner over their teeth" },
    visits: "Regular reviews over many months",
    costFactors: ["Metal braces, ceramic braces or clear aligners", "How much the teeth need to move", "Length of treatment and retainers afterwards"],
    short: "Gradually moves teeth into better alignment.",
    localTitle: "Braces and Aligners in West Delhi",
    metaDescription:
      "Braces and clear aligners explained: who they help and what treatment involves. Enquire at Cavity Avengers Dental Clinic, Uttam Nagar, West Delhi.",
    intro:
      "Braces and clear aligners apply gentle, steady pressure to move teeth into better positions over months. Which one suits you depends on how your teeth and bite need to move.",
    whenConsidered: [
      "Crowded, crooked or widely spaced teeth.",
      "An overbite, underbite or crossbite.",
      "Difficulty cleaning teeth because of how they overlap.",
    ],
    process: [
      { title: "Orthodontic assessment", body: "Your teeth, bite and jaw are examined, with records such as X-rays, photos or impressions." },
      { title: "Treatment plan", body: "The dentist explains whether braces or aligners suit you, and roughly how long treatment may take." },
      { title: "Active treatment", body: "Braces are adjusted at regular visits, or aligners are changed in a planned sequence." },
      { title: "Retention", body: "Retainers hold teeth in their new position once active treatment ends." },
    ],
    aftercare: [
      "Clean carefully around brackets or remove aligners to brush.",
      "Wear retainers as instructed to stop teeth drifting back.",
    ],
    faqs: [
      { q: "Am I too old for braces?", a: "Adults can have orthodontic treatment too, provided their teeth and gums are healthy." },
      { q: "Are aligners suitable for everyone?", a: "Not every case. Some movements are better handled with braces. An assessment will tell you." },
    ],
    related: ["cosmetic-dentistry", "pediatric-dentistry"],
  },
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    status: "published",
    evidence: "Not confirmed. Proposed in brief only.",
    art: "smile",
    category: "cosmetic",
    image: { src: "/images/stock/cosmetic-dentistry.webp", alt: "Smiling patient in a dental chair looking at her teeth in a hand mirror" },
    visits: "Depends on the treatments chosen",
    costFactors: ["Which treatments make up your plan", "The number of teeth involved", "The materials used"],
    short: "Treatments that improve the colour, shape and balance of your smile.",
    localTitle: "Cosmetic Dentistry in Uttam Nagar",
    metaDescription:
      "Cosmetic dentistry options such as bonding, veneers and whitening explained. Enquire at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar.",
    intro:
      "Cosmetic dentistry covers treatments chosen mainly to change how teeth look: their colour, shape, size or spacing. Healthy teeth and gums come first, so it usually starts with a check-up.",
    whenConsidered: [
      "Chipped, worn or uneven teeth.",
      "Small gaps between front teeth.",
      "Discolouration that whitening alone may not fix.",
    ],
    process: [
      { title: "Smile consultation", body: "You talk through what you would like to change, and the dentist checks your oral health." },
      { title: "Options", body: "The dentist explains suitable options, such as tooth-coloured bonding, veneers, crowns or whitening, with their limits." },
      { title: "Treatment", body: "The chosen treatment is carried out over one or more visits." },
    ],
    aftercare: [
      "Cosmetic restorations need the same brushing and check-ups as natural teeth.",
      "Avoid biting very hard objects with bonded or veneered teeth.",
    ],
    faqs: [
      { q: "Is cosmetic dentistry permanent?", a: "Some treatments, like veneers, involve permanent changes to tooth structure. Others, like bonding, may need touching up over time. Ask your dentist about each option." },
    ],
    related: ["veneers", "teeth-whitening"],
  },
  {
    slug: "dental-crowns",
    name: "Dental Crowns",
    status: "published",
    evidence: "Not confirmed. Proposed in brief only.",
    art: "crown",
    category: "restorative",
    image: { src: "/images/stock/dental-crowns.webp", alt: "Dental instruments, safety glasses and a tooth shade guide on a clinic tray" },
    visits: "Usually two visits",
    costFactors: ["Crown material (metal-ceramic, all-ceramic or zirconia)", "Whether the tooth needs a core build-up or root canal first"],
    short: "A custom cap that protects and restores a damaged tooth.",
    localTitle: "Dental Crowns in Uttam Nagar",
    metaDescription:
      "When a dental crown is needed and what the process involves. Enquire about crowns at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar.",
    intro:
      "A crown covers the whole visible part of a tooth to restore its shape and strength. Crowns are often used after root canal treatment or when a tooth is heavily filled or cracked.",
    whenConsidered: [
      "A tooth is cracked, broken or badly worn.",
      "A large filling leaves too little natural tooth.",
      "After root canal treatment on a back tooth.",
      "To cover an implant.",
    ],
    process: [
      { title: "Preparing the tooth", body: "The tooth is shaped under local anaesthesia to make room for the crown." },
      { title: "Impression", body: "An impression or scan is taken and a temporary crown may be fitted." },
      { title: "Fitting", body: "The final crown is checked for fit, colour and bite, then cemented in place." },
    ],
    aftercare: [
      "Brush and clean around the crown margin carefully.",
      "Report any bite that feels high or a crown that feels loose.",
    ],
    faqs: [
      { q: "What are crowns made of?", a: "Common materials include metal-ceramic, all-ceramic and zirconia. Your dentist can explain which suits the tooth." },
    ],
    related: ["root-canal-treatment", "dental-implants"],
  },
  {
    slug: "pediatric-dentistry",
    name: "Pediatric Dentistry",
    status: "published",
    evidence: "Not confirmed. Proposed in brief only.",
    art: "kids",
    category: "general",
    featured: true,
    image: { src: "/images/stock/pediatric-dentistry.webp", alt: "Bamboo toothbrushes in a glass jar", position: "center" },
    visits: "Check-ups every six months or as advised",
    costFactors: ["Whether only a check-up or also treatment is needed", "Preventive care such as fluoride or sealants"],
    short: "Gentle check-ups and care for children's growing teeth.",
    localTitle: "Children's Dentist in Mohan Garden",
    metaDescription:
      "Dental care for children: first visits, check-ups and preventing cavities. Enquire at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar.",
    intro:
      "Children's dental care focuses on preventing decay, keeping milk teeth healthy until they are ready to fall out, and helping children feel comfortable at the dentist.",
    whenConsidered: [
      "Your child's first dental check-up.",
      "Visible holes, dark spots or pain in a child's tooth.",
      "Questions about thumb-sucking, teething or how teeth are coming in.",
    ],
    process: [
      { title: "A relaxed first visit", body: "The dentist introduces the chair and instruments and checks your child's teeth." },
      { title: "Check-up and advice", body: "Teeth and gums are examined, and you get advice on brushing, diet and fluoride." },
      { title: "Treatment if needed", body: "Any problems found are explained to you before treatment is planned." },
    ],
    aftercare: [
      "Help children brush twice a day until they can do it well themselves.",
      "Limit sugary snacks and drinks between meals.",
    ],
    faqs: [
      { q: "Why treat milk teeth if they fall out?", a: "Milk teeth help children chew and speak and hold space for adult teeth. Decay in them can cause pain and infection." },
    ],
    related: ["dental-checkup", "tooth-fillings"],
  },
  {
    slug: "tooth-extraction",
    name: "Tooth Extraction",
    status: "published",
    evidence: "Not confirmed. Proposed in brief only.",
    art: "extract",
    category: "gums-surgery",
    image: { src: "/images/stock/tooth-extraction.webp", alt: "Dentist treating a patient lying back in the dental chair" },
    visits: "Usually a single visit, with a follow-up if needed",
    costFactors: ["Simple or surgical extraction", "The tooth’s position and root shape"],
    short: "Removal of a tooth that cannot be saved or is causing problems.",
    localTitle: "Tooth Extraction in Uttam Nagar",
    metaDescription:
      "When a tooth extraction is needed and how to care for the area afterwards. Enquire at Cavity Avengers Dental Clinic, Mohan Garden, Uttam Nagar.",
    intro:
      "An extraction removes a tooth that is too damaged to repair, or one that is causing crowding or repeated problems, such as some wisdom teeth.",
    whenConsidered: [
      "Severe decay or a fracture that cannot be restored.",
      "A wisdom tooth causing pain or repeated infection.",
      "Advanced gum disease that has loosened a tooth.",
    ],
    process: [
      { title: "Examination", body: "The dentist examines the tooth, usually with an X-ray, and discusses alternatives." },
      { title: "Numbing", body: "The area is numbed with local anaesthesia." },
      { title: "Removal", body: "The tooth is removed and gauze is placed to help a clot form." },
      { title: "Aftercare instructions", body: "You are told how to look after the area and when to come back." },
    ],
    aftercare: [
      "Bite on gauze as instructed and avoid rinsing hard on the first day.",
      "Avoid smoking and drinking through a straw while the area heals.",
      "Contact the clinic if bleeding, pain or swelling gets worse after a few days.",
    ],
    faqs: [
      { q: "Should a missing tooth be replaced?", a: "Often, yes. Gaps can let nearby teeth shift. Your dentist can talk through options such as implants, bridges or dentures." },
    ],
    related: ["wisdom-tooth-removal", "dental-implants"],
  },
];


export function isVisible(t: Treatment) {
  return t.status === "published" || showDrafts;
}

export const visibleTreatments = () => treatments.filter(isVisible);
export const featuredTreatments = () => visibleTreatments().filter((t) => t.featured);
export const treatmentsByCategory = () =>
  categories
    .map((c) => ({ ...c, items: visibleTreatments().filter((t) => t.category === c.id) }))
    .filter((c) => c.items.length > 0);
export const publishedTreatments = () => treatments.filter((t) => t.status === "published");
export const getTreatment = (slug: string) => treatments.find((t) => t.slug === slug);
