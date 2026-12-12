export const clinic = {
  name: 'Dentora',
  descriptor: 'Dental Clinic',
  address: '123 Example Avenue, Suite 200',
  city: 'Your City, ZIP',
  phone: '(000) 000-0000',
  email: 'hello@dentora.example',
  hours: ['Mon–Fri: 9:00 am – 6:00 pm', 'Sat: By appointment', 'Sun: Closed'],
  whatsapp: '', // Add the clinic’s international number, digits only. Leave blank in demos.
  whatsappPlaceholder: '+00 000 000 0000',
  mapLocation: '', // Add the verified address or coordinates to enable Google Maps.
  socials: { Instagram: '', Facebook: '' },
}

export type Question = readonly [string, string]
type Treatment = {
  id: string
  title: string
  image: string
  alt: string
  description: string
  detail: string
  reasons: string[]
  benefits: Question[]
  steps: Question[]
  questions: Question[]
}

export const services: Treatment[] = [
  {
    id: 'general-dentistry', title: 'General Dentistry', image: 'general', alt: 'A patient having a routine dental examination',
    description: 'Preventive care, routine checkups, and gentle cleanings for a lasting healthy smile.',
    detail: 'A routine visit is a chance to talk about your dental health, review any concerns, and plan preventive care that fits your needs. Depending on the visit, your dentist may examine your teeth and gums, recommend X-rays where appropriate, or discuss a professional cleaning.',
    reasons: ['A routine checkup or cleaning is due', 'You’ve noticed bleeding gums or new sensitivity', 'You’d like advice about home care'],
    benefits: [['Spot changes early', 'An examination may identify problems before they become more noticeable.'], ['Remove buildup', 'A professional cleaning can remove hardened deposits brushing can’t reach.'], ['Build better habits', 'Get practical advice matched to your teeth and gums.']],
    steps: [['Talk through your history', 'Share symptoms, medications, and any concerns.'], ['Examine teeth and gums', 'The dentist assesses your oral health and explains whether imaging or cleaning is appropriate.'], ['Plan the next visit', 'Discuss findings, home care, and a follow-up schedule that makes sense for you.']],
    questions: [['How often should I have a checkup?', 'Your dentist can recommend an interval based on your oral health, medical history, and risk of decay or gum disease.'], ['Do I need X-rays at every visit?', 'No. A dentist recommends imaging when it’s likely to help with an assessment or treatment decision.'], ['What if my gums bleed when I brush?', 'Mention it at your visit. A dentist can check for the cause and advise on cleaning and next steps.']],
  },
  {
    id: 'dental-implants', title: 'Dental Implants', image: 'implant', alt: 'An illustrative model of a dental implant and crown',
    description: 'Explore natural-looking options for replacing missing teeth.',
    detail: 'A dental implant is a post placed in the jaw to support a replacement tooth or another restoration. A dentist evaluates the bone, gums, and medical history before discussing whether implants or alternatives such as a bridge or denture are suitable.',
    reasons: ['You’re considering replacing a missing tooth', 'You want to compare fixed and removable options', 'You would like to review an existing tooth replacement'],
    benefits: [['Support a restoration', 'An implant can anchor a crown or, in selected cases, a larger restoration.'], ['Plan around nearby teeth', 'A single implant-supported crown may not require reshaping adjacent teeth.'], ['Consider function and appearance', 'The restoration can be planned with your bite and the surrounding teeth in mind.']],
    steps: [['Assess suitability', 'Discuss your goals and review imaging and oral health.'], ['Place the implant if appropriate', 'Your provider explains the procedure, healing period, and whether preparatory care is needed.'], ['Fit and maintain the restoration', 'Once healing is adequate, the replacement is fitted and maintenance is reviewed.']],
    questions: [['How long does implant treatment take?', 'It often spans several months, but the timeline depends on healing and whether preparatory procedures are needed.'], ['Is everyone suitable for implants?', 'No. Bone, gum health, medical factors, and other considerations affect suitability.'], ['Do implants require ongoing care?', 'Yes. Daily cleaning and dental follow-ups remain important for the surrounding tissues and restoration.']],
  },
  {
    id: 'teeth-whitening', title: 'Teeth Whitening', image: 'whitening', alt: 'An illustrative close-up of a natural smile',
    description: 'A dentist-guided approach to a brighter smile.',
    detail: 'Whitening uses bleaching agents to lighten some types of discoloration in natural teeth. An assessment can help distinguish surface stains from other causes and determine whether whitening is appropriate.',
    reasons: ['You’ve noticed staining from coffee, tea, or similar habits', 'You want to discuss changes in tooth shade', 'You’d like to compare professional and home options'],
    benefits: [['Address some discoloration', 'Suitable natural teeth may lighten, though the degree of change varies.'], ['Plan around sensitivity', 'A dental professional can discuss sensitivity and adjust the approach when appropriate.'], ['Set realistic expectations', 'An assessment helps you understand how existing restorations may affect the overall shade.']],
    steps: [['Check teeth and gums', 'Discuss sensitivity, dental work, and the source of discoloration.'], ['Choose an approach', 'Review timing, expected shade changes, and any instructions for home use.'], ['Review the result', 'Discuss any sensitivity and how to maintain the result if the treatment was suitable.']],
    questions: [['Will whitening change the color of my crowns?', 'No. Crowns, veneers, and fillings generally do not lighten with whitening products.'], ['Can teeth feel sensitive afterward?', 'Temporary sensitivity or gum irritation can occur. Discuss existing sensitivity before starting.'], ['How long does whitening last?', 'It varies with habits and the original cause of staining. Results are not permanent.']],
  },
  {
    id: 'orthodontics', title: 'Orthodontics', image: 'aligners', alt: 'A clear dental aligner held by a gloved hand',
    description: 'Thoughtful alignment options for a smile that feels like you.',
    detail: 'Orthodontics evaluates how the teeth are positioned and how the bite fits. Braces or clear aligners may be appropriate depending on the movements needed and other factors.',
    reasons: ['Crowded or spaced teeth concern you', 'You want an assessment of how your teeth meet', 'You’ve noticed teeth shifting after earlier treatment'],
    benefits: [['Address alignment', 'A treatment plan may improve spacing or crowding.'], ['Work toward a more functional bite', 'Where appropriate, tooth movement can change how the upper and lower teeth come together.'], ['Compare everyday trade-offs', 'Discuss visibility, wear time, cleaning, and what each option involves.']],
    steps: [['Assess alignment and bite', 'A clinician examines your teeth and may take photographs, scans, or X-rays.'], ['Follow a tailored plan', 'Wear the prescribed appliances and attend visits to monitor movement.'], ['Maintain changes', 'After active treatment, retainers are typically used to help limit shifting.']],
    questions: [['Are clear aligners right for everyone?', 'No. Some movements may be better managed with braces or another approach.'], ['How long does treatment take?', 'Timing depends on the movements needed, the appliance, and how consistently it’s used.'], ['Will I need a retainer?', 'Most people do. Ask your clinician about the type of retainer and how long to wear it.']],
  },
  {
    id: 'root-canal', title: 'Root Canal Treatment', image: 'root', alt: 'Endodontic instruments alongside a model of a molar',
    description: 'Care focused on relieving discomfort and preserving your natural tooth.',
    detail: 'When the tissue inside a tooth is inflamed or infected, a dentist may recommend removing that tissue, cleaning the inside of the tooth, and sealing it. An examination determines whether this or another option is appropriate.',
    reasons: ['You have lingering sensitivity or pain when biting', 'A deep cavity or injury has affected a tooth', 'Your dentist has found signs that need further investigation'],
    benefits: [['Preserve a restorable tooth', 'Treatment may allow a suitable tooth to remain in place.'], ['Address the cause of some tooth pain', 'Removing inflamed or infected tissue may relieve symptoms related to the pulp.'], ['Plan for everyday use', 'A final restoration can help protect the treated tooth, depending on the case.']],
    steps: [['Diagnose the problem', 'Your dentist reviews symptoms, examines the tooth, and may take an X-ray.'], ['Clean and seal the canals', 'Under local anesthesia, the affected tissue is removed and the canals are cleaned and filled.'], ['Restore the tooth', 'A permanent filling or crown may be advised to protect the remaining structure.']],
    questions: [['Is the tooth numbed during treatment?', 'Local anesthesia is typically used. Tell your dentist if you’re anxious or have concerns about comfort.'], ['Will I always need a crown afterward?', 'Not always. That depends on the tooth, how much structure remains, and where it sits in your bite.'], ['What if I have swelling or severe pain?', 'Contact a dental professional promptly. For trouble breathing or swallowing, seek emergency care.']],
  },
  {
    id: 'cosmetic-dentistry', title: 'Cosmetic Dentistry', image: 'cosmetic', alt: 'An illustrative close-up of a woman’s natural smile',
    description: 'Personalized refinements that complement your natural smile.',
    detail: 'A cosmetic consultation starts with what you’d like to change. Options such as bonding, veneers, or no treatment can be compared alongside oral health, tooth structure, maintenance, and cost.',
    reasons: ['You’d like to discuss a small chip or worn edge', 'You’re curious about changing tooth shape or spacing', 'You want to compare conservative and more involved options'],
    benefits: [['Focus on specific concerns', 'Discuss changes to shape, proportion, or appearance rather than following a standard plan.'], ['Compare how much tooth is altered', 'Some options preserve more natural tooth structure than others.'], ['Account for upkeep', 'A consultation can clarify maintenance, possible repairs, and replacement over time.']],
    steps: [['Describe your goals', 'Discuss what you want to keep and what you’d like to change.'], ['Compare suitable options', 'Review oral health, possible previews, trade-offs, and cost before making a decision.'], ['Review care after treatment', 'Your dentist explains how to look after any new restorations and when to return.']],
    questions: [['What’s the difference between bonding and veneers?', 'Bonding uses resin applied to the tooth. Veneers are thin coverings that may require altering some tooth structure.'], ['Is cosmetic treatment permanent?', 'It depends on the procedure. Some changes to tooth structure are irreversible and restorations may need replacement.'], ['Can I get cosmetic treatment if I have gum disease?', 'Active gum problems usually need to be assessed and managed before elective cosmetic treatment.']],
  },
]

export const pageMeta = [
  { path: '', title: 'Modern dentistry, personal care', description: 'Explore Dentora Dental Clinic, a demonstration website for a modern dental practice.' },
  { path: 'about', title: 'About Us', description: 'Explore Dentora’s approach to personalized dental care and see the sample treatment spaces.' },
  { path: 'services', title: 'Dental Services', description: 'Browse six dental services, from routine care and checkups to implants, orthodontics, and cosmetic dentistry.' },
  { path: 'dentists', title: 'Our Dentists', description: 'Meet Dentora’s fictional dental team and see how a patient-focused practice can introduce its professionals.' },
  { path: 'contact', title: 'Contact', description: 'View sample clinic details, hours, and location, or try the Dentora contact and appointment previews.' },
  { path: 'faq', title: 'Frequently Asked Questions', description: 'Find answers about appointments, routine dental care, cosmetic options, treatments, and patient comfort.' },
  ...services.map((item) => ({ path: `services/${item.id}`, title: item.title, description: item.description })),
]

export const faqGroups: { id: string; title: string; questions: Question[] }[] = [
  { id: 'appointments', title: 'Appointments', questions: [
    ['Can I book through this website?', 'You can preview an appointment request. This demonstration does not send the request or reserve a time.'],
    ['What happens at a first visit?', 'A first visit usually includes a discussion of your dental history and goals, an exam, and time to ask questions about next steps.'],
    ['What should I bring?', 'Bring a current medication list, relevant dental records, and any questions you want to discuss.'],
  ] },
  { id: 'general-care', title: 'General Dentistry', questions: [
    services[0].questions[0], services[0].questions[1],
    ['What’s the difference between an exam and a cleaning?', 'An exam assesses oral health. A cleaning removes deposits and can happen at the same visit or separately.'],
  ] },
  { id: 'cosmetic-care', title: 'Cosmetic Dentistry', questions: [
    services[2].questions[0], services[5].questions[0],
    ['How do I choose a cosmetic treatment?', 'Discuss what you want to change, your oral health, the upkeep involved, and whether a more conservative option would suit you.'],
  ] },
  { id: 'treatments', title: 'Treatments', questions: [
    services[1].questions[0], services[4].questions[1], services[3].questions[2],
  ] },
  { id: 'patient-care', title: 'Patient Care', questions: [
    ['What if I’m anxious about treatment?', 'Tell the team before or during your visit. Ask about breaks, a stop signal, and explanations at a pace that feels comfortable.'],
    ['Can I ask for a written treatment plan?', 'Yes. A written plan can help you compare options, understand the proposed sequence, and ask questions about costs.'],
    ['Should I send symptoms through the contact form?', 'No. This demo is not monitored. For urgent concerns, contact a dental professional directly or use local emergency services when appropriate.'],
  ] },
]
