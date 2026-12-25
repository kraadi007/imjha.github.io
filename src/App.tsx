import Aurora from '@/components/Aurora';
import SplitText from '@/components/SplitText';
import SpotlightCard from '@/components/SpotlightCard';
import { profile } from './content';

const sections = ['about', 'work', 'contact'];

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
      <nav className="absolute inset-x-0 top-0 z-10 mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <span className="font-semibold">{profile.name}</span>
        <div className="flex gap-5 text-sm capitalize text-zinc-300">
          {sections.map(s => (
            <a key={s} href={`#${s}`} className="hover:text-white">{s}</a>
          ))}
        </div>
      </nav>

      <header className="relative flex min-h-[90svh] items-center justify-center overflow-hidden px-6 text-center">
        <div className="absolute inset-0 opacity-70">
          <Aurora colorStops={['#4f46e5', '#22d3ee', '#a855f7']} />
        </div>
        <div className="relative w-full">
          <p className="mb-4 text-sm uppercase tracking-[0.25em] text-zinc-300">{profile.role}</p>
          <SplitText tag="h1" text={profile.name} trigger="load" className="text-5xl font-bold sm:text-7xl" />
          <p className="mx-auto mt-6 max-w-xl text-lg text-zinc-300">{profile.intro}</p>
          <a href="#work" className="mt-9 inline-block rounded-full bg-white px-6 py-3 font-medium text-zinc-950 hover:bg-zinc-200">
            See my work
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        <section id="about" className="py-20">
          <h2 className="text-3xl font-semibold">About</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-zinc-400">{profile.about}</p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {profile.skills.map(skill => (
              <li key={skill} className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-zinc-300">{skill}</li>
            ))}
          </ul>
        </section>

        <section id="work" className="py-20">
          <h2 className="text-3xl font-semibold">Work</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {profile.work.map(item => (
              <SpotlightCard key={item.title} spotlightColor="#818cf8">
                <div className="p-6">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.text}</p>
                  {item.link && <a href={item.link} className="mt-4 inline-block text-sm text-indigo-300 hover:underline">View project</a>}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        <section id="contact" className="py-20">
          <h2 className="text-3xl font-semibold">Contact</h2>
          <div className="mt-6 flex flex-wrap gap-6">
            {profile.links.map(link => (
              <a key={link.label} href={link.href} className="text-zinc-300 underline underline-offset-4 hover:text-white">{link.label}</a>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-zinc-500">© {new Date().getFullYear()} {profile.name}</footer>
    </div>
  );
}
