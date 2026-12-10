import { showDrafts } from "./site";

/**
 * Treatment pages.
 *
 * Every treatment starts as `draft`. A draft page is NOT published in
 * production: it returns 404, is left out of the sitemap, navigation and
 * structured data. Change `status` to "published" only after the clinic has
 * confirmed in writing that it offers the treatment.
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

export type Treatment = {
  slug: string;
  name: string;
  status: TreatmentStatus;
  /** Why it is (or isn't) confirmed — internal only, never rendered. */
  evidence: string;
  art: ArtVariant;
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
    slug: "dental-implants",
    name: "Dental Implants",
    status: "draft",
    evidence: "Not confirmed. Proposed in brief only.",
    art: "implant",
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
    related: ["dental-crowns", "tooth-extraction"],
  },
  {
    slug: "root-canal-treatment",
    name: "Root Canal Treatment",
    status: "draft",
    evidence:
      "Possible: a patient review surfaced in search results mentions a root canal at this clinic. Needs owner confirmation.",
    art: "canal",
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
    status: "draft",
    evidence: "Not confirmed. Proposed in brief only.",
    art: "clean",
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
    related: ["teeth-whitening", "pediatric-dentistry"],
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    status: "draft",
    evidence: "Not confirmed. Proposed in brief only.",
    art: "whiten",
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
    status: "draft",
    evidence: "Not confirmed. Proposed in brief only.",
    art: "align",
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
    status: "draft",
    evidence: "Not confirmed. Proposed in brief only.",
    art: "smile",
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
    related: ["teeth-whitening", "dental-crowns"],
  },
  {
    slug: "dental-crowns",
    name: "Dental Crowns",
    status: "draft",
    evidence: "Not confirmed. Proposed in brief only.",
    art: "crown",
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
    status: "draft",
    evidence: "Not confirmed. Proposed in brief only.",
    art: "kids",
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
    related: ["teeth-cleaning", "braces-and-aligners"],
  },
  {
    slug: "tooth-extraction",
    name: "Tooth Extraction",
    status: "draft",
    evidence: "Not confirmed. Proposed in brief only.",
    art: "extract",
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
    related: ["dental-implants", "root-canal-treatment"],
  },
];


export function isVisible(t: Treatment) {
  return t.status === "published" || showDrafts;
}

export const visibleTreatments = () => treatments.filter(isVisible);
export const publishedTreatments = () => treatments.filter((t) => t.status === "published");
export const getTreatment = (slug: string) => treatments.find((t) => t.slug === slug);
