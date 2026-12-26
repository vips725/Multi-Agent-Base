import { useEffect, useState } from "react"
import { FcGoogle } from "react-icons/fc"
import { FaGithub } from "react-icons/fa"
import { AnimatePresence, motion } from "motion/react"
import {
    ArrowRight, ArrowUp, Bot, Code2, FileText, Globe,
    ImageIcon, MessageSquare, Presentation, Sparkles, X, Zap,
} from "lucide-react"

const agents = [
    { name: "Chat", icon: MessageSquare, color: "from-violet-500 to-purple-600", glow: "shadow-violet-500/40",
      desc: "Reasoning, explanations and everyday questions with context that sticks.",
      demo: ["Explain microservices like I'm new", "Think of a restaurant: each cook handles one dish, and one waiter takes every order."] },
    { name: "Coding", icon: Code2, color: "from-cyan-400 to-blue-600", glow: "shadow-cyan-500/40",
      desc: "Debug, generate and refactor code with live artifacts you can run with.",
      demo: ["Fix the crash in my login route", "cookie-parser is never loaded. I'll add it above your router."] },
    { name: "PDF", icon: FileText, color: "from-rose-400 to-red-600", glow: "shadow-rose-500/40",
      desc: "Upload documents and ask questions answered from inside the file (RAG).",
      demo: ["What does my report conclude?", "Upload the PDF and I'll answer from what is inside it."] },
    { name: "PPT", icon: Presentation, color: "from-amber-400 to-orange-600", glow: "shadow-amber-500/40",
      desc: "Turn a topic into a structured slide deck in seconds.",
      demo: ["Make slides about solar energy", "Building a title slide and six content slides for you."] },
    { name: "Vision", icon: ImageIcon, color: "from-fuchsia-400 to-pink-600", glow: "shadow-fuchsia-500/40",
      desc: "Describe it, see it — image generation and visual understanding.",
      demo: ["A purple city at sunrise", "Turning that into a detailed image prompt, then drawing it."] },
    { name: "Search", icon: Globe, color: "from-emerald-400 to-teal-600", glow: "shadow-emerald-500/40",
      desc: "Live web search, summarised into answers you can trust.",
      demo: ["What happened in tech this week?", "Searching the web and summarising what I find."] },
]

const words = ["code", "documents", "slides", "images", "the live web", "anything"]

function useTypewriter(list) {
    const [text, setText] = useState("")
    useEffect(() => {
        let word = 0, char = 0, deleting = false, timer
        const tick = () => {
            const current = list[word]
            char += deleting ? -1 : 1
            setText(current.slice(0, char))
            let delay = deleting ? 38 : 78
            if (!deleting && char === current.length) { delay = 1500; deleting = true }
            else if (deleting && char === 0) { deleting = false; word = (word + 1) % list.length; delay = 320 }
            timer = setTimeout(tick, delay)
        }
        timer = setTimeout(tick, 400)
        return () => clearTimeout(timer)
    }, [])
    return text
}

const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.09, duration: 0.65, ease: [0.22, 1, 0.36, 1] } }),
}

export default function Landing({ onLogin }) {
    const [open, setOpen] = useState(false)
    const [tab, setTab] = useState("Chat")
    const typed = useTypewriter(words)
    const show = () => setOpen(true)
    const active = agents.find(a => a.name === tab)

    useEffect(() => {
        const id = setInterval(() => {
            setTab(prev => agents[(agents.findIndex(a => a.name === prev) + 1) % agents.length].name)
        }, 4200)
        return () => clearInterval(id)
    }, [])

    return (
        <div className="aurora relative h-screen overflow-y-auto bg-[#07070d] text-neutral-100">
            <div className="grid-bg pointer-events-none absolute inset-x-0 top-0 h-[720px]" />

            <motion.nav initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                className="sticky top-0 z-40 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-6">
                <b className="flex items-center gap-2.5 text-[17px] tracking-tight">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-lg shadow-violet-600/40">
                        <Bot size={19} className="text-white" />
                    </span>
                    Cortex<span className="gradient-text">AI</span>
                </b>
                <div className="flex items-center gap-2">
                    <a href="https://github.com/vips725/Multi-Agent-Base" target="_blank" rel="noreferrer"
                        className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-neutral-300 transition hover:bg-white/10 hover:text-white sm:flex">
                        <FaGithub size={16} /> GitHub
                    </a>
                    <button onClick={show} className="glow-btn cursor-pointer rounded-full px-5 py-2 text-sm font-semibold text-white">Log in</button>
                </div>
            </motion.nav>

            <main className="relative mx-auto w-full max-w-6xl px-5 sm:px-6">
                <section className="grid items-center gap-14 pb-16 pt-10 lg:grid-cols-[1.05fr_1fr] lg:pt-16">
                    <div>
                        <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0}
                            className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-violet-200">
                            <Sparkles size={13} /> Multi-agent platform · LangGraph routing
                        </motion.p>
                        <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}
                            className="mt-6 text-[44px] font-bold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
                            Six agents.<br />
                            <span className="gradient-text">One message box.</span>
                        </motion.h1>
                        <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2}
                            className="mt-6 max-w-lg text-lg leading-relaxed text-neutral-400">
                            Ask about <span className="caret font-semibold text-neutral-100">{typed}</span>
                            <br className="hidden sm:block" />
                            CortexAI routes every message to the right specialist — no switching tools.
                        </motion.p>
                        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3} className="mt-9 flex flex-wrap items-center gap-3">
                            <button onClick={show} className="glow-btn flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-white">
                                Start chatting <ArrowRight size={17} />
                            </button>
                            <a href="#agents" className="rounded-full border border-white/12 bg-white/[0.04] px-6 py-3.5 font-medium text-neutral-200 transition hover:bg-white/10">
                                Meet the agents
                            </a>
                        </motion.div>
                        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4}
                            className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-neutral-500">
                            <span><b className="text-neutral-100">6</b> specialist agents</span>
                            <span><b className="text-neutral-100">RAG</b> document Q&amp;A</span>
                            <span><b className="text-neutral-100">Live</b> web search</span>
                        </motion.div>
                    </div>

                    <motion.div initial={{ opacity: 0, y: 40, rotate: 1.5 }} animate={{ opacity: 1, y: 0, rotate: 0 }}
                        transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }} className="float-slow">
                        <div className="glass flex min-h-[400px] flex-col rounded-3xl p-5 sm:p-6">
                            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                                <span className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${active.color} shadow-lg ${active.glow}`}>
                                    <active.icon size={17} className="text-white" />
                                </span>
                                <div>
                                    <p className="text-sm font-semibold">{tab} agent</p>
                                    <p className="flex items-center gap-1.5 text-xs text-emerald-300">
                                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> online
                                    </p>
                                </div>
                                <Zap size={15} className="ml-auto text-violet-300" />
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="flex flex-1 flex-col">
                                    <p className="ml-auto mt-6 max-w-[85%] rounded-2xl rounded-tr-sm bg-gradient-to-br from-violet-500 to-fuchsia-600 px-4 py-2.5 text-[15px] shadow-lg shadow-violet-600/30">
                                        {active.demo[0]}
                                    </p>
                                    <div className="mt-5 flex max-w-[88%] gap-2.5">
                                        <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/8 border border-white/10">
                                            <Bot size={14} className="text-violet-300" />
                                        </span>
                                        <p className="rounded-2xl rounded-tl-sm border border-white/8 bg-white/[0.04] px-4 py-2.5 text-[15px] leading-relaxed text-neutral-200">
                                            {active.demo[1]}
                                        </p>
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            <button onClick={show}
                                className="mt-6 flex cursor-pointer items-center justify-between rounded-2xl border border-white/10 bg-black/25 p-3 pl-4 text-neutral-500 transition hover:border-violet-400/60 hover:text-neutral-300">
                                Message CortexAI
                                <span className="glow-btn rounded-full p-2 text-white"><ArrowUp size={15} /></span>
                            </button>
                        </div>
                        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                            {agents.map(a => (
                                <button key={a.name} aria-pressed={tab === a.name} onClick={() => setTab(a.name)}
                                    className={`cursor-pointer rounded-full px-4 py-1.5 text-sm transition ${tab === a.name
                                        ? "bg-white text-black font-medium shadow-lg"
                                        : "text-neutral-500 hover:bg-white/[0.06] hover:text-neutral-100"}`}>
                                    {a.name}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                </section>

                <section id="agents" className="scroll-mt-24 pb-20">
                    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="text-center">
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">A specialist for <span className="gradient-text">every task</span></h2>
                        <p className="mx-auto mt-3 max-w-xl text-neutral-400">One inbox, six brains. The router picks the right agent for each message automatically — or choose one yourself.</p>
                    </motion.div>
                    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {agents.map((a, i) => (
                            <motion.button key={a.name} variants={fadeUp} initial="hidden" whileInView="show" custom={i}
                                viewport={{ once: true, margin: "-40px" }} onClick={() => { setTab(a.name); show() }}
                                className="agent-card glass group cursor-pointer rounded-3xl p-6 text-left">
                                <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${a.color} shadow-lg ${a.glow} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
                                    <a.icon size={21} className="text-white" />
                                </span>
                                <h3 className="mt-4 text-lg font-semibold">{a.name} agent</h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">{a.desc}</p>
                                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-violet-300 opacity-0 transition group-hover:opacity-100">
                                    Try it <ArrowRight size={14} />
                                </span>
                            </motion.button>
                        ))}
                    </div>
                </section>

                <motion.section variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
                    className="glass relative mb-16 overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:px-12">
                    <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[520px] -translate-x-1/2 rounded-full bg-violet-600/30 blur-3xl" />
                    <h2 className="relative text-3xl font-bold tracking-tight sm:text-4xl">Your whole AI team, <span className="gradient-text">one login away</span></h2>
                    <p className="relative mx-auto mt-3 max-w-md text-neutral-400">Sign in with Google and start delegating to six agents in under a minute.</p>
                    <button onClick={show} className="glow-btn relative mt-7 cursor-pointer rounded-full px-8 py-3.5 font-semibold text-white">Get started free</button>
                </motion.section>
            </main>

            <footer className="relative border-t border-white/[0.06] py-8">
                <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 text-sm text-neutral-500 sm:px-6">
                    <span className="flex items-center gap-2"><Bot size={15} className="text-violet-400" /> CortexAI — Multi-Agent Platform</span>
                    <span>Built by <a className="font-medium text-neutral-300 hover:text-white" href="https://github.com/vips725" target="_blank" rel="noreferrer">Vipul Raj Shah</a></span>
                </div>
            </footer>

            <AnimatePresence>
                {open && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-5 backdrop-blur-sm" onClick={() => setOpen(false)}>
                        <motion.div role="dialog" aria-modal="true" aria-label="Log in" onClick={e => e.stopPropagation()}
                            initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="glass relative w-full max-w-sm rounded-3xl bg-[#12101c]/90 p-8">
                            <button aria-label="Close" onClick={() => setOpen(false)}
                                className="absolute right-4 top-4 cursor-pointer text-neutral-500 transition hover:text-white"><X size={18} /></button>
                            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-lg shadow-violet-600/40">
                                <Bot size={22} className="text-white" />
                            </span>
                            <h2 className="mt-5 text-2xl font-bold tracking-tight">Welcome to CortexAI</h2>
                            <p className="mt-2 text-sm leading-relaxed text-neutral-400">Six agents are waiting. Use your Google account to continue.</p>
                            <button onClick={onLogin}
                                className="mt-6 flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-white py-3 font-medium text-black transition hover:bg-neutral-200 active:scale-[0.98]">
                                <FcGoogle size={18} /> Continue with Google
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
