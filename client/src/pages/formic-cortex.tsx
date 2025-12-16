import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { Brain, Scan, CheckCircle2 } from "lucide-react";
import { CORTEX_PAGE_DATA } from "@/lib/cms-data";

export default function FormicCortex() {
  const { hero, process, impact, cta } = CORTEX_PAGE_DATA;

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
                <Brain className="w-3 h-3" /> {hero.tagline}
              </div>
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight mb-6">
                {hero.headline} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-200">Robot Deployment and Upgrade</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed mb-10">
                {hero.subheadline}
              </p>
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
          <div className="text-center max-w-4xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Formic Cortex: The Fastest Way to De-Risk and Drive Continuous Improvement on Your Production Line</h2>
            <p className="text-muted-foreground text-lg">
              Up to 30-50% of automation projects fall short. Cortex minimizes that risk with AI-driven deployment, monitoring, and autonomous recovery powered by facility scans, SKU data, and live production footage.
            </p>
          </div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/0 via-primary/50 to-primary/0 md:-translate-x-1/2" />

            <div className="space-y-24">
              {process?.map((phase, i) => (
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
                      <div className="text-primary font-mono text-xl font-bold mb-2">{phase.stepNumber}</div>
                      <h3 className="text-3xl font-bold mb-4">{phase.title}</h3>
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
            
            <div className="text-center mt-20 max-w-3xl mx-auto">
               <p className="text-xl font-medium text-white">
                 Cortex unlocks rapid robot deployment, ensuring the right system on your floor and driving higher productivity in weeks rather than months.
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Timeline / Integration Section */}
      <section className="py-24 border-t border-white/10 bg-white/[0.02]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
             <div>
               <h2 className="text-3xl md:text-4xl font-bold mb-4">{impact.headline}</h2>
               <p className="text-lg text-muted-foreground mb-8">{impact.subheadline}</p>
               
               <div className="space-y-8">
                 {impact.features.map((item, i) => (
                   <div key={i} className="border-l-2 border-white/10 pl-6 hover:border-primary transition-colors cursor-default group">
                     <h4 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">{item.title}</h4>
                     <p className="text-muted-foreground">{item.description}</p>
                   </div>
                 ))}
               </div>
             </div>

             <div className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 p-8 h-full flex flex-col justify-between">
                <div>
                   <h3 className="font-mono text-primary text-sm uppercase tracking-wider mb-6">{impact.statsHeadline}</h3>
                   
                   <ul className="space-y-3 mb-8">
                      {impact.statsList?.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm font-bold text-white">
                           <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                           {item}
                        </li>
                      ))}
                   </ul>

                   <div className="space-y-6">
                     {impact.statsData.map((stat, i) => (
                       <div key={i} className="border-b border-white/10 pb-4 last:border-0">
                         <div className="text-xs text-muted-foreground uppercase mb-1">{stat.label}</div>
                         <div className="text-xl font-mono text-white">{stat.value}</div>
                       </div>
                     ))}
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{cta.headline}</h2>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
            {cta.description}
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-12">
            <button className="bg-primary text-background px-8 py-4 font-bold hover:bg-white hover:text-background transition-colors uppercase w-full md:w-auto">
              {cta.buttonText}
            </button>
          </div>
          
          <div className="border-t border-white/10 pt-12">
            <h4 className="text-sm font-mono uppercase tracking-widest text-muted-foreground mb-6">Find the Formic Solution That’s Right For You:</h4>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm font-bold">
              {["Industrial Palletizing", "Cobot Palletizing", "Case Packing"].map((item, i) => (
                <span key={i} className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
