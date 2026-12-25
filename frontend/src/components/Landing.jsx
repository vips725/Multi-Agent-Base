import { useState } from "react"
import { FcGoogle } from "react-icons/fc"
import { Bot, X } from "lucide-react"

const demos = {
    Chat: ["Explain microservices like I’m new", "Think of a restaurant: each cook handles one dish, and one waiter takes every order."],
    Coding: ["Fix the crash in my login route", "cookie-parser is never loaded. I’ll add it above your router."],
    PDF: ["What does my report conclude?", "Upload the PDF and I’ll answer from what is inside it."],
    PPT: ["Make slides about solar energy", "Building a title slide and six content slides for you."],
    Vision: ["A purple city at sunrise", "Turning that into a detailed image prompt, then drawing it."],
    Search: ["What happened in tech this week?", "Searching the web and summarising what I find."],
}

const steps = [
    ["Ask in plain words", "Type, speak or attach a file. No commands to learn."],
    ["The right agent picks it up", "Leave it on Auto, or choose the agent yourself."],
    ["Take the result with you", "Copy the code or download your slides, PDF or image."],
]

const faqs = [
    ["Do I need an account?", "Just sign in with Google."],
    ["Can I choose the agent?", "Yes. Pick one above the message box, or leave it on Auto."],
    ["Does it work on my phone?", "Yes, it runs in your mobile browser."],
]

export default function Landing({ onLogin }) {
    const [open, setOpen] = useState(false)
    const [tab, setTab] = useState("Coding")
    const show = () => setOpen(true)

    return (
        <div className="clay-page h-screen overflow-y-auto">
            <nav className="clay mx-auto mt-4 flex w-[92%] max-w-5xl items-center justify-between py-2 pl-5 pr-2">
                <b className="flex items-center gap-2"><Bot size={22} /> CortexAI</b>
                <div className="hidden gap-8 text-sm font-semibold sm:flex"><a href="#how">How it works</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a></div>
                <button onClick={show} className="clay-btn px-5 py-2 text-sm">Log in</button>
            </nav>

            <header className="mx-auto max-w-3xl px-5 pt-20 text-center">
                <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">Say it once. An agent takes it from there.</h1>
                <p className="mx-auto mt-6 max-w-xl text-lg opacity-75">CortexAI writes code, reads PDFs, builds slides, draws images and searches the web from one chat box.</p>
                <button onClick={show} className="clay-btn mt-8 px-8 py-4 text-lg">Start chatting</button>
            </header>

            {/* interactive demo window */}
            <section className="mx-auto mt-16 max-w-3xl px-4">
                <div className="mb-4 flex flex-wrap justify-center gap-3">
                    {Object.keys(demos).map(name => (
                        <button key={name} aria-pressed={tab === name} onClick={() => setTab(name)} className={`${tab === name ? "clay-btn" : "clay cursor-pointer"} px-5 py-2 text-sm font-semibold`}>{name}</button>
                    ))}
                </div>
                <div className="clay-dark min-h-64 p-6 text-left">
                    <div className="mb-6 flex gap-2">{[1, 2, 3].map(i => <span key={i} className="size-3 rounded-full bg-[#b98af0]" />)}</div>
                    <p className="clay-btn ml-auto w-fit max-w-[85%] px-5 py-3 cursor-default">{demos[tab][0]}</p>
                    <p className="clay-bubble mt-5 w-fit max-w-[85%] px-5 py-3">{demos[tab][1]}</p>
                </div>
            </section>

            <section id="how" className="mx-auto max-w-5xl px-5 pt-28">
                <h2 className="text-4xl font-extrabold">How it works</h2>
                <ol className="mt-8 grid gap-6 md:grid-cols-3">
                    {steps.map(([title, text], i) => (
                        <li key={title} className="clay p-7"><span className="clay-btn grid size-11 place-items-center">{i + 1}</span><h3 className="mt-5 text-xl font-bold">{title}</h3><p className="mt-2 opacity-75">{text}</p></li>
                    ))}
                </ol>
            </section>

            <section id="pricing" className="mx-auto max-w-3xl px-5 pt-28">
                <h2 className="text-4xl font-extrabold">Pricing</h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    {[["Starter", "₹199"], ["Pro", "₹499"]].map(([name, price]) => (
                        <div key={name} className="clay p-8"><h3 className="font-bold">{name}</h3><p className="my-4 text-5xl font-extrabold">{price}</p><button onClick={show} className="clay-btn w-full py-3">Choose {name}</button></div>
                    ))}
                </div>
            </section>

            <section id="faq" className="mx-auto max-w-3xl space-y-4 px-5 py-28">
                <h2 className="text-4xl font-extrabold">Questions</h2>
                {faqs.map(([q, a]) => (
                    <details key={q} className="clay px-6 py-4"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-2 opacity-75">{a}</p></details>
                ))}
            </section>

            {open && (
                <div className="fixed inset-0 z-50 grid place-items-center bg-[#2a2140]/50 p-5 backdrop-blur-sm" onClick={() => setOpen(false)}>
                    <div role="dialog" aria-modal="true" aria-label="Log in" onClick={e => e.stopPropagation()} className="clay relative w-full max-w-sm p-9 text-center">
                        <button aria-label="Close" onClick={() => setOpen(false)} className="clay absolute right-4 top-4 cursor-pointer p-2"><X size={16} /></button>
                        <span className="clay-btn mx-auto grid size-20 place-items-center"><Bot size={38} /></span>
                        <h2 className="mt-6 text-3xl font-extrabold">Welcome in</h2>
                        <p className="mt-2 opacity-70">Sign in to start your first chat.</p>
                        <button onClick={onLogin} className="clay mt-7 flex w-full cursor-pointer items-center justify-center gap-3 py-4 font-bold active:scale-95"><FcGoogle size={20} /> Continue with Google</button>
                    </div>
                </div>
            )}
        </div>
    )
}