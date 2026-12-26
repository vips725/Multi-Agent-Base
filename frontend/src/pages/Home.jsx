import { signInWithPopup, signOut } from 'firebase/auth'
import { auth, googleProvider } from '../../utils/firebase'
import api from '../../utils/axios'
import { useDispatch, useSelector } from 'react-redux';
import { setUserdata } from '../redux/userSlice';
import SideBar from '../components/SideBar';
import ChatArea from '../components/ChatArea';
import { lazy, Suspense } from 'react';
const Artifact = lazy(() => import('../components/Artifact'));
import Landing from '../components/Landing';

function Home() {
    const {userData}=useSelector(state=>state.user)
    const dispatch=useDispatch()

    const handleLogin = async (token) => {
        try {
            const { data } = await api.post("/api/auth/login", { token })
            dispatch(setUserdata(data))
        } catch (error) {
            console.log(error)
        }
    }

    const googleLogin = async () => {
        // Drop any cached Firebase user first so login is always a
        // fresh choice; provider prompt:'select_account' then shows
        // Google's account chooser every time.
        if (auth.currentUser) await signOut(auth)
        const data = await signInWithPopup(auth, googleProvider)
        const token = await data.user.getIdToken()
        await handleLogin(token)
    }

    if (!userData) return <Landing onLogin={googleLogin} />

        return (
        <div className='flex h-[100dvh] overflow-hidden bg-background text-foreground'>
            <SideBar/>
            <ChatArea/>
            <Suspense fallback={null}><Artifact/></Suspense>
        </div>
    )
}

export default Home