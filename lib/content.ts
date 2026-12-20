import type { StaticImageData } from "next/image";

import walnutExterior from "@/assets/photos/walnut-exterior.jpg";
import walnutLiving from "@/assets/photos/walnut-living-room.jpg";
import walnutBedFloral from "@/assets/photos/walnut-bedroom-floral.jpg";
import walnutBedDresser from "@/assets/photos/walnut-bedroom-dresser.jpg";
import walnutBedTwin from "@/assets/photos/walnut-bedroom-twin.jpg";
import walnutBedArmchair from "@/assets/photos/walnut-bedroom-armchair.jpg";
import emilyExteriorSky from "@/assets/photos/emily-exterior-sky.jpg";
import emilyExterior from "@/assets/photos/emily-exterior.jpg";
import emilyBathroom from "@/assets/photos/emily-bathroom.jpg";
import emilyEntry from "@/assets/photos/emily-entry.jpg";
import emilyLiving from "@/assets/photos/emily-living-room.jpg";
import emilyVanity from "@/assets/photos/emily-vanity.jpg";
import emilyBedroom from "@/assets/photos/emily-bedroom.jpg";
import saraFlag from "@/assets/photos/sara-rose-exterior-flag.jpg";
import saraExterior from "@/assets/photos/sara-rose-exterior.jpg";
import saraFireplace from "@/assets/photos/sara-rose-fireplace.jpg";
import saraBedroom from "@/assets/photos/sara-rose-bedroom.jpg";
import saraBedroomGray from "@/assets/photos/sara-rose-bedroom-gray.jpg";
import ruggeroExterior from "@/assets/photos/ruggero-exterior.jpg";
import ruggeroExteriorSide from "@/assets/photos/ruggero-exterior-side.jpg";
import ruggeroDeck from "@/assets/photos/ruggero-deck.jpg";
import ruggeroGazebo from "@/assets/photos/ruggero-gazebo.jpg";
import ruggeroLiving from "@/assets/photos/ruggero-living-room.jpg";
import ruggeroBedroom from "@/assets/photos/ruggero-bedroom.jpg";
import ruggeroHallway from "@/assets/photos/ruggero-hallway.jpg";
import ruggeroBathroom from "@/assets/photos/ruggero-bathroom.jpg";
import ruggeroShower from "@/assets/photos/ruggero-shower.jpg";
import careCompanions from "@/assets/photos/care-companions.jpg";
import careCat from "@/assets/photos/care-with-cat.jpg";
import careArm from "@/assets/photos/care-arm-exercise.jpg";
import careDancing from "@/assets/photos/care-dancing.jpg";
import careHands from "@/assets/photos/care-hand-massage.jpg";
import careBall from "@/assets/photos/care-ball-exercise.jpg";
import autumnLeaves from "@/assets/photos/autumn-leaves.jpg";

export type Photo = { src: StaticImageData; alt: string };
const p = (src: StaticImageData, alt: string): Photo => ({ src, alt });

export { site, nav } from "./site";

export const photos = {
  saraSpring: p(saraExterior, "The Sara Rose Home in spring: a brick ranch house under tall green trees, with a wide front lawn."),
  saraFlag: p(saraFlag, "The Sara Rose Home: a brick ranch house with an American flag, a large shade tree and a green lawn."),
  careCompanions: p(careCompanions, "An older woman and a younger woman smiling together, the younger woman's hand on her shoulder."),
  careCat: p(careCat, "An older woman in bed reaching out to a cat held by a caregiver."),
  careArm: p(careArm, "A caregiver helping an older man with arm-stretching exercises."),
  careDancing: p(careDancing, "An older couple dancing and laughing in a room with a fireplace."),
  careHands: p(careHands, "A caregiver giving an older woman a gentle hand massage."),
  careBall: p(careBall, "A caregiver steadying an older person's arm as they squeeze a small yellow exercise ball."),
  autumnLeaves: p(autumnLeaves, "Fabric autumn leaves in green, orange and red hanging on a line."),
};

export type Home = {
  slug: string;
  name: string;
  street: string;
  city: string;
  facts?: string[];
  note?: string;
  cover: Photo;
  gallery: Photo[];
};

const mapsUrl = (address: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

export const homes: Home[] = [
  {
    slug: "walnut",
    name: "The Walnut Home",
    street: "49228 Walnut Creek Dr",
    city: "Macomb, MI 48044",
    cover: p(walnutExterior, "The Walnut Home: a single-story brick house with a two-car garage and a front lawn with bushes and small trees."),
    gallery: [
      p(walnutLiving, "Living room with dark leather sofas, a decorative mirror, wood floors and a small round coffee table."),
      p(walnutBedFloral, "Bedroom with two nightstands and lamps, a dresser between twin beds and a large floral painting above."),
      p(walnutBedDresser, "Bright bedroom with two beds, a light wood dresser and dark wood floors."),
      p(walnutBedTwin, "Room with two single beds with metal frames, a lamp between them, floral bedspreads and a wooden chair."),
      p(walnutBedArmchair, "Bedroom with dark wood floors, a bed with a black metal frame, a side table with a lamp and a gray armchair."),
    ],
  },
  {
    slug: "emily",
    name: "The Emily Home",
    street: "43296 Emily Dr",
    city: "Sterling Heights, MI 48314",
    cover: p(emilyExteriorSky, "The Emily Home: a brick house with arched windows and a curved brick walkway, under a blue sky."),
    gallery: [
      p(emilyExterior, "Front view of the Emily Home with its curved brick walkway leading to the entrance."),
      p(emilyLiving, "Living room with a black leather sofa, a wooden coffee table, natural light and cherry blossom wall art."),
      p(emilyEntry, "Entryway shelf with vases, plants, a globe and brochures beneath a large mirror."),
      p(emilyBedroom, "Bedroom with twin arched windows, a single bed, a TV stand and a black armchair."),
      p(emilyBathroom, "Bathroom with a black vanity, a marble countertop and a walk-in shower with a glass door."),
      p(emilyVanity, "Bathroom vanity with a white marble countertop, a silver-framed mirror and four bright vanity lights."),
    ],
  },
  {
    slug: "sara-rose",
    name: "The Sara Rose Home",
    street: "40150 Sara Rose Drive",
    city: "Clinton Twp, MI 48038",
    facts: ["2,500 sq ft", "6 bedrooms", "2 full bathrooms"],
    note: "Our newest home is very spacious: 2,500 square feet with 6 bedrooms and 2 full bathrooms, in a small neighborhood with lots of greenery.",
    cover: photos.saraFlag,
    gallery: [
      p(saraExterior, "Single-story brick house with a white garage door, flower beds and a wide front lawn."),
      p(saraFireplace, "Living room with a yellow brick fireplace decorated in red, white and blue, a mounted TV, two black recliners and a blue armchair."),
      p(saraBedroom, "Bedroom with a single bed, gray walls, a nightstand with a lamp and a window with blinds."),
      p(saraBedroomGray, "Bedroom with a single bed, a nightstand with a lamp, a framed picture and a black leather sofa with pillows."),
    ],
  },
  {
    slug: "ruggero",
    name: "The Ruggero Home",
    street: "40796 Ruggero Street",
    city: "Clinton Twp, MI 48038",
    facts: ["2,500 sq ft", "6 bedrooms", "2 full bathrooms"],
    note: "Our newest home is very spacious: 2,500 square feet with 6 bedrooms and 2 full bathrooms, in a small neighborhood with lots of greenery.",
    cover: p(ruggeroExterior, "The Ruggero Home: a single-story yellow brick house with an arched window, an attached garage and a front lawn."),
    gallery: [
      p(ruggeroExteriorSide, "Front of the Ruggero Home with trimmed hedges and a walkway leading to the door."),
      p(ruggeroGazebo, "Outdoor patio under a gazebo with a wicker sectional sofa, an armchair and a glass coffee table with pink flowers."),
      p(ruggeroDeck, "Back patio with wicker armchairs and a coffee table on stamped concrete."),
      p(ruggeroLiving, "Living room with a sofa and checkered blanket, an armchair with a throw and a decorated fireplace mantel."),
      p(ruggeroBedroom, "Bedroom with a twin bed, patterned bedding, a small dresser with a lamp and a chair with stuffed animals."),
      p(ruggeroHallway, "Hallway corner with a cushioned chair, a teddy bear and wall shelves with keepsakes."),
      p(ruggeroBathroom, "Accessible bathroom with gray marble tiles, a small sink, grab bars and a shower with a hand-held showerhead."),
      p(ruggeroShower, "Bathroom with gray tiled walls, a sink, a shower chair and a walker."),
    ],
  },
];

export const directions = (h: Home) => mapsUrl(`${h.street}, ${h.city}`);

export const about = [
  "Serenity Homes LLC was established in 2021. The company is a healthcare-worker-owned group of Adult Foster Care / Group Homes located in Macomb County, Michigan.",
  "Adult Foster Care homes specialize in providing care for seniors who can no longer completely care for themselves, in a family home setup. AFC homes offer an easier transition from personal homes and a much better caregiver-to-resident ratio, which promises better care for our residents. They are usually a great option for elderly people looking for 24/7 care.",
  "Our homes emphasize personalized care plans tailored to each resident's specific needs and preferences. The smaller size fosters a close-knit, family-like atmosphere where residents often build strong bonds with both caregivers and fellow residents.",
  "The company specializes in Group Homes / Family Homes managed by the owners at different locations in the suburbs of Macomb County. Each home can have up to six residents, with private and semi-private room options, in accessible one-level family homes.",
];

export const founders =
  "The founders of this company have more than two decades of experience in geriatric health. With the added benefit of the company being owned and managed by a team of healthcare professionals, we provide holistic care for the residents at Serenity Homes.";

export const whyIntro =
  "Our goal is to provide your loved one with a place as well as an environment to call their own. The cheerful atmosphere of our home will make anyone living here feel like this is a place to belong. Because we are an owner-operated home, you can expect to see us involved in every aspect of home life. More importantly, we are always present for the residents' every need.";

export const reasons: { title: string; body: string; photo: Photo }[] = [
  {
    title: "Focus on care",
    body: "If you are concerned about your loved one needing help and not being able to receive it, you won't have to be. For every six residents, there are one to two caregivers, depending on needs. This allows caregivers to be more available to residents and to help in emergency situations more readily.",
    photo: photos.careHands,
  },
  {
    title: "Attention to detail",
    body: "Have you ever heard the saying, \u201cThe difference between something good and something great is attention to detail\u201d? We take that very seriously at Serenity Homes. The staff and residents truly get to know one another, and great attention is paid to those who need it. For example, caregivers routinely track the food and water each resident takes in per shift, and more. This attention to detail lets them take better care of residents and act quickly if they notice something amiss.",
    photo: { src: emilyEntry, alt: "Entryway shelf with vases, plants, a globe and brochures beneath a large mirror." },
  },
  {
    title: "Trained, caring and dedicated staff",
    body: "What would a personal care home be without great caregivers? Nothing! At Serenity Homes, one of the principal qualities we look for when hiring is a caring heart. The owners value a passion for caring for seniors above all else. Each staff member is trained in-house for each resident's needs, and training takes place regularly throughout the year so the staff stays up to date on current, efficient caregiving skills and techniques.",
    photo: photos.careArm,
  },
  {
    title: "An intimate, small environment",
    body: "Serenity Homes is a smaller personal care home, located in a quiet, residential area. The owners work hard to make each resident feel at home. All rooms are ADA rooms, designed to be open and functional. Seniors can enjoy dining in their own living room and walk just a few steps to relax outside after a nice, home-cooked meal.",
    photo: { src: ruggeroGazebo, alt: "Outdoor patio under a gazebo with a wicker sectional sofa, an armchair and a glass coffee table with pink flowers." },
  },
];

export const life = {
  lead: "Sometimes simple tasks, such as folding laundry, making brownies or picking herbs from our garden planters, can be the most effective way to enrich a life.",
  body: [
    "We give frail seniors a safe and loving home where they not only receive competent and loving personal care but also, most importantly, feel needed and cared for. That way they can enjoy a meaningful existence to the fullest extent of their individual capacity.",
    "At Serenity Homes, every staff member takes part in residents' lives in meaningful ways, no matter what their medical condition is. It's about encouraging residents to participate in their own lives and offering a chance for meaningful contribution that rewards their sense of purpose and self.",
    "Life at Serenity Homes means amenities and services that enhance your lifestyle, and new opportunities to connect with others. We exist to make a difference in people's lives through excellent resident care.",
  ],
  collage: [
    photos.careDancing,
    { src: ruggeroGazebo, alt: "Outdoor patio under a gazebo with wicker sofas and pink flowers on the table." },
    photos.careCat,
    { src: saraFireplace, alt: "Living room with a yellow brick fireplace decorated in red, white and blue, and two black recliners." },
    photos.careBall,
    { src: ruggeroDeck, alt: "Back patio with wicker armchairs and a coffee table on stamped concrete." },
  ] as Photo[],
};

export const testimonials = [
  {
    pull: "These ladies are angels on earth who gave our family peace of mind.",
    body: "I can't say enough about this place. They took care of my grandma, allowing her the dignity and respect she was proud of up until the end. They stayed with her through the rough nights and reached out when hospice needed to up her meds. They were consistent with updates on her welfare and pain management. These ladies are angels on earth who gave our family peace of mind knowing my gram's end of life was not in a nursing home but in a lovely home setting with sweet roommates. I would trust them with anyone in my family, again and again.",
    who: "Grandchild of a resident",
  },
  {
    pull: "You can never go wrong with Serenity Homes.",
    body: "My family and I couldn't express enough our appreciation for the great care they provided to our mom at the end of her life. The staff never gave up hope, continued to rally around her and treated her with love and compassion at every step. I could leave mom and know she was in excellent hands. Their communication was outstanding; I never missed a beat. They supported both mom and us. Whether you are making a short-term or long-term decision about someone you love in this situation, you can never go wrong with Serenity Homes Walnut Creek. I've had family and friends in other medical facilities and the care was horrendous. You can rest assured, from what I saw with mom as well as others in their care, you need never worry. My only sadness was that mom didn't get a chance to see all they offered due to her failing health. To the staff: I carry you in my heart and prayers for my lifetime. Thank you all again for all you do.",
    who: "Child of a resident, the Walnut Home",
  },
  {
    pull: "We could not be happier with choosing Serenity Homes.",
    body: "Serenity Homes is a warm and welcoming home. Everyone affiliated with Serenity Homes makes sure the residents are well cared for. My mother-in-law adjusted quickly and is very happy. They take wonderful care of her and stay in touch with us if they have any questions. We visit regularly and the caregivers are amazing. They are very transparent and happy to answer any questions we may have. The caregivers and staff take every precaution to keep your loved one safe. We could not be happier with choosing Serenity Homes.",
    who: "Family of a resident",
  },
  {
    pull: "I am grateful he was so well looked after.",
    body: "Serenity Homes took great care of my dad. I am grateful he was so well looked after during his time of need.",
    who: "Child of a resident",
  },
];

export const vision = {
  line: "Care for those who once cared for us.",
  body: "Understanding \u201cthe need of the hour\u201d in our community, with the growing number of older adults and the diverse challenges of caregiving, our company stands with a great vision: to care for those who once cared for us. With our current homes in Macomb County, our vision is to spread the \u201cCare Culture\u201d to other areas of Metro Detroit under the banner of Serenity Homes.",
};

export const mission = [
  "We embrace a culture of caring for our elderly with love and respect. We have zero tolerance for any kind of elder abuse or neglect of care. Our goal is to treat people with dignity while meeting their personal needs and assuring their safety.",
  "As the name implies, our mission is to give the seniors in our community a peaceful place to live, providing optimal care while maintaining their dignity and self-esteem.",
];

export const consultant =
  "Serenity Homes also acts as a consultant for families and seniors looking for assisted living that fits their needs. We cultivate strong relationships with places across Macomb and Oakland Counties, and partner with those who have proven to provide consistent, expert care.";

export const serviceGroups: { title: string; items: string[] }[] = [
  {
    title: "Everyday care",
    items: [
      "Person-centered care",
      "Caring and trained team members 24 hours a day",
      "Assistance with personal needs",
      "Caring assistance with daily activities such as bathing, dressing, toileting / incontinence management, oral and parenteral feeding",
      "Housekeeping and personal laundry services",
      "Respite care",
    ],
  },
  {
    title: "Health and medical",
    items: [
      "Medication management",
      "Tube feeding, ostomy and catheter care",
      "Wound care",
      "Memory care",
      "Routine health assessments",
      "Monitoring of chronic conditions",
      "Visiting physicians and nurse",
      "Social workers and hospice nurse",
    ],
  },
  {
    title: "Therapy and movement",
    items: ["PT, OT and speech therapy", "Exercise programs", "Fall prevention program"],
  },
  {
    title: "Meals",
    items: [
      "Nutritious homemade meals designed for individual needs",
      "Seasonal fresh fruits and vegetables",
      "Special diets such as diabetic and low-sodium diets",
      "Registered dietician",
    ],
  },
  {
    title: "Joy and family",
    items: [
      "Exercise, games, puzzles, music, painting, drawing and more!",
      "Celebrating holidays, birthdays and life",
      "Family gatherings and activities",
    ],
  },
];

export const careTypes = [
  {
    title: "Residential care homes",
    price: "$5,000 – $8,000",
    priceNote: "per month on average, inclusive of all care levels",
    items: [
      "Licensed, private care homes serving 4–6 residents with 24-hour care",
      "Ideally suited for those on fixed budgets or with significant physical assistance needs",
      "Meals, laundry and limited activities",
      "Semi-private or private accommodations",
    ],
    footnote: "Annual increases are rare, and generally based only on significant changes in care levels.",
  },
  {
    title: "Memory care",
    price: "$5,000 – $8,000",
    priceNote: "per month on average",
    items: [
      "Meets the physical and social needs of those with dementia and Alzheimer's",
      "24-hour care with medication management",
      "Secure settings as needed to keep residents safe from wandering",
      "Meals, laundry and transportation",
      "Onsite and offsite activities",
      "Semi-private or private accommodations",
      "One rate for the room and a secondary rate for care",
    ],
    footnote: "Expect annual rent increases. Care costs will increase as needs change.",
  },
];

export const story = [
  "Welcome to Serenity Homes, where our story is rooted in compassion, dedication and a commitment to enhancing the lives of our cherished seniors. Our journey began when our founders, inspired by the love and care provided for their own seniors, envisioned a place where seniors could feel at home, supported and valued.",
  "Serenity Homes was established with a singular mission: to create a nurturing environment where seniors can thrive physically, emotionally and socially. From our humble beginnings, we have grown into a trusted community that prioritizes personalized care, respect and dignity for every resident.",
  "Our dedicated team of experienced caregivers and health professionals is the heart of our home. Each member is driven by a shared passion for making a positive impact on the lives of our residents, treating them not just as clients but as family.",
  "At Serenity Homes, we believe in celebrating the golden years of life by providing a warm, welcoming and vibrant community. Our story is one of unwavering commitment to quality care, continuous innovation and an enduring promise to ensure our residents feel cherished and at home.",
];

export const storyClose =
  "Join us in our journey of care, compassion and community, where every senior's story is celebrated and every moment is treasured.";

export const contactIntro =
  "Thank you for considering Serenity Homes as a partner in your care journey. We recognize that seeking support is a decision born out of deep love and the desire for the very best for your family. It would be our privilege to walk this path with you. Please contact us to arrange a personal tour or simply to talk through your options.";
