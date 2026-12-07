import { Award } from 'lucide-react';

const credentialTypes = {
  professional: 'Professional Certification',
  course: 'Course Completion Certificate',
  microsoftLearn: 'Microsoft Learn Achievement',
  googleSkills: 'Google Skills Badge',
};

const certificates = [
  {
    title: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic Claude Academy',
    type: 'course',
    completionDate: 'Dec 5, 2026',
    image: '/certificates/claude-introduction-mcp.webp',
    imageAlt: 'Claude Academy completion badge for Introduction to Model Context Protocol, issued to Pushpa Samunuru on December 5, 2026',
    imageLayout: 'wide',
    skills: ['MCP clients and servers', 'Python SDK', 'Tools, resources, and prompts'],
    verificationUrl: 'https://academy.claude.com/verify/323e11b29946c1021a76f168bcfff4b7',
  },
  {
    title: 'Model Context Protocol: Advanced topics',
    issuer: 'Anthropic Claude Academy',
    type: 'course',
    image: 'https://academy.claude.com/og/courses/model-context-protocol-advanced-topics.png',
    imageAlt: 'Claude Academy course artwork for Model Context Protocol: Advanced topics',
    imageLayout: 'wide',
    skills: ['MCP sampling', 'Notifications', 'Roots'],
    verificationUrl: 'https://academy.claude.com/verify/e8dd666888e939298b48d52383bf6456',
  },
  {
    title: 'Develop an AI app with the Microsoft Foundry SDK',
    issuer: 'Microsoft Learn',
    type: 'microsoftLearn',
    image: 'https://learn.microsoft.com/learn/achievements/generic-badge.svg',
    completionDate: 'Dec 5, 2026',
    skills: ['Microsoft Foundry SDK'],
    verificationUrl: 'https://learn.microsoft.com/en-us/users/pushpasamunuru-7995/achievements/hvfpssn8',
  },
  {
    title: 'Integrate MCP Tools with Azure AI Agents',
    issuer: 'Microsoft Learn',
    type: 'microsoftLearn',
    image: 'https://learn.microsoft.com/learn/achievements/generic-badge.svg',
    completionDate: 'Dec 5, 2026',
    skills: ['MCP tool discovery', 'Azure AI agents', 'Tool integration'],
    verificationUrl: 'https://learn.microsoft.com/en-us/users/pushpasamunuru-7995/achievements/b3snvbmd',
  },
  {
    title: 'Modernize Infrastructure and Applications with Google Cloud',
    issuer: 'Google Skills for Partners',
    type: 'googleSkills',
    completionDate: 'Jan 29, 2024',
    skills: ['Google Cloud', 'Infrastructure and application modernization'],
    image: 'https://cdn.qwiklabs.com/iD3hmJGabeScQhGo7FHPkdJP9FNqcBawb7YNq9dysME%3D',
    verificationUrl: 'https://partner.skills.google/public_profiles/9fe85e82-5035-4fca-be6f-74dfec96ebe8/badges/7890964',
  },
  {
    title: 'Artificial Intelligence Foundations: Machine Learning',
    issuer: 'LinkedIn Learning',
    type: 'course',
    completionDate: 'Jan 3, 2026',
    skills: ['Machine Learning', 'Artificial Intelligence (AI)', 'Artificial Intelligence Foundations'],
    image: '/certificates/linkedin-ml-foundations.webp',
    imageAlt: 'LinkedIn Learning certificate of completion for Artificial Intelligence Foundations: Machine Learning',
    imageLayout: 'wide',
    verificationUrl: 'https://www.linkedin.com/learning/certificates/718eb1552e4cfce9c58b1ed18f72653faded13d57b88b34193eb0d1fdab31d3a',
  },
];

export function CertificateCard({ credential }) {
  const { title, issuer, type, completionDate, skills, image, imageAlt, imageLayout, verificationUrl } = credential;
  const wideImage = imageLayout === 'wide';

  return (
    <article className="flex min-w-0 flex-col rounded-xl border border-white/10 bg-[#17142b] p-6">
      <div className={wideImage ? "mb-5 flex aspect-[3/2] w-full items-center justify-center" : "mb-5 flex h-28 w-28 items-center justify-center"}>
        {image ? (
          <img src={image} alt={imageAlt ?? ""} loading="lazy" className={wideImage ? "max-h-full max-w-full rounded-lg object-contain" : "h-full w-full object-contain"} />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10 text-violet-300">
            <Award aria-hidden="true" size={32} />
          </div>
        )}
      </div>
      <p className="mb-2 text-sm font-medium text-violet-300">{credentialTypes[type]}</p>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-2 text-slate-300">{issuer}</p>
      {completionDate && <p className="mt-2 text-sm text-slate-400">Completed {completionDate}</p>}
      {skills?.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technical skills">
          {skills.map(skill => (
            <li key={skill} className="rounded-md border border-white/10 bg-white/[0.035] px-3 py-1.5 text-sm text-slate-200">
              {skill}
            </li>
          ))}
        </ul>
      )}
      {verificationUrl && (
        <div className="mt-auto pt-5">
          <a href={verificationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-lg border border-violet-400/50 px-4 py-2 text-sm font-semibold text-violet-200 hover:bg-white/5">
            View credential ↗
          </a>
        </div>
      )}
    </article>
  );
}

export default function Certificates() {
  return (
    <section id="certificates" aria-labelledby="certificates-title" className="scroll-mt-24 border-y border-white/10 bg-[#100e20] px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 id="certificates-title" className="mb-9 text-3xl font-bold sm:text-4xl">Certificates</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {certificates.map(credential => <CertificateCard key={credential.title} credential={credential} />)}
        </div>
      </div>
    </section>
  );
}
