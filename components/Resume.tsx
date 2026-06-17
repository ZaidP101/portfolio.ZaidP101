"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Download, ExternalLink } from "lucide-react";

export function Resume() {
  return (
    <section id="resume" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="outline" className="mb-4 px-4 py-1.5 text-sm">
            Resume
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Download My{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Resume
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get a complete overview of my experience, skills, and qualifications.
          </p>
        </motion.div>

        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Card className="hover:border-primary/50 transition-all duration-300 overflow-hidden">
            <CardContent className="p-0">
              <div className="aspect-[8.5/11] w-full bg-muted relative">
                <iframe
                  src="/ZaidP_Resume.pdf#view=fitH"
                  className="absolute inset-0 w-full h-full"
                  title="Resume PDF"
                />
              </div>
            </CardContent>
          </Card>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <Button size="lg" asChild>
              <a
                href="/ZaidP_Resume.pdf"
                download
                className="flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download PDF
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a
                href="/ZaidP_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <ExternalLink className="w-5 h-5" />
                Open in New Tab
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
