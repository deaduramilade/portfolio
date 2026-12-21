import { motion, useReducedMotion } from 'framer-motion'
import { Award, CheckCircle2, Clock, ExternalLink, ShieldCheck } from 'lucide-react'
import { site } from '../data/site'

const skillGroups = [
  {
    title: 'Frontend Engineering',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Web Crypto API'],
  },
  {
    title: 'AI & Systems Development',
    skills: ['Microsoft Copilot Developer Studio', 'AI Agent Workflows', 'Python', 'AI APIs', 'VS Code', 'Antigravity IDE', 'LangChain', 'FastAPI'],
  },
  {
    title: 'Cybersecurity & GRC',
    skills: ['NIST', 'ISO 27001', 'Risk Assessment', 'Security Governance', 'Vulnerability Scanning', 'Kali Linux', 'Nmap', 'Burp Suite', 'Wireshark', 'Wazuh', 'Metasploit', 'ADB Mobile Testing'],
  },
]

export default function Skills() {
  const reducedMotion = useReducedMotion()
  const credentials = site.credentials || []

  return <section id="skills" className="section-wrap">
    <p className="eyebrow">02 / Toolkit & Credentials</p>
    <h2 className="heading mt-5 max-w-2xl">Tools, disciplines, and verified credentials.</h2>

    {/* Technical Skill Groups */}
    <div className="mt-10 grid gap-8 md:grid-cols-3">
      {skillGroups.map((group, groupIndex) => (
        <motion.div
          key={group.title}
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: reducedMotion ? 0 : groupIndex * 0.08 }}
          className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur-sm"
        >
          <h3 className="text-sm font-semibold tracking-wide text-white">{group.title}</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {group.skills.map(skill => (
              <span
                key={skill}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300 transition hover:border-violet-400/60 hover:bg-violet-400/10 hover:text-white"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>

    {/* Credentials & Certifications Showcase */}
    {credentials.length > 0 && (
      <div className="mt-16 border-t border-white/10 pt-12">
        <div className="flex items-center gap-2.5">
          <Award className="text-violet-400" size={20} />
          <h3 className="text-lg font-semibold text-white">Certifications & Credentials</h3>
        </div>
        <p className="mt-1 text-sm text-zinc-400">
          Formal credentials, industry badges, and verified coursework.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {credentials.map((cred, index) => {
            const isVerified = cred.status === 'Verified'
            return (
              <motion.div
                key={cred.id || cred.title}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: reducedMotion ? 0 : index * 0.08 }}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-violet-400/40 hover:bg-violet-400/[0.03]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-violet-300">{cred.issuer}</span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${isVerified
                        ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                        : 'border border-amber-500/30 bg-amber-500/10 text-amber-300'
                        }`}
                    >
                      {isVerified ? <CheckCircle2 size={11} /> : <Clock size={11} />}
                      {cred.status}
                    </span>
                  </div>

                  <h4 className="mt-3 text-sm font-semibold leading-snug text-white">
                    {cred.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {cred.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/5 pt-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                    <span>{cred.date}</span>
                    {cred.url || cred.verifyUrl ? (
                      <div className="flex items-center gap-3">
                        {cred.url && (
                          <a
                            href={cred.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1 font-medium transition hover:underline ${
                              cred.verifyUrl
                                ? 'text-zinc-300 hover:text-white'
                                : 'text-violet-400 hover:text-violet-300'
                            }`}
                          >
                            Certificate <ExternalLink size={12} />
                          </a>
                        )}
                        {cred.verifyUrl && (
                          <a
                            href={cred.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-violet-400 transition hover:text-violet-300 hover:underline"
                          >
                            Verify <ExternalLink size={12} />
                          </a>
                        )}
                      </div>
                    ) : (
                      <span className="text-[11px] text-zinc-600">Verification in review</span>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    )}
  </section>
}
