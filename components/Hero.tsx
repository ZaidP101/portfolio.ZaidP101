"use client";

import { motion } from "framer-motion";
import { MouseTracker } from "./MouseTracker";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Globe, ExternalLink, Mail, Download, Code2, Zap, Brain, Server } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <MouseTracker />
      
      <div data-parallax="0.3" className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent" />
      <div data-parallax="0.15" className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Software Engineer</span>
            <span className="w-1 h-1 rounded-full bg-primary" />
            <span className="text-sm font-medium">Full Stack Developer</span>
            <span className="w-1 h-1 rounded-full bg-primary" />
            <span className="text-sm font-medium">AI/ML Enthusiast</span>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Zaid <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Patel</span>
          </motion.h1>

          <motion.p
            className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Building scalable software systems with modern tech stacks. 
            <span className="text-primary font-medium">Nuxt.js</span>, 
            <span className="text-primary font-medium">Spring Boot</span>, 
            <span className="text-primary font-medium">React</span>, 
            <span className="text-primary font-medium">Microservices</span> & 
            <span className="text-primary font-medium">AI Integration</span>.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Button size="xl" asChild>
              <a href="#projects" className="flex items-center gap-2">
                <Code2 className="w-5 h-5" />
                View Projects
              </a>
            </Button>
            <Button size="xl" variant="outline" asChild>
              <a href="/ZaidP_Resume.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <Download className="w-5 h-5" />
                Download Resume
              </a>
            </Button>
          </motion.div>

          <motion.div
            className="mt-12 flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <Badge variant="outline" className="gap-1">
              <Brain className="w-3 h-3" />
              AI & ML
            </Badge>
            <Badge variant="outline" className="gap-1">
              <Server className="w-3 h-3" />
              Microservices
            </Badge>
            <Badge variant="outline" className="gap-1">
              <Code2 className="w-3 h-3" />
              Full Stack
            </Badge>
            <Badge variant="outline" className="gap-1">
              <Zap className="w-3 h-3" />
              Real-time Systems
            </Badge>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <StatCard icon={Globe} value="50+" label="Repositories" />
          <StatCard icon={Zap} value="4" label="Major Projects" />
          <StatCard icon={Brain} value="1" label="Year Experience" />
          <StatCard icon={Code2} value="9.1" label="MCA CGPA" />
        </motion.div>

        <motion.div
          className="mt-16 flex items-center justify-center gap-8 text-muted-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <a href="https://github.com/ZaidP101" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Globe className="w-6 h-6" />
            <span>GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/zaid-patel-ba5950222" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
            <ExternalLink className="w-6 h-6" />
            <span>LinkedIn</span>
          </a>
          <a href="mailto:zpatel044@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Mail className="w-6 h-6" />
            <span>Email</span>
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <svg className="w-6 h-6 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}

function StatCard({ icon: Icon, value, label }: { icon: React.ComponentType<{ className?: string }>; value: string; label: string }) {
  return (
    <motion.div
      className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
      whileHover={{ y: -5, boxShadow: "0 20px 40px -10px rgb(0 0 0 / 0.1)" }}
    >
      <Icon className="w-8 h-8 mx-auto text-primary mb-3" />
      <div className="text-3xl md:text-4xl font-bold text-foreground">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </motion.div>
  );
}