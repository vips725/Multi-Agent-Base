import { useEffect, useRef, useState } from "react"
import { FcGoogle } from "react-icons/fc"
import { FaGithub } from "react-icons/fa"
import { AnimatePresence, motion, useInView } from "motion/react"
import {
    ArrowRight, Code2, FileText, Globe, ImageIcon,
    MessageSquare, Presentation, X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion"

const agents = [
    {
        id: "chat", name: "Chat", icon: MessageSquare,
        title: "Think things through",
        desc: "Explanations, planning and everyday questions, with the context of your conversation kept intact. When a request belongs to a specialist, the router hands it over automatically.",
        prompt: "Explain microservices like I'm new to backend",
        reply: "Think of a restaurant: each cook handles one dish, and one waiter takes every order. Services work the same way — small, independent, and easy to replace.",
    },
    {
        id: "coding", name: "Coding", icon: Code2,
        title: "Write and fix code",
        desc: "Debug a crash, generate a component, or refactor a route. Code comes back as a live artifact you can read, copy and preview next to the chat.",
        prompt: "Fix the crash in my login route",
        reply: "cookie-parser is never loaded, so req.cookies is undefined. Add it above your router and the crash goes away.",
    },
    {
        id: "pdf", name: "PDF", icon: FileText,
        title: "Ask your documents",
        desc: "Upload a PDF and ask questions answered from inside the file — retrieval-augmented generation over your own documents, not the open internet.",
        prompt: "What does the conclusion of this report say?",
        reply: "It recommends migrating in two phases, starting with the read-heavy services. The reasoning is on page 14.",
    },
    {
        id: "ppt", name: "PPT", icon: Presentation,
        title: "Draft a deck",
        desc: "Give it a topic and get a structured presentation back — title slide, section flow and speaker-ready content in seconds.",
        prompt: "Make slides about solar energy for a class talk",
        reply: "Building a title slide and six content slides: how panels work, costs, storage, and where the field is heading.",
    },
    {
        id: "vision", name: "Vision", icon: ImageIcon,
        title: "Describe it, see it",
        desc: "Image generation from a sentence, plus visual understanding of images you upload. Useful for mockups, diagrams and quick illustrations.",
        prompt: "A quiet reading room, late afternoon light",
        reply: "Turning that into a detailed prompt and drawing it now.",
    },
    {
        id: "search", name: "Search", icon: Globe,
        title: "Answers from the live web",
        desc: "When a question needs today's information, the search agent reads the web and summarises what it finds instead of guessing.",
        prompt: "What changed in the latest React release?",
        reply: "Searching the web and summarising the release notes for you.",
    },
]

const transcript = [
    { kind: "cmd", text: "cortex" },
    { kind: "dim", text: "CortexAI — six agents, one message box. Type a request." },
    { kind: "user", text: "my login route crashes when I read req.cookies" },
    { kind: "agent", label: "coding", text: "cookie-parser is never loaded. Adding it above your router:" },
    { kind: "code", text: "app.use(cookieParser())" },
    { kind: "user", text: "now summarise the PDF I uploaded yesterday" },
    { kind: "agent", label: "pdf", text: "Routing to the document agent. The report concludes with a two-phase migration plan…" },
    { kind: "user", text: "turn that into slides for tomorrow" },
    { kind: "agent", label: "ppt", text: "Drafting a title slide and six content slides from the summary." },
]

function Terminal() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: "-60px" })
    const [shown, setShown] = useState(0)

    useEffect(() => {
        if (!inView) return
        if (shown >= transcript.length) return
        const t = setTimeout(() => setShown(s => s + 1), shown === 0 ? 350 : 780)
        return () => clearTimeout(t)
    }, [inView, shown])

    return (
        <div ref={ref} className="overflow-hidden rounded-xl border border-[#2c2a24] bg-[#1f1e1b] shadow-[0_24px_60px_-24px_rgba(26,25,21,0.45)]">
            <div className="flex items-center gap-2 border-b border-white/[0.08] px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-[#e0655a]" />
                <span className="h-3 w-3 rounded-full bg-[#e0b45a]" />
                <span className="h-3 w-3 rounded-full bg-[#7fb069]" />
                <span className="ml-2 truncate font-mono text-xs text-[#a8a499] sm:ml-3">cortex — session</span>
            </div>
            <div className="min-h-[300px] break-words px-4 py-4 font-mono text-[12.5px] leading-[1.85] sm:min-h-[340px] sm:px-5 sm:py-5 sm:text-[13.5px] sm:leading-[1.9]">
                {transcript.slice(0, shown).map((line, i) => (
                    <motion.p key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}
                        className={
                            line.kind === "cmd" ? "text-[#faf9f5]"
                            : line.kind === "dim" ? "text-[#8a877c]"
                            : line.kind === "user" ? "mt-3 text-[#faf9f5]"
                            : line.kind === "code" ? "ml-4 text-[#a9c6a4]"
                            : "text-[#cfccc0]"
                        }>
                        {line.kind === "cmd" && <span className="mr-2 text-[#d97757]">$</span>}
                        {line.kind === "user" && <span className="mr-2 text-[#d97757]">&gt;</span>}
                        {line.kind === "agent" && (
                            <span className="mr-2 rounded border border-white/15 px-1.5 py-px text-[11px] uppercase tracking-wide text-[#e8a184]">
                                {line.label}
                            </span>
                        )}
                        {line.text}
                    </motion.p>
                ))}
                <p className="mt-3 text-[#faf9f5]">
                    <span className="mr-2 text-[#d97757]">&gt;</span>
                    <span className="term-caret" />
                </p>
            </div>
        </div>
    )
}

const fadeUp = {
    hidden: { opacity: 0, y: 18 },
    show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] } }),
}

const faqs = [
    {
        q: "How does the routing work?",
        a: "Every message goes through a LangGraph router that reads your request and sends it to the agent best suited for it — coding, documents, slides, images, search or plain chat. You can also pick an agent yourself from the composer if you already know what you need.",
    },
    {
        q: "What can I upload?",
        a: "PDFs and images. PDFs are indexed for retrieval so the document agent can answer from inside the file. Images can be discussed with the vision agent.",
    },
    {
        q: "What are artifacts?",
        a: "When the coding agent writes a small web page, it opens beside the chat as an artifact — code on one side, a live preview on the other — so you can see the result without leaving the conversation.",
    },
    {
        q: "Who built CortexAI?",
        a: "Vipul Raj Shah, a full-stack and AI engineer based in Chennai, India. The platform is open source on GitHub.",
    },
]

export default function Landing({ onLogin }) {
    const [open, setOpen] = useState(false)
    const show = () => setOpen(true)

    return (
        <div className="h-[100dvh] overflow-x-hidden overflow-y-auto bg-background text-foreground">
            {/* Nav */}
            <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
                <div className="relative mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:px-8">
                    <a href="#" className="flex items-baseline gap-2">
                        <span className="font-serif text-xl font-semibold tracking-tight sm:text-[22px]">CortexAI</span>
                        <span className="hidden font-mono text-[11px] uppercase tracking-widest text-muted-foreground sm:inline">
                            multi-agent
                        </span>
                    </a>
                    {/* VIPS — centered flex mark (mobile: absolute center) */}
                    <a href="#" aria-label="VIPS"
                        className="group absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:hidden">
                        <span className="relative font-serif text-lg font-bold tracking-[0.35em] text-foreground transition-all duration-500 ease-out group-hover:tracking-[0.55em] group-hover:text-[#D97757]">
                            VIPS
                            <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#D97757] transition-transform duration-500 ease-out group-hover:scale-x-100" />
                        </span>
                    </a>
                    <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
                        <a href="#agents" className="transition-colors hover:text-foreground">Agents</a>
                        <a href="#how" className="transition-colors hover:text-foreground">How it works</a>
                        <a href="#" aria-label="VIPS" className="group px-1">
                            <span className="relative font-serif text-xl font-bold tracking-[0.35em] text-foreground transition-all duration-500 ease-out group-hover:tracking-[0.55em] group-hover:text-[#D97757]">
                                VIPS
                                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-[#D97757] transition-transform duration-500 ease-out group-hover:scale-x-100" />
                            </span>
                        </a>
                        <a href="#faq" className="transition-colors hover:text-foreground">FAQ</a>
                    </nav>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
                            <a href="https://github.com/vips725/Multi-Agent-Base" target="_blank" rel="noreferrer">
                                <FaGithub /> GitHub
                            </a>
                        </Button>
                        <Button variant="ghost" size="sm" className="px-2.5 sm:px-4" onClick={show}>Sign in</Button>
                        <Button size="sm" className="px-3 sm:px-4" onClick={show}>Get started</Button>
                    </div>
                </div>
            </header>

            <main>
                {/* Hero */}
                <section className="mx-auto w-full max-w-6xl px-4 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-24">
                    <div className="max-w-3xl">
                        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
                            <Badge variant="accent">LangGraph routing · six specialist agents</Badge>
                        </motion.div>
                        <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}
                            className="mt-6 font-serif text-[38px] font-medium leading-[1.1] tracking-tight min-[400px]:text-[44px] sm:mt-7 sm:text-6xl lg:text-[72px]">
                            One message box.
                            <br />
                            <span className="italic text-accent">Six agents</span> behind it.
                        </motion.h1>
                        <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2}
                            className="mt-4 flex items-center gap-2.5 font-serif text-lg italic text-foreground/80 sm:mt-5 sm:text-xl">
                            <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                            Built by Vips
                        </motion.p>
                        <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2}
                            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
                            CortexAI reads each request and routes it to the right specialist —
                            coding, your documents, slides, images, the live web, or a plain
                            conversation. No switching tools, no choosing models.
                        </motion.p>
                        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3}
                            className="mt-8 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center">
                            <Button size="lg" variant="accent" className="w-full sm:w-auto" onClick={show}>
                                Start chatting <ArrowRight />
                            </Button>
                            <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                                <a href="#agents">Meet the agents</a>
                            </Button>
                        </motion.div>
                    </div>

                    <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-12 sm:mt-16">
                        <Terminal />
                        <p className="mt-4 text-center font-mono text-xs text-muted-foreground">
                            A single session, routed across three agents.
                        </p>
                    </motion.div>
                </section>

                <Separator className="mx-auto max-w-6xl" />

                {/* Agents */}
                <section id="agents" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-14 sm:px-8 sm:py-20">
                    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}
                        className="max-w-2xl">
                        <p className="font-mono text-xs uppercase tracking-widest text-accent">The agents</p>
                        <h2 className="mt-4 font-serif text-[32px] font-medium leading-tight tracking-tight sm:text-5xl">
                            A specialist for each kind of work
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                            Pick one yourself, or leave it on Auto and let the router decide
                            message by message.
                        </p>
                    </motion.div>

                    <Tabs defaultValue="chat" className="mt-12">
                        <TabsList className="grid h-auto w-full grid-cols-3 sm:inline-flex sm:w-auto sm:flex-wrap sm:justify-start">
                            {agents.map(a => (
                                <TabsTrigger key={a.id} value={a.id}>
                                    <a.icon className="h-4 w-4" /> {a.name}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                        {agents.map(a => (
                            <TabsContent key={a.id} value={a.id}>
                                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.35, ease: "easeOut" }}
                                    className="grid gap-8 pt-8 sm:pt-10 md:grid-cols-2 md:gap-16">
                                    <div>
                                        <h3 className="font-serif text-[26px] font-medium tracking-tight sm:text-3xl">{a.title}</h3>
                                        <p className="mt-4 leading-relaxed text-muted-foreground">{a.desc}</p>
                                        <Button variant="link" className="mt-5 h-auto p-0 text-accent" onClick={show}>
                                            Try the {a.name.toLowerCase()} agent <ArrowRight />
                                        </Button>
                                    </div>
                                    <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
                                        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">You</p>
                                        <p className="mt-2 font-medium">{a.prompt}</p>
                                        <Separator className="my-5" />
                                        <p className="font-mono text-xs uppercase tracking-widest text-accent">{a.name} agent</p>
                                        <p className="mt-2 leading-relaxed text-muted-foreground">{a.reply}</p>
                                    </div>
                                </motion.div>
                            </TabsContent>
                        ))}
                    </Tabs>
                </section>

                <Separator className="mx-auto max-w-6xl" />

                {/* How it works */}
                <section id="how" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-14 sm:px-8 sm:py-20">
                    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
                        <p className="font-mono text-xs uppercase tracking-widest text-accent">How it works</p>
                        <h2 className="mt-4 max-w-2xl font-serif text-4xl font-medium tracking-tight sm:text-5xl">
                            Ask once. The right agent answers.
                        </h2>
                    </motion.div>
                    <div className="mt-10 grid gap-10 sm:mt-14 md:grid-cols-3 md:gap-10">
                        {[
                            ["01", "You write one message", "A bug, a document question, a deck outline — whatever the task is, it starts in the same composer."],
                            ["02", "The router decides", "A LangGraph routing step classifies the request and hands it to the specialist built for it, with your conversation context attached."],
                            ["03", "Work comes back in place", "Answers, code artifacts with live preview, generated images and decks all land in the same thread."],
                        ].map(([n, title, body], i) => (
                            <motion.div key={n} variants={fadeUp} initial="hidden" whileInView="show" custom={i}
                                viewport={{ once: true, margin: "-60px" }}>
                                <p className="font-mono text-sm text-accent">{n}</p>
                                <h3 className="mt-3 font-serif text-2xl font-medium tracking-tight">{title}</h3>
                                <p className="mt-3 leading-relaxed text-muted-foreground">{body}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <Separator className="mx-auto max-w-6xl" />

                {/* FAQ */}
                <section id="faq" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-14 sm:px-8 sm:py-20">
                    <div className="grid gap-8 md:grid-cols-[1fr_1.6fr] md:gap-16">
                        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
                            <p className="font-mono text-xs uppercase tracking-widest text-accent">FAQ</p>
                            <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight">
                                Questions, answered plainly
                            </h2>
                        </motion.div>
                        <Accordion type="single" collapsible>
                            {faqs.map((f, i) => (
                                <AccordionItem key={f.q} value={`item-${i}`}>
                                    <AccordionTrigger>{f.q}</AccordionTrigger>
                                    <AccordionContent>{f.a}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </section>

                {/* CTA */}
                <section className="border-t border-border bg-secondary/60">
                    <div className="mx-auto w-full max-w-6xl px-4 py-14 text-center sm:px-8 sm:py-20">
                        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                            <h2 className="mx-auto max-w-2xl font-serif text-[32px] font-medium leading-tight tracking-tight sm:text-5xl">
                                Your whole AI team, <span className="italic text-accent">one login away</span>
                            </h2>
                            <p className="mx-auto mt-4 max-w-md text-muted-foreground">
                                Sign in with Google and start delegating to six agents in under a minute.
                            </p>
                            <Button size="lg" variant="accent" className="mt-8 w-full sm:w-auto" onClick={show}>
                                Get started <ArrowRight />
                            </Button>
                        </motion.div>
                    </div>
                </section>
            </main>

            <footer className="border-t border-border">
                <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-center text-sm text-muted-foreground sm:flex-row sm:px-8 sm:text-left">
                    <span className="font-serif text-base font-semibold text-foreground">CortexAI</span>
                    <span>
                        Built by{" "}
                        <a className="font-medium text-foreground underline-offset-4 hover:underline"
                            href="https://github.com/vips725" target="_blank" rel="noreferrer">
                            Vipul Raj Shah
                        </a>
                        {" "}· Chennai, India
                    </span>
                    <a className="inline-flex items-center gap-1.5 underline-offset-4 hover:text-foreground hover:underline"
                        href="https://github.com/vips725/Multi-Agent-Base" target="_blank" rel="noreferrer">
                        <FaGithub /> Source on GitHub
                    </a>
                </div>
            </footer>

            {/* Sign-in dialog */}
            <AnimatePresence>
                {open && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-[#1a1915]/45 p-4"
                        onClick={() => setOpen(false)}>
                        <motion.div role="dialog" aria-modal="true" aria-label="Sign in"
                            onClick={e => e.stopPropagation()}
                            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="relative max-h-[calc(100dvh-2rem)] w-full max-w-sm overflow-y-auto rounded-xl border border-border bg-card p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(26,25,21,0.4)]">
                            <button aria-label="Close" onClick={() => setOpen(false)}
                                className="absolute right-2 top-2 grid h-11 w-11 cursor-pointer place-items-center text-muted-foreground transition-colors hover:text-foreground">
                                <X size={18} />
                            </button>
                            <p className="font-serif text-2xl font-semibold tracking-tight">CortexAI</p>
                            <h2 className="mt-5 font-serif text-[28px] font-bold leading-tight tracking-tight">
                                Greetings from Vipul
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                Six agents are waiting. Continue with your Google account.
                            </p>
                            <Button variant="outline" className="mt-6 h-11 w-full" onClick={onLogin}>
                                <FcGoogle size={18} /> Continue with Google
                            </Button>
                            <p className="mt-4 text-center text-xs text-muted-foreground">
                                Free to start. No card required.
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
