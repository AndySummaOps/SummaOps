import { CheckCircle2, Mail, Quote } from 'lucide-react'
import type { TeamMember } from '@/lib/team'
import { cn } from '@/lib/utils'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export function TeamAvatar({
  member,
  className,
}: {
  member: TeamMember
  className?: string
}) {
  if (member.photo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`${basePath}${member.photo}`}
        alt={`Portret van ${member.name}`}
        className={cn('size-20 shrink-0 rounded-2xl object-cover', className)}
      />
    )
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex size-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3bc6f0] to-[#7b5be0] text-2xl font-semibold tracking-tight text-white',
        className,
      )}
    >
      {member.initials}
    </span>
  )
}

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-border bg-card/50 p-7 sm:p-9">
      <div className="flex items-center gap-5">
        <TeamAvatar member={member} />
        <div>
          <h3 className="text-xl font-semibold tracking-tight">{member.name}</h3>
          <p className="mt-1 text-sm text-primary">{member.role}</p>
        </div>
      </div>

      <p className="mt-6 text-pretty leading-relaxed text-foreground">
        {member.intro}
      </p>
      <div className="mt-4 space-y-4 text-pretty text-sm leading-relaxed text-muted-foreground">
        {member.bio.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      {member.highlights.length > 0 && (
        <ul className="mt-6 space-y-2.5">
          {member.highlights.map((h) => (
            <li
              key={h}
              className="flex items-start gap-2.5 text-sm text-muted-foreground"
            >
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
              {h}
            </li>
          ))}
        </ul>
      )}

      {member.quote && (
        <blockquote className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-5">
          <Quote className="size-5 text-primary" aria-hidden="true" />
          <p className="mt-2 text-pretty text-sm italic leading-relaxed text-foreground">
            {member.quote}
          </p>
        </blockquote>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
        {member.traits.map((t) => (
          <span
            key={t}
            className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
          >
            {t}
          </span>
        ))}
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-foreground"
          >
            <Mail className="size-4" />
            {member.email}
          </a>
        )}
      </div>
    </article>
  )
}
