import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { ArrowRight, Box, Cpu, Eye, Activity, RefreshCw, ShieldCheck, Zap } from "lucide-react";

export default function FormicCore() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,145,0,0.1)_0%,transparent_70%)]" />
        
        <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-primary/30 bg-primary/10 text-primary text-xs font-mono uppercase tracking-wider">
              <Cpu className="w-3 h-3" /> Embedded Robot OS
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              Intelligence at <br />
              <span className="text-primary">Every Move.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
              Formic Core is the embedded operating system that powers robot vision, sensing, motion, and real-time coordination across every robot we deploy.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="bg-primary text-background px-8 py-4 font-bold hover:bg-white hover:text-background transition-colors uppercase flex items-center gap-2">
                See Core in Action <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square bg-white/5 border border-white/10 relative overflow-hidden group">
               {/* Abstract representation of the OS */}
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 border border-primary/20 rounded-full animate-pulse flex items-center justify-center">
                    <div className="w-48 h-48 border border-primary/40 rounded-full flex items-center justify-center">
                      <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-primary">
                        <Cpu className="w-12 h-12 text-primary" />
                      </div>
                    </div>
                  </div>
               </div>
               
               {/* Data points */}
               <div className="absolute top-10 right-10 bg-black/80 border border-white/20 p-4 backdrop-blur-md text-xs font-mono">
                 <div className="text-primary mb-1">SYSTEM STATUS</div>
                 <div className="flex justify-between gap-4"><span>UPTIME</span> <span>99.9%</span></div>
                 <div className="flex justify-between gap-4"><span>LATENCY</span> <span>12ms</span></div>
               </div>

               <div className="absolute bottom-10 left-10 bg-black/80 border border-white/20 p-4 backdrop-blur-md text-xs font-mono">
                 <div className="text-primary mb-1">ACTIVE PROCESSES</div>
                 <div className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"></div> VISION MODEL</div>
                 <div className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"></div> PATH PLANNING</div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The 4 Pillars Section */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Core unifies how robots see, think, and move.</h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Formic robots don’t just repeat tasks; they can adapt in real time. Core enables machines to sense changes, decide on actions, execute precisely, and recover autonomously.
            </p>
          </div>

          <motion.div 
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10"
          >
            {[
              {
                icon: Eye,
                title: "Sense",
                items: [
                  "Box detection: Vision models for anomaly detection",
                  "Damage detection: Detects crushed boxes, label/tape failures",
                  "SKU recognition: Live SKU classification",
                  "Environmental awareness: Obstacle & human detection"
                ]
              },
              {
                icon: Activity,
                title: "Decide",
                items: [
                  "Path planning: Programs generated via pre‑deployed simulation",
                  "Object classification: Vision-based anomaly detection",
                  "Error detection: Learns from anomalies",
                  "Task prioritization: Quick changeovers between SKUs"
                ]
              },
              {
                icon: Zap,
                title: "Act",
                items: [
                  "Motion control: Robot-agnostic inverse kinematics",
                  "Gripper force: Takes EOAT limitations into account",
                  "Speed optimization: Reduces cycle time 30-50%",
                  "Safe human interaction: 1:50 robot:human ratio"
                ]
              },
              {
                icon: RefreshCw,
                title: "Recover",
                items: [
                  "Autonomous anomaly handling: Detects mis-picks & drops",
                  "Real-time self-correction: Repositions without pausing",
                  "Stateful recovery logic: Resumes precisely where left off",
                  "Minimal human intervention: Automated resets"
                ]
              }
            ].map((col, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp}
                className="bg-background p-8 group hover:bg-white/5 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                  <col.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <span className="text-primary font-mono text-sm">0{i+1}.</span> {col.title}
                </h3>
                <ul className="space-y-4">
                  {col.items.map((item, j) => (
                    <li key={j} className="text-sm text-muted-foreground flex items-start gap-3">
                      <div className="w-1 h-1 bg-white/20 mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Feature Slider / Standard */}
      <section className="py-24 border-y border-white/10 bg-white/[0.02]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">
                The New Standard for <br />
                <span className="text-primary">AI-Powered Robot OS</span>
              </h2>
              <div className="space-y-8">
                {[
                  { title: "Hardware-Agnostic", desc: "Works across robot systems (Fanuc, ABB, Kuka, Doosan) with unified control APIs." },
                  { title: "AI Learning", desc: "Vision, motion, and control continuously improve with 450,000+ hours of robot training data." },
                  { title: "Cross-Robot Coordination", desc: "Enables handoffs and fleet-level optimization via Colony 2.0." },
                  { title: "Self-Tuning", desc: "Real-time path reoptimization and autonomous anomaly recovery reduce downtime by ~70%." }
                ].map((item, i) => (
                  <div key={i} className="border-l-2 border-white/10 pl-6 hover:border-primary transition-colors cursor-default group">
                    <h4 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">{item.title}</h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 p-8 h-full flex flex-col justify-between">
              <div>
                <h3 className="font-mono text-primary text-sm uppercase tracking-wider mb-6">Real World Impact</h3>
                <div className="space-y-6">
                  {[
                    { label: "Robot Program Generation", old: "7 hrs", new: "5 mins", accent: true },
                    { label: "Fault recovery autonomy", val: ">85% of events" },
                    { label: "Downtime reduction", val: "~70%" },
                    { label: "Continuous improvement", val: "450k+ hours data" }
                  ].map((stat, i) => (
                    <div key={i} className="border-b border-white/10 pb-4 last:border-0">
                      <div className="text-xs text-muted-foreground uppercase mb-1">{stat.label}</div>
                      <div className="text-2xl font-mono">
                        {stat.old ? (
                          <span className="flex items-center gap-3">
                            <span className="opacity-50 line-through text-lg">{stat.old}</span> 
                            <ArrowRight className="w-4 h-4 text-primary" /> 
                            <span className="text-primary">{stat.new}</span>
                          </span>
                        ) : (
                          <span className="text-foreground">{stat.val}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-sm italic text-muted-foreground">
                  "The longer Core runs, the better your robots perform on your production line."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">The Robot OS Behind the Future</h2>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
            Formic Core unifies sensing, motion, and intelligent adaptation across all deployed Formic robots. 
            Combined with Cortex and FPI, it forms the operating system for automation.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button className="bg-primary text-background px-8 py-4 font-bold hover:bg-white hover:text-background transition-colors uppercase w-full md:w-auto">
              Let's Talk Formic Core
            </button>
            <button className="bg-transparent border border-white/20 text-foreground px-8 py-4 font-bold hover:bg-white/10 transition-colors uppercase w-full md:w-auto">
              View Solutions
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
