import { useState } from "react"
import { FcGoogle } from "react-icons/fc"
import { ArrowUp, Bot, X } from "lucide-react"

const demos = {
    Chat: ["Explain microservices like I’m new", "Think of a restaurant: each cook handles one dish, and one waiter takes every order."],
    Coding: ["Fix the crash in my login route", "cookie-parser is never loaded. I’ll add it above your router."],
    PDF: ["What does my report conclude?", "Upload the PDF and I’ll answer from what is inside it."],
    PPT: ["Make slides about solar energy", "Building a title slide and six content slides for you."],
    Vision: ["A purple city at sunrise", "Turning that into a detailed image prompt, then drawing it."],
    Search: ["What happened in tech this week?", "Searching the web and summarising what I find."],
}

export default function Landing({ onLogin }) {
    const [open, setOpen] = useState(false)
    const [tab, setTab] = useState("Chat")
    const show = () => setOpen(true)
    const solid = "cursor-pointer rounded-lg bg-white font-medium text-black hover:bg-neutral-200"

    return (
        <div className="flex h-screen flex-col overflow-y-auto bg-[#0e0c13] text-neutral-100">
            <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
                <b className="flex items-center gap-2"><Bot size={20} className="text-violet-400" /> CortexAI</b>
                <button onClick={show} className={`${solid} px-4 py-1.5 text-sm`}>Log in</button>
            </nav>

            <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-14 px-6 py-12 lg:grid-cols-[1.1fr_1fr]">
                <div>
                    <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight xl:text-7xl">Six agents.<br />One message box.</h1>
                    <p className="mt-6 max-w-md text-lg text-neutral-400">Code, documents, slides, images and web search, without switching tools.</p>
                    <button onClick={show} className={`${solid} mt-8 px-6 py-3`}>Start chatting</button>
                </div>

                <div>
                    <div className="flex min-h-96 flex-col rounded-xl border border-white/10 bg-white/[0.03] p-5">
                        <p className="border-b border-white/10 pb-3 text-sm text-neutral-400">{tab} agent</p>
                        <p className="ml-auto mt-5 max-w-[85%] rounded-2xl bg-violet-600 px-4 py-2.5">{demos[tab][0]}</p>
                        <p className="mt-5 max-w-[85%] text-neutral-300">{demos[tab][1]}</p>
                        <button onClick={show} className="mt-auto flex cursor-pointer items-center justify-between rounded-xl border border-white/10 p-3 pl-4 text-neutral-500 hover:border-violet-400">
                            Message CortexAI <span className="rounded-full bg-white p-1.5 text-black"><ArrowUp size={16} /></span>
                        </button>
                    </div>
                    <div className="mt-4 flex flex-wrap justify-center gap-1">
                        {Object.keys(demos).map(name => (
                            <button key={name} aria-pressed={tab === name} onClick={() => setTab(name)} className={`cursor-pointer rounded-full px-4 py-1.5 text-sm ${tab === name ? "bg-white/10" : "text-neutral-500 hover:text-neutral-200"}`}>{name}</button>
                        ))}
                    </div>
                </div>
            </main>

            {open && (
                <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-5" onClick={() => setOpen(false)}>
                    <div role="dialog" aria-modal="true" aria-label="Log in" onClick={e => e.stopPropagation()} className="relative w-full max-w-sm rounded-2xl border border-white/10 bg-[#16131d] p-8">
                        <button aria-label="Close" onClick={() => setOpen(false)} className="absolute right-4 top-4 cursor-pointer text-neutral-500 hover:text-white"><X size={18} /></button>
                        <h2 className="text-2xl font-semibold">Log in to CortexAI</h2>
                        <p className="mt-2 text-sm text-neutral-400">Use your Google account to continue.</p>
                        <button onClick={onLogin} className={`${solid} mt-6 flex w-full items-center justify-center gap-3 py-3`}><FcGoogle size={18} /> Continue with Google</button>
                    </div>
                </div>
            )}
        </div>
    )
}