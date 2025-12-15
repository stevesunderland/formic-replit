import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { ArrowRight, Brain, Globe, Scan, Video, Database, CheckCircle2, Workflow } from "lucide-react";

export default function FormicCortex() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center border-b border-white/10 overflow-hidden">
        {/* Abstract Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-primary/30 bg-primary/10 text-primary text-xs font-mono uppercase tracking-wider mb-6">
                <Brain className="w-3 h-3" /> Fleet Intelligence Layer
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6">
                The AI-Powered Platform <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-200">Driving Every Deployment.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed mb-10">
                Formic Cortex is a unified workflow engine that digitizes every stage of deployment. From 3D site scanning to autonomous recovery, it leverages AI to orchestrate robot installation with unprecedented speed.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/10 pt-8">
                 {[
                   { label: "Deployment Speed", val: "10x Faster" },
                   { label: "Risk Reduction", val: "30-50%" },
                   { label: "Optimization", val: "Continuous" },
                   { label: "Integration", val: "Seamless" }
                 ].map((stat, i) => (
                   <div key={i}>
                     <div className="text-xs text-muted-foreground uppercase mb-1">{stat.label}</div>
                     <div className="text-xl font-mono text-white">{stat.val}</div>
                   </div>
                 ))}
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Floating UI Elements / Decor */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-10 top-1/4 w-64 hidden lg:block"
        >
          <div className="bg-black/80 backdrop-blur-md border border-white/10 p-4 rounded-none">
            <div className="flex items-center gap-3 mb-3 border-b border-white/10 pb-2">
              <Scan className="w-4 h-4 text-primary" />
              <span className="text-xs font-mono font-bold">SITE SCAN COMPLETE</span>
            </div>
            <div className="space-y-2">
              <div className="h-1 bg-white/10 w-full"><div className="h-full bg-primary w-[100%]" /></div>
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>Rendering 3D Model...</span>
                <span>Done</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Process Flow Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">De-Risk & Drive Continuous Improvement</h2>
            <p className="text-muted-foreground text-lg">
              Up to 30-50% of automation projects fall short. Cortex minimizes risk with AI-driven deployment managed by facility scans, SKU data, and live production footage.
            </p>
          </div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/0 via-primary/50 to-primary/0 md:-translate-x-1/2" />

            <div className="space-y-24">
              {[
                {
                  step: "01",
                  title: "Plan",
                  icon: Globe,
                  desc: "Digital twin creation and intelligent scoping.",
                  features: [
                    { title: "3D Site Scan", text: "Quick walk-around produces full-facility renderings for verification." },
                    { title: "AI Document Scan", text: "Converts customer spreadsheets/SKUs into structured data." },
                    { title: "Video Analysis", text: "Captures production processes and worker movement." },
                    { title: "Component Database", text: "Access to vetted parts and compatibility data." }
                  ]
                },
                {
                  step: "02",
                  title: "Deploy",
                  icon: Workflow,
                  desc: "Orchestrated installation and configuration.",
                  features: [
                    { title: "Simulation-Driven Config", text: "Programs generated via RoboDK integration." },
                    { title: "Recipe Programming", text: "Automated SKU recipe creation." },
                    { title: "System Validation", text: "Virtual commissioning before physical install." }
                  ]
                },
                {
                  step: "03",
                  title: "Optimize",
                  icon: CheckCircle2,
                  desc: "Continuous lifecycle management.",
                  features: [
                    { title: "Live Monitoring", text: "Real-time performance tracking." },
                    { title: "Autonomous Recovery", text: "Self-healing workflows for minor faults." },
                    { title: "Fleet Learning", text: "Insights shared across the entire Formic fleet." }
                  ]
                }
              ].map((phase, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex flex-col md:flex-row gap-8 md:gap-20 items-start ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Center Node */}
                  <div className="absolute left-[12px] md:left-1/2 md:-translate-x-1/2 w-8 h-8 bg-background border border-primary rounded-full flex items-center justify-center z-10">
                    <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                  </div>

                  {/* Content */}
                  <div className="pl-16 md:pl-0 w-full md:w-1/2 text-left">
                    <div className={`flex flex-col ${i % 2 === 1 ? 'md:items-start' : 'md:items-end'} md:text-right`}>
                      <div className="text-primary font-mono text-xl font-bold mb-2">{phase.step}</div>
                      <h3 className="text-3xl font-bold mb-4">{phase.title}</h3>
                      <p className="text-muted-foreground mb-6 max-w-sm">{phase.desc}</p>
                    </div>
                  </div>

                  {/* Feature Box */}
                  <div className="pl-16 md:pl-0 w-full md:w-1/2">
                    <div className="bg-white/5 border border-white/10 p-8 hover:border-primary/50 transition-colors">
                      <div className="grid gap-6">
                        {phase.features.map((feature, j) => (
                          <div key={j} className="group">
                            <h4 className="font-bold text-white mb-1 flex items-center gap-2">
                              <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                              {feature.title}
                            </h4>
                            <p className="text-sm text-muted-foreground pl-3.5 border-l border-white/10 group-hover:border-primary/30 transition-colors">
                              {feature.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visual Timeline / Integration Section */}
      <section className="py-24 border-t border-white/10 bg-white/[0.02]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">The Full Automation Lifecycle</h2>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
             <div className="p-8 border border-white/10 bg-background/50 backdrop-blur-sm">
               <div className="text-primary font-bold mb-4 font-mono">STEP 1</div>
               <h3 className="text-xl font-bold mb-2">Orchestration</h3>
               <p className="text-sm text-muted-foreground">Managed by <span className="text-white font-bold">Formic Core</span></p>
             </div>
             <div className="p-8 border border-primary/20 bg-primary/5 backdrop-blur-sm relative">
               <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-background text-xs font-bold px-3 py-1 uppercase">Current Focus</div>
               <div className="text-primary font-bold mb-4 font-mono">STEP 2</div>
               <h3 className="text-xl font-bold mb-2">Live Operation</h3>
               <p className="text-sm text-muted-foreground">Powered by <span className="text-white font-bold">Formic Cortex</span></p>
             </div>
             <div className="p-8 border border-white/10 bg-background/50 backdrop-blur-sm">
               <div className="text-primary font-bold mb-4 font-mono">STEP 3</div>
               <h3 className="text-xl font-bold mb-2">Continuous Improvement</h3>
               <p className="text-sm text-muted-foreground">Visualized via <span className="text-white font-bold">FPI</span></p>
             </div>
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-20 bg-primary text-background">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2 text-black">Ready to scale your workforce?</h2>
            <p className="text-black/80 text-lg">Deploy faster with the intelligence of Cortex.</p>
          </div>
          <button className="bg-black text-white px-8 py-4 font-bold hover:bg-black/80 transition-colors uppercase whitespace-nowrap">
            Start Your Transformation
          </button>
        </div>
      </section>
    </Layout>
  );
}
