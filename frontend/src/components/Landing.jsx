import { useState } from "react"
import { FcGoogle } from "react-icons/fc"
import { Bot, Code, FileText, Image, MessageCircle, Presentation, Search, Send, X } from "lucide-react"

const agents = [
    [MessageCircle, "Chat", "Ask anything and get a clear answer."],
    [Code, "Coding", "Write, explain and fix code."],
    [FileText, "PDF", "Ask questions about your documents."],
    [Presentation, "PPT", "Turn a topic into slides."],
    [Image, "Vision", "Create images from your words."],
    [Search, "Search", "Find fresh information on the web."],
]

const plans = [["Starter", "₹199"], ["Pro", "₹499"]]

const button = "rounded-full bg-[#9b5de5] hover:bg-[#8a4bd6] font-medium transition cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
const card = "rounded-2xl bg-[#27262d] border border-white/10"

export default function Landing({ onLogin }) {
    const [open, setOpen] = useState(false)
    const show = () => setOpen(true)

    return (
        <div className="h-screen overflow-y-auto scroll-smooth bg-[#1c1b20] text-white" style={{ fontFamily: "Outfit, system-ui, sans-serif" }}>
            <style>{`@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;700&display=swap');`}</style>

            {/* pill navbar */}
            <nav className="sticky top-3 z-10 mx-auto flex w-[92%] max-w-4xl items-center justify-between rounded-full border border-white/10 bg-[#27262d]/90 py-2 pl-5 pr-2 backdrop-blur">
                <span className="flex items-center gap-2 font-bold"><Bot size={20} className="text-[#b98af0]" /> CortexAI</span>
                <div className="hidden gap-7 text-sm text-white/70 sm:flex">
                    <a href="#features" className="hover:text-white">Features</a>
                    <a href="#pricing" className="hover:text-white">Pricing</a>
                </div>
                <button onClick={show} className={`${button} px-5 py-2 text-sm`}>Log in</button>
            </nav>

            {/* hero */}
            <header className="bg-[radial-gradient(ellipse_at_top,#9290d855,transparent_70%)] px-5 pt-20 pb-16 text-center">
                <h1 className="text-4xl font-bold leading-tight sm:text-6xl">
                    One chat, many agents<br />
                    that get <span className="inline-block rounded-2xl bg-[#9b5de5] px-4">work done</span>
                </h1>
                <p className="mx-auto mt-5 max-w-lg text-white/70">Chat, code, search the web, read PDFs, make slides and create images in one place.</p>
                <button onClick={show} className={`${button} mt-8 px-7 py-3`}>Get started</button>

                {/* chat preview */}
                <div className={`${card} mx-auto mt-12 max-w-2xl p-5 text-left text-sm shadow-2xl shadow-[#9b5de5]/20`}>
                    <p className="w-fit rounded-2xl bg-[#1c1b20] px-4 py-3">Hi! Welcome to CortexAI. How can I help you today?</p>
                    <p className="ml-auto mt-3 w-fit rounded-2xl bg-[#9b5de5] px-4 py-3">Make me slides about solar energy</p>
                    <p className="mt-3 w-fit rounded-2xl bg-[#1c1b20] px-4 py-3">Sure. I’ll send this to the PPT agent.</p>
                    <div className="mt-5 flex items-center justify-between rounded-full border border-[#9b5de5]/60 py-2 pl-5 pr-2 text-white/40">
                        Ask anything…
                        <span className="rounded-full bg-[#9b5de5] p-2 text-white"><Send size={16} /></span>
                    </div>
                </div>
            </header>

            <section id="features" className="mx-auto max-w-4xl scroll-mt-20 px-5 py-16">
                <h2 className="text-center text-3xl font-bold">Pick the right agent for the job</h2>
                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {agents.map(([Icon, name, text]) => (
                        <div key={name} className={`${card} p-5 hover:bg-[#9b5de5] transition`}>
                            <Icon size={22} />
                            <h3 className="mt-4 font-medium">{name}</h3>
                            <p className="mt-1 text-sm text-white/70">{text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section id="pricing" className="mx-auto max-w-2xl scroll-mt-20 px-5 py-16 text-center">
                <h2 className="text-3xl font-bold">Simple pricing</h2>
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                    {plans.map(([name, price]) => (
                        <div key={name} className={`${card} p-7`}>
                            <h3 className="text-white/70">{name} plan</h3>
                            <p className="my-4 text-4xl font-bold">{price}</p>
                            <button onClick={show} className={`${button} w-full py-2.5`}>Log in to upgrade</button>
                        </div>
                    ))}
                </div>
            </section>

            {open && (
                <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-5 backdrop-blur-sm" onClick={() => setOpen(false)}>
                    <div role="dialog" aria-modal="true" aria-label="Log in" onClick={e => e.stopPropagation()} className="relative w-full max-w-sm rounded-3xl border border-[#9b5de5]/40 bg-[#27262d] bg-[radial-gradient(ellipse_at_top,#9b5de566,transparent_65%)] p-8 text-center shadow-2xl shadow-[#9b5de5]/30">
                        <button aria-label="Close" onClick={() => setOpen(false)} className="absolute right-4 top-4 cursor-pointer text-white/50 hover:text-white"><X size={18} /></button>
                        <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-[#9b5de5]"><Bot size={32} /></span>
                        <h2 className="mt-5 text-2xl font-bold">Chat with AI</h2>
                        <p className="mt-2 text-sm text-white/60">Log in to start chatting with your agents.</p>
                        <button onClick={onLogin} className="mt-7 flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-white py-3 font-medium text-black hover:bg-gray-200">
                            <FcGoogle size={18} /> Continue with Google
                        </button>
                    </div>
                </div>
            )}

            <footer className="border-t border-white/10 py-6 text-center text-sm text-white/50">CortexAI</footer>
        </div>
    )
}
