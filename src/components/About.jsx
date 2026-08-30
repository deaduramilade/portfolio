import { motion, useReducedMotion } from 'framer-motion'
import { site } from '../data/site'

export default function About() {
  const reducedMotion = useReducedMotion()
  return <section id="about" className="section-wrap border-y border-white/5">
    <motion.div initial={reducedMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} className="grid gap-10 md:grid-cols-[1fr_2fr]">
      <p className="eyebrow">01 / About me</p>
      <div>
        <h2 className="heading">Building with curiosity, purpose, and a little bit of magic.</h2>
        <p className="mt-6 max-w-2xl leading-8 text-zinc-400">
          I’m <span className="text-white font-medium">{site.name}</span>, a frontend developer, AI developer, and cybersecurity researcher turning bold ideas into elegant, secure, and useful interfaces. I specialize in crafting AI-augmented and native web applications using modern developer environments like <span className="text-violet-300 font-medium">VS Code</span> and <span className="text-violet-300 font-medium">Antigravity IDE</span>.
        </p>
        <p className="mt-4 max-w-2xl leading-8 text-zinc-400">
          Based in {site.location}, my work bridges intuitive frontend engineering with security governance, risk assessments, and frameworks like <span className="text-zinc-200">NIST</span> and <span className="text-zinc-200">ISO 27001</span>. Beyond code, I actively advocate for digital security education through community initiatives, including the <span className="text-zinc-200">Cybersecurity Awareness for Schools</span> project and the <span className="text-zinc-200">ICDFA Online Cybersecurity Festival</span>.
        </p>
      </div>
    </motion.div>
  </section>
}
