import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Copy, Globe2, Download, Linkedin, Filter, ArrowRight } from "lucide-react";

// ----------------------
// CONFIG – pas dit aan
// ----------------------
const CONFIG = {
  primary: "#0b1c3a", // donkerblauw achtergrond
  primary2: "#0e3a8c", // accent blauw
  subtle: "#1b2a4b",
  text: "#e6eefc",
  // Zet hier je profielfoto-URL. Tip: upload je foto of geef een publieke URL (bijv. van je website).
  // Voor privacy en toestemming haal ik geen foto van LinkedIn voor je op.
  photoUrl: "https://placehold.co/400x400/png?text=Bernard+Donners",
};

const EXPERIENCES = [
  {
    periode: "Aug 2024 – heden",
    functie: "Lector International Business & AI",
    organisatie: "Hogeschool TIO – Amsterdam & Groningen",
    highlights: [
      "Colleges International Strategic Management, Organizational Behaviour en Business AI (jaar 3)",
      "Theoretische onderbouwing Business Administration, Applied Psychology en Change Management",
      "Ontwikkelen digitaal leiderschap & AI-competenties (roadmap, change & data management, ethiek, security)",
      "AI lab: experimenteren met LLM's en automatiseringstools",
      "Lezingen over AI als General Purpose Technology",
    ],
    tags: ["AI", "Onderwijs", "Leadership"],
  },
  {
    periode: "Mei 2011 – dec 2024",
    functie: "Founder / CEO",
    organisatie: "Iceland Cream (skyn ICELAND)",
    highlights: [
      "Data-gedreven digitale distributiestrategie voor Europa (o.a. Amazon, Bol.com, social)",
      "Lancering & opschaling Rusland naar €1M omzet (later stopgezet)",
      "Erkend door HQ New York als 'reference class' voor internationale expansie",
    ],
    tags: ["Scale-up", "E-commerce", "Digital"],
  },
  {
    periode: "Mrt 2004 – mei 2008",
    functie: "CEO Rusland",
    organisatie: "Philips – Moskou",
    highlights: [
      "Transitie van representative office naar lokale LLC met onshore bedrijfsmodel",
      "Coaching 5 BU-leiders; double digit groei (2006: 31%, 2007: 18%)",
      "B2G-domein: medisch/gezondheidszorgcontract $500M (3 jaar) met o.a. VTB",
    ],
    tags: ["Philips", "Turnaround", "B2G"],
  },
  {
    periode: "Mrt 2000 – mrt 2004",
    functie: "EVP Business Development Noord-Amerika",
    organisatie: "Philips – Sunnyvale / New York",
    highlights: [
      "Opzetten internetbusinessmodel; IP-licensing als EVP in Silicon Valley",
      "DRM & Content Protection strategie met Microsoft, Sony, Samsung, Thomson en Hollywood",
      "Hoofdonderhandelaar Philips/Gemstar alliantie (EPG monetisatie)",
      "Heronderhandelen wereldwijde settopbox-deal met AOL Time Warner (post dot-com)",
    ],
    tags: ["Philips", "Alliances", "IP"],
  },
  {
    periode: "Aug 1999 – mrt 2000",
    functie: "SVP & GM Business Group Portable Audio (US$1B)",
    organisatie: "Philips – Hong Kong",
    highlights: [
      "Introductie internetradio (eerste in de industrie) in het MP3-tijdperk",
      "Walmart-ELP model en Economic Profit Realised-doelstellingen",
      "VC-partnerships in Korea & VS – voorloper van iTunes/iPod-achtige modellen",
    ],
    tags: ["Philips", "Product", "Audio"],
  },
  {
    periode: "Aug 1996 – aug 1999",
    functie: "SVP / General Manager – Philips Fax (Europa)",
    organisatie: "Philips Austria – Wenen",
    highlights: [
      "Turnaround van verlieslatend naar marktleider met ROA >100%",
      "'Lean & mean' herstructurering; 40% FTE reductie; portfolio opschoning",
      "Duitse markt x10 (40k → 400k units); B2B telco-kanaal → 30% van resultaat",
      "Recurring revenue model (thermal transfer/inktfolie); JV met Olivetti (HP-inkjet tech)",
    ],
    tags: ["Turnaround", "Operations", "Growth"],
  },
  {
    periode: "Aug 1989 – jul 1996",
    functie: "VP/GM After Sales Car Systems Europe; Head of Product Management",
    organisatie: "Philips Deutschland – Wetzlar/Frankfurt",
    highlights: [
      "P&L BU Autoradio (€300M) en strategie/planning voor divisie (€600M)",
      "Supply chain manager (B2C: 800 FTE); 12 Europese salesorganisaties opgezet",
      "Werelds eerste retail autonavigatie gelanceerd (DE)",
      "JV Huizhou (China) – jongste Board member; LATAM JV (Famar)",
    ],
    tags: ["Philips", "Strategy", "Supply Chain"],
  },
];

const EDUCATION = [
  { periode: "Apr – jun 2024", school: "Vanderbilt University (Nashville)", titel: "Prompt Engineering Techniques, Innovative Teaching & Advanced Data Analysis" },
  { periode: "Mei – jun 2001", school: "Stanford University", titel: "Advanced Negotiations" },
  { periode: "Aug – sep 1996", school: "INSEAD (Fontainebleau)", titel: "Strategic Alliances" },
  { periode: "Mei 1985 – jun 1986", school: "IMD (Lausanne)", titel: "Managing Marketing & Sales for Senior Executives – MBA" },
  { periode: "Aug 1976 – jun 1980", school: "HTS Venlo", titel: "HTS Elektrotechniek" },
];

const SKILLS = [
  "Leiderschap", "Teambuilding", "Procesdenken", "Strategie", "Groei", "AI in bedrijfsprocessen",
  "Digitale transformatie", "Alliances", "Turnaround", "Supply chain", "E-commerce", "B2G"
];

const LANGUAGES = [
  { naam: "Nederlands", niveau: "Vloeiend" },
  { naam: "Engels", niveau: "Vloeiend" },
  { naam: "Duits", niveau: "Vloeiend" },
  { naam: "Frans", niveau: "Intermediate" },
  { naam: "Russisch", niveau: "Intermediate" },
];

const CONTACT = {
  naam: "Bernard E.M.A. Donners",
  adres: "Laan der Hesperiden 128, 1076 DX Amsterdam",
  email: "bernarddonners@me.com",
  telefoon: "+31 6 18569839",
  website: "",
  linkedin: "",
};

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full px-3 py-1 text-xs border border-white/20 bg-white/5 backdrop-blur">
      {children}
    </span>
  );
}

function Section({ id, title, children }: any) {
  return (
    <section id={id} className="w-full max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16">
      <div className="flex items-end justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{title}</h2>
      </div>
      {children}
    </section>
  );
}

export default function BernardDonnersCVSite() {
  const [filter, setFilter] = useState<string>("Alle");

  const filteredExp = useMemo(() => {
    if (filter === "Alle") return EXPERIENCES;
    return EXPERIENCES.filter((e) => e.tags.includes(filter));
  }, [filter]);

  const filters = useMemo(() => ["Alle", ...Array.from(new Set(EXPERIENCES.flatMap(e => e.tags)))], []);

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div style={{ background: `linear-gradient(180deg, ${CONFIG.primary} 0%, ${CONFIG.subtle} 100%)`, color: CONFIG.text }} className="min-h-screen w-full">
      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-white/10 backdrop-blur bg-black/30">
        <nav className="max-w-6xl mx-auto px-4 md:px-6 py-3 flex items-center gap-4 justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl" style={{ background: CONFIG.primary2 }} />
            <span className="font-semibold tracking-wide">Bernard Donners</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:opacity-80">Over</a>
            <a href="#ervaring" className="hover:opacity-80">Ervaring</a>
            <a href="#skills" className="hover:opacity-80">Vaardigheden</a>
            <a href="#education" className="hover:opacity-80">Opleiding</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" className="rounded-xl" onClick={() => window.print()}>
              <Download className="h-4 w-4 mr-2" /> Download PDF
            </Button>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="about" className="w-full max-w-6xl mx-auto px-4 md:px-6 pt-10 md:pt-16">
        <div className="grid md:grid-cols-[1.1fr_.9fr] gap-8 items-center">
          <div>
            <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="text-3xl md:text-5xl font-semibold leading-tight">
              Strategisch leider in Tech, AI & Groei
            </motion.h1>
            <p className="mt-4 text-white/80 max-w-2xl">
              25+ jaar P&L-ervaring bij Philips (EU/US/APAC), scale-ups in skincare en hedendaags Lector International Business & AI. 
              Ik bouw teams, schaal bedrijven en vertaal AI naar tastbare businesswaarde.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Pill>AI & Digital Transformation</Pill>
              <Pill>Turnaround</Pill>
              <Pill>Alliances</Pill>
              <Pill>Supply Chain</Pill>
              <Pill>E-commerce</Pill>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {CONTACT.email && (
                <Button className="rounded-xl" onClick={() => copy(CONTACT.email)}>
                  <Mail className="h-4 w-4 mr-2" /> Kopieer e-mail
                </Button>
              )}
              {CONTACT.telefoon && (
                <Button variant="outline" className="rounded-xl border-white/20 text-white" onClick={() => copy(CONTACT.telefoon)}>
                  <Phone className="h-4 w-4 mr-2" /> Kopieer telefoon
                </Button>
              )}
              {CONTACT.linkedin && (
                <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">
                  <Button variant="secondary" className="rounded-xl"><Linkedin className="h-4 w-4 mr-2" /> LinkedIn</Button>
                </a>
              )}
            </div>
          </div>
          <div className="justify-self-center">
            <div className="relative">
              <img src={CONFIG.photoUrl} alt="Bernard Donners" className="h-56 w-56 md:h-80 md:w-80 object-cover rounded-2xl ring-1 ring-white/10 shadow-2xl" />
              <div className="absolute -inset-2 rounded-3xl -z-10" style={{ background: `radial-gradient(600px 120px at 80% 10%, ${CONFIG.primary2}33, transparent)` }} />
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3 text-white/70 text-sm">
          <MapPin className="h-4 w-4" /> {CONTACT.adres}
        </div>
      </section>

      {/* ERVARING */}
      <Section id="ervaring" title="Ervaring">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1 rounded-full text-xs border ${filter === f ? "bg-white/15 border-white/30" : "bg-white/5 border-white/10 hover:bg-white/10"}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          {filteredExp.map((exp, i) => (
            <Card key={i} className="bg-white/5 border-white/10 text-white">
              <CardHeader>
                <CardTitle className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <span className="text-lg md:text-xl">{exp.functie} – <span className="text-white/80">{exp.organisatie}</span></span>
                  <span className="text-sm text-white/60">{exp.periode}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-2 mb-3">
                  {exp.tags.map((t) => (
                    <Badge key={t} variant="secondary" className="bg-white/10 text-white border-white/20">{t}</Badge>
                  ))}
                </div>
                <ul className="list-disc pl-5 space-y-1 text-white/90">
                  {exp.highlights.map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" title="Vaardigheden">
        <div className="flex flex-wrap gap-2">
          {SKILLS.map((s) => (
            <Badge key={s} variant="secondary" className="bg-white/10 text-white border-white/20 text-xs px-3 py-1 rounded-full">{s}</Badge>
          ))}
        </div>
      </Section>

      {/* OPLEIDING */}
      <Section id="education" title="Opleiding">
        <Accordion type="single" collapsible className="w-full">
          {EDUCATION.map((e, i) => (
            <AccordionItem key={i} value={`edu-${i}`}>
              <AccordionTrigger className="hover:no-underline">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between w-full">
                  <span className="text-left">{e.titel} – <span className="text-white/80">{e.school}</span></span>
                  <span className="text-sm text-white/60">{e.periode}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-white/80">{e.school} • {e.periode}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      {/* TALEN */}
      <Section id="languages" title="Talen">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {LANGUAGES.map((l, i) => (
            <div key={i} className="flex items-center justify-between rounded-xl px-4 py-3 bg-white/5 border border-white/10">
              <span>{l.naam}</span>
              <span className="text-white/70 text-sm">{l.niveau}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" title="Contact">
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-white/5 border-white/10 text-white">
            <CardHeader>
              <CardTitle>Contactgegevens</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-white/90">
              <div className="flex items-center gap-3"><Mail className="h-4 w-4" /><a href={`mailto:${CONTACT.email}`} className="hover:underline">{CONTACT.email}</a></div>
              <div className="flex items-center gap-3"><Phone className="h-4 w-4" /><a href={`tel:${CONTACT.telefoon.replace(/\s/g,'')}`} className="hover:underline">{CONTACT.telefoon}</a></div>
              <div className="flex items-center gap-3"><MapPin className="h-4 w-4" />{CONTACT.adres}</div>
              {CONTACT.website && (<div className="flex items-center gap-3"><Globe2 className="h-4 w-4" /><a href={CONTACT.website} className="hover:underline" target="_blank" rel="noreferrer">{CONTACT.website}</a></div>)}
              {CONTACT.linkedin && (<div className="flex items-center gap-3"><Linkedin className="h-4 w-4" /><a href={CONTACT.linkedin} className="hover:underline" target="_blank" rel="noreferrer">LinkedIn</a></div>)}
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 text-white">
            <CardHeader>
              <CardTitle>Stuur een bericht</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="grid gap-3" onSubmit={(e) => { e.preventDefault(); alert("Bedankt! Je bericht is verzonden."); }}>
                <Input placeholder="Naam" className="bg-white/10 border-white/20 text-white placeholder:text-white/60" required />
                <Input type="email" placeholder="E-mail" className="bg-white/10 border-white/20 text-white placeholder:text-white/60" required />
                <Textarea placeholder="Bericht" className="bg-white/10 border-white/20 text-white placeholder:text-white/60" rows={5} required />
                <Button type="submit" className="rounded-xl">Verstuur <ArrowRight className="h-4 w-4 ml-2" /></Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 mt-12">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 text-white/60 text-sm">
          © {new Date().getFullYear()} Bernard Donners. Alle rechten voorbehouden.
        </div>
      </footer>
    </div>
  );
}
