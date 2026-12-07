const credentialTypes = {
  professional: 'Professional Certification',
  course: 'Course Completion Certificate',
  microsoftLearn: 'Microsoft Learn Achievement',
};

const certificates = [
  {
    title: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic Claude Academy',
    type: 'course',
    skills: ['MCP clients and servers', 'Python SDK', 'Tools, resources, and prompts'],
    verificationUrl: 'https://academy.claude.com/verify/323e11b29946c1021a76f168bcfff4b7',
  },
  {
    title: 'Model Context Protocol: Advanced topics',
    issuer: 'Anthropic Claude Academy',
    type: 'course',
    skills: ['MCP sampling', 'Notifications', 'Roots'],
  },
  {
    title: 'Foundry SDK module',
    issuer: 'Microsoft Learn',
    type: 'microsoftLearn',
    skills: ['Microsoft Foundry SDK'],
  },
  {
    title: 'Integrate MCP Tools with Azure AI Agents',
    issuer: 'Microsoft Learn',
    type: 'microsoftLearn',
    skills: ['MCP tool discovery', 'Azure AI agents', 'Tool integration'],
  },
];

export function CertificateCard({ credential }) {
  const { title, issuer, type, completionDate, skills, image, verificationUrl } = credential;

  return (
    <article className="flex min-w-0 flex-col rounded-xl border border-white/10 bg-[#17142b] p-6">
      {image && <img src={image} alt={`${title} certificate`} loading="lazy" className="mb-5 w-full rounded-lg object-contain" />}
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
            Verify certificate ↗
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
