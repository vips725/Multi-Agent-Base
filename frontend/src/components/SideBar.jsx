import React from 'react'
import { Coins, LogOut, Menu, MessageSquare, PanelLeftIcon, PanelRight, PenBoxIcon, PenSquare, Plus, User, X } from "lucide-react"
import { useState } from 'react'
import { useEffect } from 'react'
import { getConversations } from '../features/getConversations'
import { useDispatch, useSelector } from 'react-redux'
import { addConversation, setConversations, setSelectedConversation } from '../redux/conversationSlice'

import { createConversation } from '../features/createConversation'
import logOut from '../features/logOut'
import { setUserdata } from '../redux/userSlice'
import BillingDrawer from './BillingDrawer'
function SideBar() {
    const [collapsed, setCollapsed] = useState(false)
    const dispatch = useDispatch()
    const [imageError, setImageError] = useState(false)
    const { conversations, selectedConversation } = useSelector(state => state.conversation)
    const { userData } = useSelector(state => state.user)
    const [showBilling,setShowBilling]=useState(false)
    const [mobileOpen,setMobileOpen]=useState(false)
    useEffect(() => {
        const getConv = async () => {
            const data = await getConversations()
            dispatch(setConversations(data))
        }
        getConv()
    }, [userData?._id])

    const handleCreateConversation = async () => {
        const data = await createConversation()
        dispatch(addConversation(data))
    }



    if (collapsed) {
        return (
            <div className='hidden lg:flex flex-col items-center w-[56px] h-[100dvh] bg-secondary/70 border-r border-border py-4 gap-1 shrink-0'>
                <button className='flex items-center justify-center w-9 h-9 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors duration-150 bg-transparent border-none cursor-pointer mb-1'
                    onClick={() => setCollapsed(false)}
                >
                    <PanelRight />
                </button>

                <button
                    className='flex items-center justify-center w-9 h-9 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors duration-150 bg-transparent border-none cursor-pointer '
                    onClick={()=>dispatch(setSelectedConversation(null))}
                >
                    <Plus size={17} />
                </button>

                <div className='flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pt-5'>
                    {conversations.map((conv, i) => {
                        const isActive = selectedConversation?._id == conv?._id
                        return (
                            <div
                                onClick={() => {dispatch(setSelectedConversation(conv)); setMobileOpen(false)}}
                                className={`flex min-h-[48px] items-center gap-2.5 cursor-pointer mb-0.5 px-3 py-2.5 rounded-lg border transition-colors duration-150
                ${isActive ? "bg-card border-border shadow-[0_1px_2px_rgba(26,25,21,0.06)]"
                                        : "bg-transparent border-transparent"}`}>
                                <div className={`flex items-center justify-center shrink-0 w-[20px] h-[20px] rounded-lg transition-colors duration-150
                ${isActive ? "bg-accent/15 text-[#b85c3e]" : "bg-secondary text-muted-foreground"}`}>
                                    <MessageSquare size={13} />
                                </div>
                               

                            </div>
                        )
                    })}

                </div>

<div className='"relative shrink-0'>
                                {
                                    (userData?.avatar && !imageError)
                                        ?
                                        <img
                                            className='w-9 h-9 rounded-lg object-cover border-2 border-border'
                                            src={userData?.avatar}
                                            alt={"image"}
                                            onError={() => setImageError(true)} />
                                        :
                                        <div className='w-9 h-9 rounded-lg bg-secondary flex items-center justify-center'>
                                            <User size={15} className="text-muted-foreground" />
                                        </div>

                                }

                            </div>
                

            </div>
        )
    }


    return (
        <>
         
       <button className='lg:hidden fixed top-3 left-3 z-40 flex items-center justify-center w-11 h-11 rounded-lg bg-card border border-border shadow-[0_2px_10px_rgba(26,25,21,0.08)] text-muted-foreground hover:text-foreground transition-colors duration-150 cursor-pointer' onClick={()=>setMobileOpen(true)}>
            <Menu size={14}/>
         </button>

         {mobileOpen && <div onClick={()=>setMobileOpen(false)} className='lg:hidden fixed inset-0 z-40 bg-[#1a1915]/40'/>}
  


        <div className={` fixed lg:static inset-y-0 left-0 z-50
        w-[min(85vw,300px)] lg:w-[270px] h-[100dvh] shrink-0
        bg-[#f5f3ec] border-r border-border
        transition-transform duration-250
        ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
`}
      >

            

            <div className='flex flex-col h-full'>
                <div className='flex items-center gap-2.5 px-4 py-4 border-b border-border'>
                    <div className='hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors duration-150 bg-transparent border-none cursor-pointer'
                        onClick={() => setCollapsed(true)}
                    >
                        <PanelLeftIcon />
                    </div>

                    <button  onClick={() => setMobileOpen(false)}
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors duration-150 bg-transparent border-none cursor-pointer"
>
                        <X/>
                    </button>
                    <span className='font-serif text-[19px] font-semibold text-foreground tracking-tight flex-1'>
                        CortexAI
                    </span>
                    <span className='text-[10px] font-medium uppercase tracking-wide text-[#b85c3e] bg-accent/15 px-2 py-0.5 rounded-full'>{userData?.plan || "free"}</span>
                    <button className='flex items-center justify-center w-10 h-10 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors duration-150 bg-transparent border-none cursor-pointer'
                        onClick={()=>{dispatch(setSelectedConversation(null)); setMobileOpen(false)}}>
                        <PenSquare size={14} />
                    </button>
                </div>

                <div className='px-4 pt-4 pb-1'>
                    <button className='w-full flex items-center justify-center gap-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/85 py-[10px] border-none cursor-pointer hover:opacity-90 transition-opacity duration-150'
                        onClick={()=>{dispatch(setSelectedConversation(null)); setMobileOpen(false)}}
                    >
                        <Plus size={15} />
                        New Chat
                    </button>
                </div>

                {conversations.length == 0
                    ?
                    <div className='px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-muted-foreground'>
                        No Recent Conversations
                    </div>
                    :
                    (
                        <div className='px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-muted-foreground'>
                            Recents
                        </div>
                    )}


                <div className='flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
                    {conversations?.map((conv, i) => {
                        const isActive = selectedConversation?._id == conv?._id
                        return (
                            <div
                                onClick={() => {dispatch(setSelectedConversation(conv)); setMobileOpen(false)}}
                                className={`flex min-h-[48px] items-center gap-2.5 cursor-pointer mb-0.5 px-3 py-2.5 rounded-lg border transition-colors duration-150
                ${isActive ? "bg-card border-border shadow-[0_1px_2px_rgba(26,25,21,0.06)]"
                                        : "bg-transparent border-transparent"}`}>
                                <div className={`flex items-center justify-center shrink-0 w-[28px] h-[28px] rounded-lg transition-colors duration-150
                ${isActive ? "bg-accent/15 text-[#b85c3e]" : "bg-secondary text-muted-foreground"}`}>
                                    <MessageSquare size={13} />
                                </div>
                                <span className={`text-[13px] font-medium truncate ${isActive ? "text-foreground" : "text-foreground/80"}`}>
                                    {conv?.title || "New Chat"}
                                </span>

                            </div>
                        )
                    })}

                </div>

                <div className='mx-2.5 h-px bg-secondary' />
                <div className='px-3.5 pt-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))]'>
                    {userData ? (
                        <div className='flex items-center gap-2.5 cursor-pointer rounded-lg px-3 py-2.5 hover:bg-secondary/70 transition-colors duration-150'>
                            <div className='"relative shrink-0'>
                                {
                                    (userData?.avatar && !imageError)
                                        ?
                                        <img
                                            className='w-9 h-9 rounded-lg object-cover border-2 border-border'
                                            src={userData?.avatar}
                                            alt={"image"}
                                            onError={() => setImageError(true)} />
                                        :
                                        <div className='w-9 h-9 rounded-lg bg-secondary flex items-center justify-center'>
                                            <User size={15} className="text-muted-foreground" />
                                        </div>

                                }

                            </div>
                            <div className='flex-1 min-w-0'>
                                <p className='text-[13.5px] font-semibold text-foreground truncate'>{userData?.name || "user"}</p>
                                <p className='text-[11px] text-muted-foreground mt-px'>{`${userData?.plan}` || "free plan"} </p>
                            </div>
                            <div className='flex gap-1'>
                                <button 
                                onClick={()=>setShowBilling(true)}
                                className='flex items-center justify-center w-10 h-10 rounded-[7px] border-none bg-transparent text-muted-foreground cursor-pointer hover:bg-secondary hover:text-muted-foreground transition-all duration-150'>
                                    <Coins size={16} />
                                </button>
                                <button className='flex items-center justify-center w-10 h-10 rounded-[7px] border-none bg-transparent text-muted-foreground cursor-pointer hover:bg-secondary hover:text-muted-foreground transition-all duration-150'
                                    onClick={() => {
                                        logOut();
                                        dispatch(setUserdata(null))
                                    }}
                                >
                                    <LogOut size={16} />
                                </button>
                            </div>
                        </div>)
                        :
                        <button className='w-full flex items-center justify-center gap-2 text-sm font-medium text-foreground bg-secondary border border-border rounded-xl py-[11px] cursor-pointer hover:bg-secondary transition-colors duration-150'>
                            Login
                        </button>}
                </div>
            </div>

        </div>

        
           <BillingDrawer
           open={showBilling}
           onClose={()=>setShowBilling(false)}
           />

        </>
    )




}

export default SideBar
