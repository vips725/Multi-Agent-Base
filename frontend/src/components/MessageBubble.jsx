import { Check, Copy, ExternalLink, FileX2, X } from 'lucide-react'
import React from 'react'
import { useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'
function MessageBubble({ role, content, images }) {
  const isUser = role === "user"
  const [lightBox, setLightBox] = useState(null)
  const [copiedCode, setCopiedCode] = useState("")

  const copyCode = async (code) => {
    await navigator.clipboard.writeText(code)
    setCopiedCode(code)
    setTimeout(() => {
      setCopiedCode("")
    }, 2000)
  }


  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className={`w-fit min-w-0 max-w-full sm:max-w-[85%] md:max-w-[72%]
  px-4 py-2.5 rounded-2xl
  break-words overflow-hidden
  leading-relaxed
        ${isUser
          ? "bg-secondary text-foreground rounded-tr-sm"
          : "text-foreground rounded-tl-sm px-0"
        }`}>


        {images.length > 0 && (
          <div className='flex flex-wrap gap-3 mt-4'>
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setLightBox(img)}
                loading="lazy"
                onError={(e) => e.currentTarget.remove()}
                className="h-28 w-[calc(50%-6px)] max-w-40 rounded-xl object-cover sm:w-40 border border-border cursor-zoom-in hover:opacity-90 transition"

              />
            ))}
          </div>
        )}


        <Markdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => (
              <h1 className='font-serif text-2xl font-semibold mt-5 mb-3'>{children}</h1>
            ),
            h2: ({ children }) => (
              <h2 className='font-serif text-xl font-semibold mt-4 mb-2'>{children}</h2>
            ),
            h3: ({ children }) => (
              <h3 className='font-serif text-lg font-semibold mt-3 mb-2'>{children}</h3>
            ),
            p: ({ children }) => (
              <p className='mb-3 whitespace-pre-wrap break-words'>{children}</p>
            ),
            ul: ({ children }) => (
              <ul className='list-disc pl-5 space-y-1 my-2'>{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className='list-decimal pl-5 space-y-1 my-2'>{children}</ol>
            ),
            table: ({ children }) => (
              <div className='overflow-x-auto my-4'>
                <table className='min-w-full border border-border text-sm'>
                  {children}
                </table>
              </div>
            ),
            th: ({ children }) => (

              <th className='border border-border bg-secondary/70 px-3 py-2 text-left font-medium'>
                {children}
              </th>

            ),
            td: ({ children }) => (

              <td className='border border-border px-3 py-2'>
                {children}
              </td>

            ),

            a: ({ href, children }) => (

              <a href={href}
                target="_blank"
                rel="noreferrer"
                className="text-[#b85c3e] underline underline-offset-2 break-all"
              >
                {children}
                <ExternalLink size={14} />
              </a>

            ),
            code: ({ className, children }) => {
              const value = String(children).trim()
              

              if (!className) {
                return (
                  <code className='px-1.5 py-0.5 rounded bg-secondary font-mono text-[0.85em] text-[#9c4a2f] break-words'>
                    {value}
                  </code>
                )

              }

              const language = className.replace("language-", "")

              return (
                <div className='my-4 overflow-hidden rounded-lg border border-[#2c2a24] bg-[#1f1e1b]'>
                  <div className='flex items-center justify-between border-b border-white/[0.08] px-4 py-2'>
                    <span className='font-mono text-[11px] uppercase tracking-wide text-[#a8a499]'>
                      {language}
                    </span>
                    <button className='flex min-h-10 cursor-pointer items-center gap-1 px-2 font-mono text-[11px] text-[#a8a499] hover:text-white' 
                    onClick={() => copyCode(value)}>
                      {
                        copiedCode == value ?
                          <>
                            <Check size={14}/>
                            Copied
                          </> :
                          <><Copy size={14} />Copy</>
                      }
                    </button>
                  </div>


                  <SyntaxHighlighter
                    language={language}
                    style={oneDark}
                    wrapLongLines
                    showLineNumbers
                    customStyle={{
                      margin: 0,
                      padding: "16px",
                      background: "#1f1e1b",
                      fontSize: "12.5px", maxWidth: "100%", overflowX: "auto",
                    }}

                  >
                    {value}
                  </SyntaxHighlighter>


                </div>
              )
            },
          img:({src})=>{
            if(!src)return null;
            return (
              <img
                src={src}
                onClick={() => setLightBox(src)}
                loading="lazy"
                onError={(e) => e.currentTarget.remove()}
                className="h-28 w-[calc(50%-6px)] max-w-40 rounded-xl object-cover sm:w-40 border border-border cursor-zoom-in hover:opacity-90 transition"
              />
            )
          }





          }}
        >
          {content}
        </Markdown>



      </div>
      {lightBox &&
        <div className='fixed inset-0 z-50 bg-[#1a1915]/80 flex items-center justify-center p-3 sm:p-6'>
          <button
            className='absolute top-3 right-3 grid h-11 w-11 place-items-center cursor-pointer text-white/80 hover:text-white bg-white/10 rounded-full'
            onClick={() => setLightBox(null)}
          >
            <X />
          </button>
          <img
            src={lightBox}
            className="max-w-full max-h-[85dvh] rounded-xl shadow-2xl object-contain"

          />

        </div>}
    </div>
  )
}

export default MessageBubble
