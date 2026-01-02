import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from 'firebase/auth'

const apiKey = import.meta.env.VITE_FIREBASE_API_KEY
const authDomain = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN
const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID

const firebaseConfig = {
  apiKey,
  authDomain,
  projectId,
}

export const isFirebaseConfigured = Boolean(apiKey && authDomain && projectId)

export let app = null
export let auth = null
export let googleProvider = null
export let githubProvider = null

if (!isFirebaseConfigured) {
  console.error(
    "[firebase] Missing Firebase env vars. Set VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, VITE_FIREBASE_PROJECT_ID. " +
      "On Vercel: Project → Settings → Environment Variables, then redeploy."
  )
} else {
  try {
    app = initializeApp(firebaseConfig)
    auth = getAuth(app)
    googleProvider = new GoogleAuthProvider()
    githubProvider = new GithubAuthProvider()
  } catch (err) {
    console.error(
      "[firebase] Failed to initialize Firebase. This usually means the API key is invalid/restricted for this domain.",
      err
    )
  }
}

