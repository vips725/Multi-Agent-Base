import React from 'react'
import { AnimatePresence, motion } from "motion/react"
import { Crown, X } from 'lucide-react'
import { useSelector } from 'react-redux'
import { createOrder } from '../features/createOrder'
import { verifyPayment } from '../features/verifyPayment'
function BillingDrawer({ open, onClose }) {

    const { userData } = useSelector(state => state.user)

    const handleUpgrade = async (plan) => {
        try {
            const data = await createOrder(plan)
            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: data?.order?.amount,
                currency: data?.order?.currency,
                name: "CortexAI",
                description: `${data?.plan?.name} Plan`,
                order_id: data?.order?.id,
                handler: async (response) => {
                    try {
                        const data = await verifyPayment(response)
                        console.log(data)
                    } catch (error) {
                        console.log(error)
                    }
                },
                theme: {
                    color: "#4F46E5"
                }
            }

            const razorpay = new window.Razorpay(options)
            razorpay.open()
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <AnimatePresence>
            {open && <> <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: .5 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 bg-[#1a1915]/45 z-40"
            />
                <motion.div
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ duration: .25 }}
                    className="fixed right-0 top-0 z-50 h-[100dvh] w-full max-w-[380px] bg-card border-l border-border shadow-2xl flex flex-col"

                >

                    <div className='flex items-center justify-between p-4 sm:p-5 border-b border-border'>
                        <div>
                            <div className='font-serif text-xl font-semibold text-foreground'>
                                Billing
                            </div>
                            <div className='text-muted-foreground text-sm'>
                                Plans & Credits
                            </div>
                        </div>
                        <button onClick={onClose} className="w-11 h-11 shrink-0 rounded-lg bg-secondary hover:bg-secondary flex items-center justify-center"
                        >
                            <X size={18} className="text-foreground/80" />
                        </button>
                    </div>


                    <div className='p-4 sm:p-5'>
                        <div className='rounded-xl bg-secondary/60 border border-border p-4'>
                            <div className='flex justify-between items-center'>
                                <div>
                                    <p className='text-muted-foreground text-sm'>
                                        Current Plan
                                    </p>
                                    <h3 className='font-serif text-2xl font-semibold text-foreground'>
                                        {userData?.plan || "free"}
                                    </h3>
                                </div>
                                <Crown className='text-accent' />
                            </div>

                            <div className='mt-5'>
                                <div className='flex justify-between text-xs text-muted-foreground mb-2'>
                                    <span>Credits</span>
                                    <span>{userData.credits || 0}/{userData.totalCredits || 100}</span>
                                </div>

                                <div className='h-2 rounded-full bg-white/10 overflow-hidden'>
                                    <div className="h-full bg-accent transition-all duration-500"
                                        style={{
                                            width: `${(
                                                (userData?.credits || 0) /
                                                (userData?.totalCredits || 1)
                                            ) * 100
                                                }%`
                                        }}
                                    />
                                </div>


                            </div>



                        </div>
                    </div>

                    <div className='px-4 sm:px-5 flex-1 overflow-y-auto space-y-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]'>

                        <div className='rounded-xl border border-border bg-card p-4 sm:p-5'>
                            <h3 className='font-serif text-lg font-semibold text-foreground'>Starter Plan</h3>
                            <p className='font-serif text-3xl font-semibold text-foreground mt-2'>₹199</p>
                            <p className='text-muted-foreground text-sm mt-1'>500 Credits</p>
                            <button className='mt-4 min-h-11 w-full rounded-lg bg-primary hover:bg-primary/85 py-2.5 text-primary-foreground text-sm font-medium cursor-pointer' onClick={() => handleUpgrade("starter")}>Upgrade</button>
                        </div>
                        <div className='rounded-xl border border-border bg-card p-4 sm:p-5'>
                            <h3 className='font-serif text-lg font-semibold text-foreground'>Pro Plan</h3>
                            <p className='font-serif text-3xl font-semibold text-foreground mt-2'>₹499</p>
                            <p className='text-muted-foreground text-sm mt-1'>1000 Credits</p>
                            <button className='mt-4 min-h-11 w-full rounded-lg bg-primary hover:bg-primary/85 py-2.5 text-primary-foreground text-sm font-medium cursor-pointer' onClick={() => handleUpgrade("pro")}>Upgrade</button>
                        </div>
                    </div>








                </motion.div>
            </>
            }

        </AnimatePresence>
    )
}

export default BillingDrawer
