import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  Calendar, 
  Truck, 
  CheckCircle2, 
  Droplets, 
  Wind, 
  Shirt, 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  MapPin,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Star,
  Zap,
  Package,
  CreditCard
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

const stagger = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 }
};

// SVG Map Component
const USAMap = () => {
  const highlightedStates = ["NY", "CA", "IL", "TX", "GA", "FL"];
  
  return (
    <svg viewBox="0 0 960 600" className="w-full h-auto fill-slate-200">
      {/* Simplified USA Map Paths - Just a placeholder for visual effect as full paths are huge */}
      <rect x="0" y="0" width="960" height="600" fill="transparent" />
      <path d="M150,150 L810,150 L810,450 L150,450 Z" className="fill-slate-100" />
      
      {/* City Pins */}
      {[
        { name: "New York", x: 800, y: 200 },
        { name: "Los Angeles", x: 100, y: 350 },
        { name: "Chicago", x: 600, y: 220 },
        { name: "Houston", x: 500, y: 500 },
        { name: "Atlanta", x: 720, y: 400 },
        { name: "Miami", x: 800, y: 550 },
        { name: "Dallas", x: 450, y: 450 }
      ].map((city, i) => (
        <g key={i}>
          <circle cx={city.x} cy={city.y} r="8" className="fill-brand-orange map-pin-pulse" />
          <text x={city.x + 12} y={city.y + 4} className="text-[12px] font-medium fill-brand-black">{city.name}</text>
        </g>
      ))}
    </svg>
  );
};

export default function App() {
  const [view, setView] = useState<"home" | "pricing">("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const NavLinks = () => (
    <>
      <button onClick={() => { setView("home"); setIsMenuOpen(false); }} className={`hover:text-brand-orange transition-colors font-medium ${view === "home" ? "text-brand-orange" : "text-brand-gray"}`}>Home</button>
      <button onClick={() => { setView("pricing"); setIsMenuOpen(false); }} className={`hover:text-brand-orange transition-colors font-medium ${view === "pricing" ? "text-brand-orange" : "text-brand-gray"}`}>Pricing</button>
      <a href="#locations" className="hover:text-brand-orange transition-colors text-brand-gray font-medium">Locations</a>
      <a href="#faq" className="hover:text-brand-orange transition-colors text-brand-gray font-medium">FAQs</a>
    </>
  );

  return (
    <div className="min-h-screen flex flex-col selection:bg-orange-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView("home")}>
            <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center text-brand-black">
              <Droplets className="w-6 h-6" />
            </div>
            <span className="text-2xl font-medium tracking-tighter text-brand-black font-display">Laundromart</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10 text-sm font-medium">
            <NavLinks />
            <Button variant="default" className="bg-brand-orange text-brand-black hover:bg-orange-500 font-medium px-6 shadow-none">
              Book a Pickup
            </Button>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
            >
              <div className="flex flex-col gap-4 p-6 text-lg font-medium">
                <NavLinks />
                <Button className="bg-brand-orange text-brand-black font-medium w-full h-14 shadow-none">
                  Book a Pickup
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow">
        {view === "home" ? (
          <>
            {/* HERO SECTION */}
            <section className="relative pt-20 pb-24 md:pt-32 md:pb-40 bg-white overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-left"
                  >
                    <Badge className="bg-orange-100 text-brand-orange border-none mb-6 px-4 py-1 font-medium shadow-none">Premium Laundry Service</Badge>
                    <h1 className="mb-8 font-medium text-5xl md:text-6xl lg:text-7xl">
                      Stop wasting time on laundry. We’ve already handled it.
                    </h1>
                    <p className="text-lg md:text-xl text-brand-gray mb-12 max-w-xl leading-relaxed font-normal">
                      Professional laundry care that saves you time, protects your clothes, and removes the stress from your weekly routine.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                      <Button size="lg" className="w-full sm:w-auto h-16 px-10 bg-brand-orange text-brand-black hover:bg-orange-500 text-lg font-medium shadow-none">
                        Book a Pickup
                      </Button>
                      <Button variant="outline" size="lg" className="w-full sm:w-auto h-16 px-10 text-lg font-medium border-[#989898] border-2 hover:bg-slate-50 shadow-none">
                        Call us, we’ll sort it: (XXX) XXX-XXXX
                      </Button>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                  >
                    <div className="relative z-10 rounded-3xl overflow-hidden border border-slate-100">
                      <img 
                        src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1200&q=80" 
                        alt="Clean Laundry" 
                        className="w-full h-full object-cover aspect-[4/3]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {/* Decorative elements */}
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-orange rounded-full -z-10 opacity-20" />
                    <div className="absolute -top-6 -left-6 w-24 h-24 bg-slate-100 rounded-2xl -z-10" />
                  </motion.div>
                </div>
              </div>
            </section>

            {/* SERVICES SECTION */}
            <section className="py-24 bg-slate-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div {...fadeIn} className="text-center mb-16">
                  <h2 className="text-4xl font-medium mb-4">Our Services</h2>
                  <p className="text-brand-gray font-normal">Professional care for every garment.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { title: "Wash & Fold", img: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=600&q=80", desc: "Everyday laundry handled with care." },
                    { title: "Dry Cleaning", img: "https://images.unsplash.com/photo-1521656693084-38c85888746f?auto=format&fit=crop&w=600&q=80", desc: "Specialist cleaning for delicate items." },
                    { title: "Ironing", img: "https://images.unsplash.com/photo-1489274495757-95c7c837b101?auto=format&fit=crop&w=600&q=80", desc: "Crisp, professional finish for your shirts." }
                  ].map((service, i) => (
                    <motion.div key={i} {...fadeIn} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl overflow-hidden border border-slate-100 group">
                      <div className="h-48 overflow-hidden">
                        <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                      </div>
                      <div className="p-8">
                        <h3 className="text-2xl font-medium mb-3">{service.title}</h3>
                        <p className="text-brand-gray font-normal mb-6">{service.desc}</p>
                        <Button variant="link" className="p-0 h-auto text-brand-orange font-medium hover:no-underline">Learn more →</Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* COMPARISON SECTION */}
            <section className="py-24 bg-white border-y border-slate-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div {...fadeIn} className="text-center mb-16">
                  <h2 className="text-4xl font-medium mb-4">Why spend more time and effort for worse results?</h2>
                  <p className="text-brand-gray font-normal">Most laundromats make you wait, guess, and settle. We don’t.</p>
                  <div className="w-16 h-1 bg-brand-orange mx-auto rounded-full mt-4" />
                </motion.div>

                <div className="comparison-wrapper">
                  <motion.div {...fadeIn} className="comparison-table bg-white border border-slate-200 rounded-2xl overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-slate-50">
                          <TableHead className="w-[300px] py-6 text-brand-black font-medium text-lg">Feature</TableHead>
                          <TableHead className="py-6 text-brand-gray font-normal">Typical Laundromat</TableHead>
                          <TableHead className="py-6 text-brand-orange font-medium text-lg">Laundromart</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {[
                          ["Wait Times", "You wait hours", "Done same-day"],
                          ["Cleaning Quality", "Basic cleaning", "Fabric-specific care"],
                          ["Pickup Options", "No pickup", "Pickup & delivery"],
                          ["Pricing", "Hidden costs", "Clear pricing upfront"],
                          ["Spaces", "Overcrowded", "Smooth, efficient service"],
                          ["Updates", "No updates", "Live progress updates"]
                        ].map(([feature, other, ours], i) => (
                          <TableRow key={i} className="hover:bg-orange-50/30 transition-colors">
                            <TableCell className="py-5 font-medium text-brand-black">{feature}</TableCell>
                            <TableCell className="py-5 text-brand-gray font-normal">{other}</TableCell>
                            <TableCell className="py-5 text-brand-black font-medium">
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-brand-orange" />
                                {ours}
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </motion.div>
                </div>
                
                <motion.p {...fadeIn} className="text-center mt-12 text-2xl font-display text-brand-black font-normal">
                  You’re not just paying for cleaning — <span className="text-brand-orange font-medium">you’re buying back your time.</span>
                </motion.p>
              </div>
            </section>

            {/* PROCESS SECTION */}
            <section className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div {...fadeIn} className="text-center mb-20">
                  <h2 className="text-4xl font-medium mb-4">From laundry pile to done — without your time.</h2>
                  <p className="text-brand-gray font-normal">We’ve simplified the entire process so you don’t have to think about it.</p>
                  <div className="w-16 h-1 bg-brand-orange mx-auto rounded-full mt-4" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  {[
                    { step: "01", title: "Book in seconds", desc: "No queues, no waiting around.", icon: Calendar },
                    { step: "02", title: "We handle everything", desc: "Sorted, cleaned, and treated properly.", icon: Droplets },
                    { step: "03", title: "You get it back ready", desc: "Clean, folded, and ready to wear.", icon: CheckCircle2 }
                  ].map((item, i) => (
                    <motion.div 
                      key={i} 
                      {...fadeIn}
                      transition={{ delay: i * 0.1 }}
                      className="relative text-center"
                    >
                      <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center text-brand-orange mx-auto mb-8 relative">
                        <item.icon className="w-10 h-10" />
                        <span className="absolute -top-2 -right-2 w-10 h-10 bg-brand-black text-white rounded-full flex items-center justify-center text-sm font-medium border-4 border-white">
                          {item.step}
                        </span>
                      </div>
                      <h3 className="text-2xl font-medium mb-4">{item.title}</h3>
                      <p className="text-brand-gray leading-relaxed px-4 font-normal">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
                
                <motion.p {...fadeIn} className="text-center mt-16 text-brand-gray italic font-normal">
                  You don’t do laundry anymore. You just wear clean clothes.
                </motion.p>
              </div>
            </section>

            {/* HOTSPOTS SECTION */}
            <section id="locations" className="py-24 bg-slate-50 overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                  <motion.div {...fadeIn}>
                    <h2 className="text-4xl font-medium mb-6">Available in the cities where your time matters most</h2>
                    <p className="text-lg text-brand-gray mb-10 leading-relaxed font-normal">
                      We operate in high-demand areas so you can access fast, reliable laundry service wherever you are.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        "New York", "Los Angeles", "Chicago", 
                        "Houston", "Atlanta", "Miami", "Dallas"
                      ].map((city, i) => (
                        <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-200">
                          <div className="w-2 h-2 bg-brand-orange rounded-full" />
                          <span className="font-medium text-brand-black">{city}</span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-8 text-sm text-brand-gray font-medium italic">
                      More locations. Less hassle.
                    </p>
                  </motion.div>
                  
                  <motion.div 
                    {...fadeIn}
                    className="relative bg-white p-8 rounded-3xl border border-slate-200"
                  >
                    <USAMap />
                  </motion.div>
                </div>
              </div>
            </section>

            {/* FAQ SECTION */}
            <section id="faq" className="py-24 bg-white">
              <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div {...fadeIn} className="text-center mb-16">
                  <h2 className="text-4xl font-medium mb-4">Everything you need to know before you start</h2>
                  <p className="text-brand-gray font-normal">Clear answers so you can make the right decision quickly.</p>
                  <div className="w-16 h-1 bg-brand-orange mx-auto rounded-full mt-4" />
                </motion.div>

                <motion.div {...fadeIn}>
                  <Accordion type="single" collapsible className="w-full">
                    {[
                      { q: "How long does it take?", a: "Most orders are completed the same day or within 24 hours." },
                      { q: "Do you offer pickup and delivery?", a: "Yes. Schedule directly through the site or by phone." },
                      { q: "How is pricing calculated?", a: "Pricing is based on weight and service type. No hidden fees." },
                      { q: "Do you separate clothes?", a: "Yes. Colours, fabrics, and care instructions are always handled properly." },
                      { q: "What if something is damaged?", a: "We follow strict quality control, but if anything happens, our support team resolves it quickly." },
                      { q: "Can I use my own detergent?", a: "Yes — just let us know during booking." }
                    ].map((faq, i) => (
                      <AccordionItem key={i} value={`item-${i}`} className="border-slate-100 py-2">
                        <AccordionTrigger className="text-left font-medium text-brand-black text-lg hover:text-brand-orange transition-colors">
                          {faq.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-brand-gray text-base leading-relaxed pt-2 font-normal">
                          {faq.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </motion.div>
              </div>
            </section>
          </>
        ) : (
          /* PRICING PAGE */
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-20"
              >
                <Badge className="bg-orange-100 text-brand-orange border-none mb-6 px-4 py-1 font-medium shadow-none">Simple Pricing</Badge>
                <h1 className="mb-6 font-medium">Transparent rates for every load.</h1>
                <p className="text-lg text-brand-gray max-w-2xl mx-auto font-normal">
                  No hidden fees. No surprises. Just high-quality care for your clothes.
                </p>
              </motion.div>

              <Tabs defaultValue="wash-fold" className="w-full">
                <div className="flex justify-center mb-12">
                  <TabsList className="bg-slate-100 p-1 h-14 rounded-full">
                    <TabsTrigger value="wash-fold" className="rounded-full px-8 font-medium data-[state=active]:bg-brand-orange data-[state=active]:text-brand-black">Wash & Fold</TabsTrigger>
                    <TabsTrigger value="dry-clean" className="rounded-full px-8 font-medium data-[state=active]:bg-brand-orange data-[state=active]:text-brand-black">Dry Cleaning</TabsTrigger>
                    <TabsTrigger value="ironing" className="rounded-full px-8 font-medium data-[state=active]:bg-brand-orange data-[state=active]:text-brand-black">Ironing</TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="wash-fold">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                      { title: "Standard", price: "$1.50", unit: "/ lb", desc: "Next-day delivery. Perfect for everyday clothes.", features: ["Min. 15 lbs", "Eco-friendly detergent", "Neatly folded", "Standard fabric care"] },
                      { title: "Express", price: "$2.25", unit: "/ lb", desc: "Same-day delivery. When you need it fast.", features: ["Min. 10 lbs", "Priority processing", "Premium folding", "Stain pre-treatment"], popular: true },
                      { title: "Bulk & Bedding", price: "$25.00", unit: "/ item", desc: "Fixed price for large items like comforters.", features: ["Comforters & Blankets", "Deep steam clean", "Sanitized wash", "Breathable packaging"] }
                    ].map((plan, i) => (
                      <Card key={i} className={`relative border-2 ${plan.popular ? "border-brand-orange" : "border-slate-100"}`}>
                        {plan.popular && <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-orange text-brand-black font-medium shadow-none">Most Popular</Badge>}
                        <CardHeader className="text-center pb-2">
                          <CardTitle className="text-2xl font-medium">{plan.title}</CardTitle>
                          <div className="mt-4 flex items-baseline justify-center gap-1">
                            <span className="text-4xl font-medium text-brand-black">{plan.price}</span>
                            <span className="text-brand-gray font-normal">{plan.unit}</span>
                          </div>
                          <CardDescription className="mt-4 font-normal">{plan.desc}</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-6">
                          <ul className="space-y-4 mb-8">
                            {plan.features.map((f, j) => (
                              <li key={j} className="flex items-center gap-3 text-sm font-medium text-brand-black">
                                <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                                {f}
                              </li>
                            ))}
                          </ul>
                          <Button className={`w-full h-12 font-medium shadow-none ${plan.popular ? "bg-brand-orange text-brand-black hover:bg-orange-500" : "bg-brand-black text-white hover:bg-slate-800"}`}>
                            Select Plan
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="dry-clean">
                  <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-slate-50">
                          <TableHead className="py-6 text-brand-black font-medium">Item Type</TableHead>
                          <TableHead className="py-6 text-brand-black font-medium">Price per Item</TableHead>
                          <TableHead className="py-6 text-brand-black font-medium">Turnaround</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {[
                          ["Shirts / Blouses", "$6.00", "24 Hours"],
                          ["Trousers / Skirts", "$8.00", "24 Hours"],
                          ["Dresses", "$15.00+", "48 Hours"],
                          ["Suits (2-piece)", "$22.00", "48 Hours"],
                          ["Coats / Jackets", "$18.00+", "48 Hours"],
                          ["Silk / Delicates", "$12.00+", "72 Hours"]
                        ].map(([item, price, time], i) => (
                          <TableRow key={i}>
                            <TableCell className="py-5 font-medium text-brand-black">{item}</TableCell>
                            <TableCell className="py-5 font-normal text-brand-orange">{price}</TableCell>
                            <TableCell className="py-5 text-brand-gray font-normal">{time}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </TabsContent>

                <TabsContent value="ironing">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card className="border-slate-100">
                      <CardHeader>
                        <CardTitle className="text-2xl font-medium">Iron Only</CardTitle>
                        <CardDescription className="font-normal">We iron your pre-washed clothes to perfection.</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-medium text-brand-orange mb-6">$2.50 <span className="text-sm text-brand-gray font-normal">/ item</span></div>
                        <ul className="space-y-4">
                          <li className="flex items-center gap-3 text-sm font-medium"><CheckCircle2 className="w-5 h-5 text-brand-orange" /> Hand-pressed finish</li>
                          <li className="flex items-center gap-3 text-sm font-medium"><CheckCircle2 className="w-5 h-5 text-brand-orange" /> Hanger or folded delivery</li>
                          <li className="flex items-center gap-3 text-sm font-medium"><CheckCircle2 className="w-5 h-5 text-brand-orange" /> Steam treatment</li>
                        </ul>
                      </CardContent>
                    </Card>
                    <Card className="border-brand-orange border-2">
                      <CardHeader>
                        <CardTitle className="text-2xl font-medium">Wash & Iron</CardTitle>
                        <CardDescription className="font-normal">Full service from dirty to crisp and ready.</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-medium text-brand-orange mb-6">$4.50 <span className="text-sm text-brand-gray font-normal">/ item</span></div>
                        <ul className="space-y-4">
                          <li className="flex items-center gap-3 text-sm font-medium"><CheckCircle2 className="w-5 h-5 text-brand-orange" /> Premium wash included</li>
                          <li className="flex items-center gap-3 text-sm font-medium"><CheckCircle2 className="w-5 h-5 text-brand-orange" /> Professional pressing</li>
                          <li className="flex items-center gap-3 text-sm font-medium"><CheckCircle2 className="w-5 h-5 text-brand-orange" /> Individual packaging</li>
                        </ul>
                      </CardContent>
                    </Card>
                   </div>
                </TabsContent>
              </Tabs>

              {/* SUBSCRIPTIONS */}
              <motion.div {...fadeIn} className="mt-32 bg-brand-black text-white rounded-3xl p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange opacity-20 blur-[100px] -mr-32 -mt-32" />
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <Badge className="bg-brand-orange text-brand-black font-medium mb-6 shadow-none">Subscription Plans</Badge>
                    <h2 className="text-white text-4xl font-medium mb-6">Laundry on Autopilot</h2>
                    <p className="text-slate-400 text-lg mb-8 font-normal">
                      Save up to 20% with our monthly subscription plans. Never worry about laundry day again.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-brand-orange"><Zap className="w-5 h-5" /></div>
                        <div>
                          <p className="font-medium">Weekly Pickup</p>
                          <p className="text-sm text-slate-400 font-normal">Fixed schedule, zero hassle.</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-brand-orange"><Star className="w-5 h-5" /></div>
                        <div>
                          <p className="font-medium">Priority Status</p>
                          <p className="text-sm text-slate-400 font-normal">Jump to the front of the queue.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
                    <div className="text-center mb-8">
                      <p className="text-slate-400 uppercase tracking-widest text-xs font-medium mb-2">Starting at</p>
                      <p className="text-5xl font-medium text-brand-orange">$99<span className="text-lg text-white font-normal">/mo</span></p>
                    </div>
                    <ul className="space-y-4 mb-8">
                      {["Up to 60 lbs / month", "Free Pickup & Delivery", "Premium Detergent", "Custom Care Instructions"].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm font-normal">
                          <CheckCircle2 className="w-5 h-5 text-brand-orange" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full h-14 bg-brand-orange text-brand-black font-medium hover:bg-orange-500 shadow-none">
                      Get Started
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* CONTACT SECTION */}
        <section className="py-24 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl md:text-5xl font-medium mb-8">Get your time back today</h2>
              <p className="text-lg text-brand-gray mb-12 max-w-xl mx-auto font-normal">
                Call us now or book in seconds. Your laundry doesn’t need your time anymore.
              </p>
              <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-16">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center text-brand-orange">
                    <Phone className="w-7 h-7" />
                  </div>
                  <div className="text-left">
                    <p className="text-brand-gray text-sm font-medium uppercase tracking-wider">Phone</p>
                    <p className="text-2xl font-medium text-brand-black">(XXX) XXX-XXXX</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center text-brand-orange">
                    <Clock className="w-7 h-7" />
                  </div>
                  <div className="text-left">
                    <p className="text-brand-gray text-sm font-medium uppercase tracking-wider">Email</p>
                    <p className="text-2xl font-medium text-brand-black">hello@laundromart.com</p>
                  </div>
                </div>
              </div>
              <Button size="lg" className="h-16 px-12 bg-brand-orange text-brand-black font-medium text-xl hover:bg-orange-500 shadow-none">
                Call us — we’ll take it from here: (XXX) XXX-XXXX
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-brand-orange rounded-full flex items-center justify-center text-brand-black">
                  <Droplets className="w-5 h-5" />
                </div>
                <span className="text-xl font-medium tracking-tighter text-brand-black font-display">Laundromart</span>
              </div>
              <p className="text-brand-gray leading-relaxed font-normal">
                Clean clothes. Zero hassle. Premium laundry service designed for modern life.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-brand-black mb-6 uppercase text-xs tracking-widest">Links</h4>
              <ul className="space-y-4 text-brand-gray font-medium">
                <li><button onClick={() => setView("home")} className="hover:text-brand-orange transition-colors">Services</button></li>
                <li><a href="#locations" className="hover:text-brand-orange transition-colors">Locations</a></li>
                <li><button onClick={() => setView("pricing")} className="hover:text-brand-orange transition-colors">Pricing</button></li>
                <li><a href="#faq" className="hover:text-brand-orange transition-colors">FAQs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-brand-black mb-6 uppercase text-xs tracking-widest">Contact</h4>
              <ul className="space-y-4 text-brand-gray font-medium">
                <li>(XXX) XXX-XXXX</li>
                <li>hello@laundromart.com</li>
                <li>View map above</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-brand-black mb-6 uppercase text-xs tracking-widest">Legal</h4>
              <ul className="space-y-4 text-brand-gray font-medium">
                <li>© 2026 Laundromart</li>
                <li>All rights reserved</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-100 pt-8 text-center text-sm text-brand-gray font-normal">
            <p>Designed for clarity, trust, and action.</p>
          </div>
        </div>
      </footer>

      {/* STICKY CALL BUTTON */}
      <div className="floating-call bounce-load">
        <a href="tel:+1234567890">
          <Phone className="w-4 h-4 mr-2" />
          Call Us
        </a>
      </div>
    </div>
  );
}
