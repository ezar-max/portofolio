import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  Compass,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Layers,
  MapPin,
  Rocket,
  User,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  ASPIRATIONS,
  EDUCATION_ITEMS,
  EXPERIENCES,
  GITHUB_PROFILE,
  GITHUB_PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio';
import {
  AnimatedSectionHeading,
  MotionCard,
  ParallaxAccent,
  RevealBlock,
  ScrollLiftStage,
  StaggerGrid,
} from './MotionPrimitives';

function GithubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

// GPU-lightweight specular glass aesthetic (zero per-frame framebuffer backdrop blur during scroll)
const CARD_SURFACE =
  'rounded-2xl border border-[#A1A1AA]/20 bg-gradient-to-br from-[#27272A]/62 via-[#1c1c20]/58 to-[#09090B]/68 shadow-[0_8px_24px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.09)] transition-colors duration-200 hover:border-[#A1A1AA]/45 hover:from-[#27272A]/75';

const GLASS_SUB_BOX =
  'border border-[#A1A1AA]/15 bg-[#09090B]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]';

const GLASS_PRIMARY_BTN =
  'border border-[#A1A1AA]/40 bg-gradient-to-b from-[#A1A1AA]/28 to-[#A1A1AA]/16 text-zinc-100 shadow-[0_6px_18px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A1A1AA]/70 hover:from-[#A1A1AA]/38 hover:to-[#A1A1AA]/24 hover:text-white';

const GLASS_SECONDARY_BTN =
  'border border-[#A1A1AA]/22 bg-gradient-to-b from-[#27272A]/65 to-[#18181B]/60 text-zinc-100 shadow-[0_4px_14px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.09)] transition-all duration-200 hover:border-[#A1A1AA]/55 hover:from-[#27272A]/85 hover:text-white';

export function PortfolioSections() {
  return (
    <div className="relative z-20 overflow-x-clip text-zinc-100">
      {/* 01. TENTANG SAYA */}
      <section
        id="tentang"
        className="relative flex min-h-[calc(100vh-64px)] flex-col justify-center py-6 lg:py-8"
      >
        <ParallaxAccent className="absolute -right-20 top-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(39,39,42,0.52)_0%,transparent_70%)]" />

        <ScrollLiftStage className="relative mx-auto w-full max-w-5xl px-4 sm:px-8">
          <AnimatedSectionHeading
            eyebrow="01 · TENTANG SAYA"
            title="PROFIL & IDENTITAS ENGINEER"
            description="Pelajar Rekayasa Perangkat Lunak (RPL) di SMKN 1 Gunung Putri yang aktif membangun aplikasi Full-Stack Web, Mobile, dan eksplorasi 3D Web."
          />

          <StaggerGrid className="grid gap-4 lg:grid-cols-3">
            <MotionCard direction="left" className={`${CARD_SURFACE} p-5 lg:col-span-2`}>
              <div className="flex items-center gap-2.5 text-[#A1A1AA]">
                <User className="h-4 w-4" />
                <h3 className="font-motorsport text-base tracking-wide text-zinc-100 uppercase">
                  Fredi Wahyu Ezar
                </h3>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA] sm:text-[13.5px]">
                Saya fokus membangun aplikasi yang benar-benar memecahkan masalah nyata—mulai dari
                sistem absensi guru sekolah berbasis Android &amp; REST API, platform manajemen
                sertifikasi LSP P-1, sistem perpustakaan digital dengan alur sirkulasi 7 tahap dan
                chatbot AI, hingga website pariwisata dengan CMS SPA modern.
              </p>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                <div className={`rounded-xl p-2.5 ${GLASS_SUB_BOX}`}>
                  <span className="text-[9.5px] font-bold tracking-wider text-[#A1A1AA] uppercase">
                    DOMISILI
                  </span>
                  <p className="mt-0.5 text-[11.5px] font-semibold text-zinc-100">
                    {GITHUB_PROFILE.location}
                  </p>
                </div>
                <div className={`rounded-xl p-2.5 ${GLASS_SUB_BOX}`}>
                  <span className="text-[9.5px] font-bold tracking-wider text-[#A1A1AA] uppercase">
                    SEKOLAH
                  </span>
                  <p className="mt-0.5 text-[11.5px] font-semibold text-zinc-100">
                    {GITHUB_PROFILE.school}
                  </p>
                </div>
                <div className={`rounded-xl p-2.5 ${GLASS_SUB_BOX}`}>
                  <span className="text-[9.5px] font-bold tracking-wider text-[#A1A1AA] uppercase">
                    KOMPETENSI
                  </span>
                  <p className="mt-0.5 text-[11.5px] font-semibold text-zinc-100">
                    {GITHUB_PROFILE.department}
                  </p>
                </div>
              </div>
            </MotionCard>

            <MotionCard
              direction="right"
              className="flex flex-col justify-between rounded-2xl border border-[#A1A1AA]/24 bg-gradient-to-br from-[#27272A]/68 via-[#1f1f24]/60 to-[#09090B]/70 p-5 shadow-[0_8px_28px_rgba(0,0,0,0.36),inset_0_1px_0_rgba(255,255,255,0.1)] transition-colors duration-200 hover:border-[#A1A1AA]/50"
            >
              <div>
                <div className="flex items-center gap-3">
                  <img
                    src={GITHUB_PROFILE.avatarUrl}
                    alt={`Avatar ${GITHUB_PROFILE.username}`}
                    loading="lazy"
                    decoding="async"
                    className="h-11 w-11 rounded-xl border border-[#A1A1AA]/25 bg-[#09090B]/60 object-cover shadow-xs"
                  />
                  <div>
                    <span className="inline-flex items-center gap-1 text-[9.5px] font-bold tracking-wider text-[#A1A1AA] uppercase">
                      <GithubIcon className="h-3 w-3" />
                      GITHUB PROFILE
                    </span>
                    <h3 className="font-motorsport text-base text-zinc-100">
                      @{GITHUB_PROFILE.username}
                    </h3>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div className={`rounded-xl p-2.5 text-center ${GLASS_SUB_BOX}`}>
                    <span className="font-motorsport text-xl text-zinc-100">
                      {GITHUB_PROFILE.repoCount}
                    </span>
                    <p className="text-[9.5px] font-semibold tracking-wider text-[#A1A1AA] uppercase">
                      Public Repos
                    </p>
                  </div>
                  <div className={`rounded-xl p-2.5 text-center ${GLASS_SUB_BOX}`}>
                    <span className="font-motorsport text-xl text-zinc-100">4+</span>
                    <p className="text-[9.5px] font-semibold tracking-wider text-[#A1A1AA] uppercase">
                      Tech Stacks
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={GITHUB_PROFILE.url}
                target="_blank"
                rel="noreferrer"
                className={`mt-4 flex items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-[11px] font-bold tracking-wider uppercase ${GLASS_PRIMARY_BTN}`}
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>Kunjungi GitHub</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </MotionCard>
          </StaggerGrid>
        </ScrollLiftStage>
      </section>

      {/* 02. PENDIDIKAN */}
      <section
        id="pendidikan"
        className="relative flex min-h-[calc(100vh-64px)] flex-col justify-center py-6 lg:py-8"
      >
        <ScrollLiftStage className="mx-auto w-full max-w-5xl px-4 sm:px-8">
          <AnimatedSectionHeading
            eyebrow="02 · PENDIDIKAN"
            title="REKAM JEJAK AKADEMIK & BELAJAR"
          />
          <StaggerGrid className="grid gap-4 md:grid-cols-2">
            {EDUCATION_ITEMS.map((edu, index) => (
              <MotionCard
                key={edu.institution}
                direction={index % 2 === 0 ? 'left' : 'right'}
                className={`${CARD_SURFACE} p-5`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#A1A1AA] uppercase ${GLASS_SUB_BOX}`}>
                    {edu.period}
                  </span>
                  <GraduationCap className="h-4 w-4 text-[#A1A1AA]" />
                </div>
                <h3 className="font-motorsport mt-3 text-lg text-zinc-100 uppercase">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-[11px] font-bold tracking-wide text-[#A1A1AA] uppercase">
                  {edu.major}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA] sm:text-[13px]">
                  {edu.description}
                </p>
              </MotionCard>
            ))}
          </StaggerGrid>
        </ScrollLiftStage>
      </section>

      {/* 03. PRESTASI */}
      <section
        id="prestasi"
        className="relative flex min-h-[calc(100vh-64px)] flex-col justify-center py-6 lg:py-8"
      >
        <ScrollLiftStage className="mx-auto w-full max-w-5xl px-4 sm:px-8">
          <AnimatedSectionHeading
            eyebrow="03 · PRESTASI & PENCAPAIAN"
            title="CAPAIAN KARYA TEKNIS"
          />
          <StaggerGrid className="grid gap-4 md:grid-cols-3">
            {ACHIEVEMENTS.map((item, index) => (
              <MotionCard
                key={item.title}
                direction={index % 3 === 0 ? 'left' : index % 3 === 2 ? 'right' : 'center'}
                className={`${CARD_SURFACE} p-5`}
              >
                <div className="flex items-center justify-between">
                  <span className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#A1A1AA] ${GLASS_SUB_BOX}`}>
                    {item.badge}
                  </span>
                  <Award className="h-4 w-4 text-[#A1A1AA]" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-zinc-100 sm:text-[15px]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                  {item.detail}
                </p>
              </MotionCard>
            ))}
          </StaggerGrid>
        </ScrollLiftStage>
      </section>

      {/* 04. PENGALAMAN */}
      <section
        id="pengalaman"
        className="relative flex min-h-[calc(100vh-64px)] flex-col justify-center py-6 lg:py-8"
      >
        <ScrollLiftStage className="mx-auto w-full max-w-5xl px-4 sm:px-8">
          <AnimatedSectionHeading
            eyebrow="04 · PENGALAMAN"
            title="PENGALAMAN PENGEMBANGAN"
          />
          <StaggerGrid className="grid gap-4 md:grid-cols-2">
            {EXPERIENCES.map((exp, index) => (
              <MotionCard
                key={exp.role}
                direction={index % 2 === 0 ? 'left' : 'right'}
                className={`${CARD_SURFACE} p-5`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#A1A1AA]">
                    <Briefcase className="h-3.5 w-3.5" />
                    {exp.period}
                  </span>
                </div>
                <h3 className="mt-2.5 text-base font-bold text-zinc-100">
                  {exp.role}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA] sm:text-[13px]">
                  {exp.summary}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-md px-2 py-0.5 font-mono text-[10.5px] font-semibold text-zinc-300 ${GLASS_SUB_BOX}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </MotionCard>
            ))}
          </StaggerGrid>
        </ScrollLiftStage>
      </section>

      {/* 05. KEAHLIAN */}
      <section
        id="keahlian"
        className="relative flex min-h-[calc(100vh-64px)] flex-col justify-center py-6 lg:py-8"
      >
        <ScrollLiftStage className="mx-auto w-full max-w-5xl px-4 sm:px-8">
          <AnimatedSectionHeading
            eyebrow="05 · KEAHLIAN"
            title="TECH STACK & KEMAMPUAN"
            description="Teknologi yang aktif digunakan pada seluruh repositori di github.com/ezar-max dan proyek 3D web ini."
          />
          <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group, index) => (
              <MotionCard
                key={group.title}
                direction={index % 4 < 2 ? 'left' : 'right'}
                className={`${CARD_SURFACE} p-4`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9.5px] font-bold tracking-wider text-[#A1A1AA] uppercase">
                    {group.tag}
                  </span>
                  <Layers className="h-3.5 w-3.5 text-[#A1A1AA]" />
                </div>
                <h3 className="mt-1.5 text-sm font-bold text-zinc-100">
                  {group.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-md px-2 py-0.5 text-[10.5px] font-medium text-zinc-300 ${GLASS_SUB_BOX}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </MotionCard>
            ))}
          </StaggerGrid>
        </ScrollLiftStage>
      </section>

      {/* 06. PROYEK GITHUB (6 REPOSITORY NYATA ezar-max) */}
      <section
        id="proyek"
        className="relative flex min-h-[calc(100vh-64px)] flex-col justify-center py-8 lg:py-10"
      >
        <ParallaxAccent className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(39,39,42,0.52)_0%,transparent_70%)]" />

        <ScrollLiftStage className="relative mx-auto w-full max-w-5xl px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <AnimatedSectionHeading
              eyebrow="06 · PROYEK GITHUB (@ezar-max)"
              title="REPOSITORI & KARYA NYATA"
              description="Seluruh proyek di bawah diambil langsung dari repositori publik GitHub saya (github.com/ezar-max)."
            />
            <RevealBlock delay={0.08}>
              <a
                href={GITHUB_PROFILE.url}
                target="_blank"
                rel="noreferrer"
                className={`mb-5 inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-[11px] font-bold tracking-wider uppercase hover:-translate-y-0.5 ${GLASS_SECONDARY_BTN}`}
              >
                <GithubIcon className="h-3.5 w-3.5 text-[#A1A1AA]" />
                <span>Semua Repo</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" />
              </a>
            </RevealBlock>
          </div>

          <StaggerGrid className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {GITHUB_PROJECTS.map((project, index) => (
              <MotionCard
                key={project.slug}
                direction={index % 3 === 0 ? 'left' : index % 3 === 2 ? 'right' : 'center'}
                className={`${CARD_SURFACE} group flex flex-col justify-between p-4`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-bold tracking-wider text-[#A1A1AA] uppercase ${GLASS_SUB_BOX}`}>
                      <FolderGit2 className="h-2.5 w-2.5" />
                      {project.category}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[#A1A1AA]">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-sm font-bold text-zinc-100 transition-colors duration-200 group-hover:text-[#A1A1AA] sm:text-[15px]">
                    {project.name}
                  </h3>
                  <p className="font-mono text-[10.5px] text-zinc-500">
                    ezar-max/{project.slug}
                  </p>

                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-3.5 border-t border-[#A1A1AA]/10 pt-3">
                  <div className="flex flex-wrap gap-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-zinc-300 ${GLASS_SUB_BOX}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-bold tracking-wider uppercase ${GLASS_SECONDARY_BTN}`}
                  >
                    <GithubIcon className="h-3.5 w-3.5 text-[#A1A1AA]" />
                    <span>Lihat Repository</span>
                    <ArrowUpRight className="h-3 w-3 text-[#A1A1AA]" />
                  </a>
                </div>
              </MotionCard>
            ))}
          </StaggerGrid>
        </ScrollLiftStage>
      </section>

      {/* 07. CITA-CITA */}
      <section
        id="cita-cita"
        className="relative flex min-h-[calc(100vh-64px)] flex-col justify-center py-6 lg:py-8"
      >
        <ScrollLiftStage className="mx-auto w-full max-w-5xl px-4 sm:px-8">
          <AnimatedSectionHeading
            eyebrow="07 · CITA-CITA"
            title="VISI & ARAH MASA DEPAN"
          />
          <StaggerGrid className="grid gap-4 md:grid-cols-2">
            {ASPIRATIONS.map((item, index) => (
              <MotionCard
                key={item.title}
                direction={index % 2 === 0 ? 'left' : 'right'}
                className={`${CARD_SURFACE} p-5`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-[#A1A1AA] uppercase">
                    <Compass className="h-3.5 w-3.5" />
                    {item.phase}
                  </span>
                  <Rocket className="h-4 w-4 text-[#A1A1AA]" />
                </div>
                <h3 className="mt-2.5 text-base font-bold text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA] sm:text-[13px]">
                  {item.detail}
                </p>
              </MotionCard>
            ))}
          </StaggerGrid>
        </ScrollLiftStage>
      </section>

      {/* 08. KONTAK & FOOTER */}
      <section
        id="kontak"
        className="relative flex min-h-[calc(100vh-64px)] flex-col justify-center py-6 lg:py-8"
      >
        <ParallaxAccent className="absolute right-0 top-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(39,39,42,0.52)_0%,transparent_70%)]" />

        <ScrollLiftStage className="relative mx-auto w-full max-w-5xl px-4 sm:px-8">
          <RevealBlock>
            <div className="rounded-3xl border border-[#A1A1AA]/24 bg-gradient-to-br from-[#27272A]/68 via-[#18181B]/65 to-[#09090B]/75 p-6 text-zinc-100 shadow-[0_14px_38px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.1)] sm:p-8">
              <div className="grid items-center gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <h2 className="font-motorsport text-xl tracking-wide text-zinc-100 uppercase sm:text-3xl">
                    MARI BERKOLABORASI &amp; MEMBANGUN SESUATU!
                  </h2>
                  <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                    Tertarik berdiskusi tentang proyek Full-Stack Laravel, React, Mobile Expo, atau
                    3D Web interaktif? Terhubung langsung melalui GitHub saya.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-[#A1A1AA]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {GITHUB_PROFILE.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Code2 className="h-3.5 w-3.5" />
                      {GITHUB_PROFILE.school} ({GITHUB_PROFILE.department})
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href={GITHUB_PROFILE.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold tracking-wider uppercase ${GLASS_PRIMARY_BTN}`}
                  >
                    <GithubIcon className="h-4 w-4 text-zinc-100" />
                    <span>github.com/ezar-max</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#A1A1AA]" />
                  </a>
                </div>
              </div>
            </div>

            <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#27272A] pt-5 text-xs text-[#A1A1AA]">
              <span className="font-motorsport text-sm text-zinc-100">
                FREDI<span className="text-[#A1A1AA]">.DEV</span>
              </span>
            </footer>
          </RevealBlock>
        </ScrollLiftStage>
      </section>
    </div>
  );
}
