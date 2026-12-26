import { signOut } from 'firebase/auth'
import api from '../../utils/axios'
import { auth } from '../../utils/firebase'

async function logOut() {
    // 1. Clear the backend session cookie (JWT) via existing endpoint.
    try {
        await api.get("/api/auth/logout")
    } catch (error) {
        console.log(error)
    }
    // 2. Sign out of Firebase too. Without this, Firebase keeps the
    //    Google user cached and the next signInWithPopup silently
    //    reuses the same account instead of showing the chooser.
    try {
        await signOut(auth)
    } catch (error) {
        console.log(error)
    }
    // 3. Drop any auth data the frontend may have stored.
    for (const key of ['token', 'jwt', 'user', 'userData', 'auth']) {
        localStorage.removeItem(key)
        sessionStorage.removeItem(key)
    }
    // Expire frontend-visible auth cookies (httpOnly backend cookie
    // is cleared by the logout endpoint above).
    for (const name of ['token', 'jwt', 'auth']) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
    }
}

export default logOut
