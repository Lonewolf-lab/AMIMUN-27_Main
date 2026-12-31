export type Committee = {
  name: string;
  fullName: string;
  slug: string;
  logo: string;
  mode: "Online" | "Offline";
  info: string;
  agendaLabel?: "Agenda" | "Description";
  agenda: string;
};

export const ONLINE_COMMITTEES: Committee[] = [
  {
    name: "ECOSOC",
    fullName: "United Nations Economic and Social Council",
    slug: "ecosoc",
    logo: "/committees/ecosoc.png",
    mode: "Online",
    info: "One of the six principal organs of the United Nations, ECOSOC coordinates international economic, social, cultural, and environmental policy. It serves as the UN's central forum for advancing sustainable development, building consensus among member states, and bridging global economic divides.",
    agenda:
      "Deliberating Global Strategies to Correct Structural Economic Inequality: Climate Finance and the Global South.",
  },
  {
    name: "WHO",
    fullName: "World Health Organization",
    slug: "who",
    logo: "/committees/WHO.png",
    mode: "Online",
    info: "The specialized agency of the United Nations responsible for international public health, the WHO directs global health responses, sets evidence-based standards, monitors emerging disease threats, and coordinates equitable access to medicines, vaccines, and resilient healthcare systems worldwide.",
    agenda:
      "Strengthening Global Health Governance: Recalibrating Pandemic Surveillance, Pathogen Data-Sharing Obligations, and Equitable Vaccine Access in a Post-COVID World.",
  },
  {
    name: "UNODC",
    fullName: "United Nations Office on Drugs and Crime",
    slug: "unodc",
    logo: "/committees/unodc.png",
    mode: "Online",
    info: "UNODC assists member states in combating illicit drugs, transnational organized crime, corruption, and terrorism. Through research, legislative guidance, and cross-border law enforcement cooperation, it helps nations build fairer justice systems and disrupt global trafficking networks.",
    agenda:
      "Confronting the Synthetic Opioid Threat: Precursor Chemical Diplomacy, Cartel Networks, and the Geopolitics of the Global Fentanyl Crisis.",
  },
];

export const OFFLINE_COMMITTEES: Committee[] = [
  {
    name: "UNCTC",
    fullName: "United Nations Counter-Terrorism Committee",
    slug: "unctc",
    logo: "/committees/unctc.svg",
    mode: "Offline",
    info: "Established by UN Security Council Resolution 1373 following the September 2001 attacks, the Counter-Terrorism Committee monitors member states' efforts to prevent terrorist acts. It works to strengthen national legal frameworks, choke off terror financing, tighten border controls, and foster international intelligence and judicial cooperation.",
    agenda:
      "Strengthening the Global Counter-Terrorism Framework: Curbing Terror Financing Networks and Advancing International Legal Cooperation under UNSC Resolution 1373.",
  },
  {
    name: "UNOOSA",
    fullName: "United Nations Office for Outer Space Affairs",
    slug: "unoosa",
    logo: "/committees/unoosa.svg",
    mode: "Offline",
    info: "UNOOSA promotes international cooperation in the peaceful uses and exploration of outer space. It supports the implementation of international space law, facilitates global access to space science and technology, and works to preserve a safe, secure, and sustainable orbital environment for all nations.",
    agenda:
      "Deliberating the Weaponization and Militarization of Outer Space: Anti-Satellite Weapons, Orbital Warfare, and the Future of Global Space Security.",
  },
  {
    name: "UNGA-SOCHUM",
    fullName:
      "United Nations General Assembly – Social, Humanitarian and Cultural Committee",
    slug: "unga-sochum",
    logo: "/committees/unga-sochum.svg",
    mode: "Offline",
    info: "The Third Committee of the UN General Assembly examines fundamental questions of human rights, humanitarian affairs, and social development. Its debates address refugee protection, indigenous rights, the advancement of women, protection of children, and the elimination of racial and religious discrimination.",
    agenda:
      "Non-Refoulement Under Siege: Examining Europe's Migration and Asylum Pact and the Global Retreat from Refugee Protection Norms.",
  },
  {
    name: "UNICEF",
    fullName: "United Nations Children's Fund",
    slug: "unicef",
    logo: "/committees/unicef.png",
    mode: "Offline",
    info: "Guided by the Convention on the Rights of the Child, UNICEF works in over 190 countries and territories to protect the rights, safety, and well-being of every child. It delivers humanitarian aid, expands access to quality education and healthcare, and safeguards vulnerable youth from exploitation and harm.",
    agenda:
      "Safeguarding Childhood in an Age of Conflict and Connectivity: Ensuring Access to Education in Conflict Zones and Protecting Children in Digital Spaces.",
  },
  {
    name: "UNHRC",
    fullName: "United Nations Human Rights Council",
    slug: "unhrc",
    logo: "/committees/unhrc.png",
    mode: "Offline",
    info: "An intergovernmental body within the United Nations system, the UNHRC is responsible for promoting and protecting human rights around the globe. It investigates violations, conducts Universal Periodic Reviews of every member state's human rights record, and issues resolutions addressing urgent rights crises.",
    agenda:
      "Protecting Fundamental Freedoms in a Surveilled World: The Right to Privacy in the Digital Era and the Persecution of Ethnic and Religious Minorities.",
  },
  {
    name: "Lok Sabha",
    fullName: "Lok Sabha — House of the People",
    slug: "lok-sabha",
    logo: "/committees/lok%20sabha.png",
    mode: "Offline",
    info: "The lower house of India's bicameral Parliament, the Lok Sabha represents the citizens of India through directly elected Members of Parliament. It drafts and passes national legislation, oversees the union executive, debates constitutional questions, and shapes India's domestic and federal policy direction.",
    agenda:
      "Deliberating the Delimitation of Parliamentary Constituencies and the Implementation of the Women's Reservation Bill: Federalism, Representation, and the Future of India's Electoral Architecture.",
  },
  {
    name: "UNGA-ECOFIN",
    fullName:
      "United Nations General Assembly – Economic and Financial Committee",
    slug: "unga-ecofin",
    logo: "/committees/unga-ecofin.svg",
    mode: "Offline",
    info: "The Second Committee of the UN General Assembly focuses on global economic policy, financial stability, international trade, debt sustainability, and development financing. It brings member states together to address macroeconomic challenges and build inclusive, resilient global financial systems.",
    agenda:
      "Regulating Central Bank Digital Currencies and Fintech Innovation: Balancing Financial Inclusion with Systemic Risk.",
  },
  {
    name: "UNGA-DISEC",
    fullName:
      "United Nations General Assembly – Disarmament and International Security Committee",
    slug: "unga-disec",
    logo: "/committees/unga-disec.png",
    mode: "Offline",
    info: "The First Committee of the UN General Assembly addresses disarmament, global threats, and challenges to international peace and security. It deliberates treaties and norms on weapons of mass destruction, conventional arms control, emerging military technologies, and international security frameworks.",
    agenda:
      "Reassessing the Global Disarmament Architecture: Nuclear Non-Proliferation, the Militarization of Outer Space, and the Regulation of Autonomous Weapons and Cyberwarfare.",
  },
  {
    name: "UNCSW",
    fullName: "United Nations Commission on the Status of Women",
    slug: "uncsw",
    logo: "/committees/uncsw.png",
    mode: "Offline",
    info: "The principal global intergovernmental body dedicated exclusively to gender equality and the empowerment of women, UNCSW evaluates global progress under the Beijing Declaration and Platform for Action, sets international standards, and formulates policies to protect women's rights and bodily autonomy.",
    agenda:
      "Deliberating Universal Access to Safe and Legal Abortion Amid the Global Rollback of Reproductive Rights.",
  },
  {
    name: "AIPPM",
    fullName: "All India Political Parties Meet",
    slug: "aippm",
    logo: "/committees/aippm.svg",
    mode: "Offline",
    info: "A dynamic Indian political forum modeled on multi-party consultations outside formal parliamentary procedure, AIPPM brings together representatives across the political spectrum to engage in sharp, uninhibited debate on national governance, constitutional reform, and pressing socio-political issues.",
    agenda:
      "Deliberating Caste Equity in Contemporary India: The 2027 Caste Census, Reservation Reform, and the Politics of Social Justice in Post-Mandal Era.",
  },
  {
    name: "IP",
    fullName: "International Press",
    slug: "ip",
    logo: "/committees/ip.png",
    mode: "Offline",
    info: "Serving as the independent fourth estate of AMIMUN'27, the International Press observes committee proceedings, holds delegates accountable, conducts press conferences and interviews, and captures the spirit of debate through sharp reporting, editorial commentary, visual storytelling, and satire.",
    agendaLabel: "Description",
    agenda:
      "International Press will include Journalists, Caricaturists and Photographers.",
  },
];

export const ALL_COMMITTEES: Committee[] = [
  ...OFFLINE_COMMITTEES,
  ...ONLINE_COMMITTEES,
];

export function getCommitteeBySlug(slug: string): Committee | undefined {
  return ALL_COMMITTEES.find((committee) => committee.slug === slug);
}
