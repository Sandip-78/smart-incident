import { useState } from 'react'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup
} from 'firebase/auth'
import { auth, googleProvider, githubProvider } from '../services/firebase'
import { useNavigate } from 'react-router-dom'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Github } from 'lucide-react'
import { MagicCard } from '@/components/ui/magic-card'

function GoogleIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.2 1.2-1.4 3.5-5.5 3.5-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.4l2.6-2.5C16.8 4.9 14.6 4 12 4 7.6 4 4 7.6 4 12s3.6 8 8 8c4.6 0 7.6-3.2 7.6-7.7 0-.5-.1-.9-.1-1.1H12z"
      />
      <path
        fill="#4285F4"
        d="M20.5 12.3c0-.5-.1-.9-.1-1.1H12v3.9h5.5c-.1.8-.6 2-1.9 2.8l2.9 2.2c1.7-1.6 2.7-4 2.7-6.8z"
      />
      <path
        fill="#FBBC05"
        d="M6.3 14.3l-3 2.3C4.7 19.3 8.1 22 12 22c2.1 0 4-.7 5.3-1.9l-2.9-2.2c-.8.5-1.8.9-3.4.9-2.6 0-4.8-1.8-5.6-4.1z"
      />
      <path
        fill="#34A853"
        d="M6.4 9.7C6.2 10.2 6.1 10.9 6.1 12s.1 1.8.3 2.3l-3 2.3C2.5 15 2 13.6 2 12s.5-3 1.4-4.3l3 2z"
      />
      <path fill="none" d="M2 2h20v20H2z" />
    </svg>
  )
}

export default function Login() {
  const navigate = useNavigate()
  const { theme } = useTheme()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isRegister, setIsRegister] = useState(false)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleBack() {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      navigate(-1)
      return
    }
    navigate('/')
  }

  async function handleEmailAuth(e) {
    e.preventDefault()
    if (isSubmitting) return
    if (!auth) {
      setError('Auth is not configured. Set VITE_FIREBASE_* env vars in Vercel and redeploy.')
      return
    }
    setIsSubmitting(true)
    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password)
        navigate('/login')
      } else {
        await signInWithEmailAndPassword(auth, email, password)
        navigate('/dashboard')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleGoogleLogin() {
    if (isSubmitting) return
    if (!auth || !googleProvider) {
      setError('Google login is not configured. Check VITE_FIREBASE_* env vars and API key restrictions.')
      return
    }
    setIsSubmitting(true)
    try {
      await signInWithPopup(auth, googleProvider)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleGithubLogin() {
    if (isSubmitting) return
    if (!auth || !githubProvider) {
      setError('GitHub login is not configured. Check VITE_FIREBASE_* env vars and API key restrictions.')
      return
    }
    setIsSubmitting(true)
    try {
      await signInWithPopup(auth, githubProvider)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <Button
            type="button"
            variant="ghost"
            className="mb-3"
            onClick={handleBack}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          <Card className="w-full  p-0 shadow-none">
            <MagicCard
              gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
              className="p-0"
            >
              <CardHeader className="border-border border-b p-4 [.border-b]:pb-4">
                <CardTitle>{isRegister ? 'Create account' : 'Login'}</CardTitle>
                <CardDescription>
                  {isRegister
                    ? 'Create an account to start reporting and tracking incidents.'
                    : 'Enter your credentials to access your account'}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-5 p-4">
                <form onSubmit={handleEmailAuth}>
                  <div className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                        autoComplete={isRegister ? 'new-password' : 'current-password'}
                      />
                    </div>

                    {error && (
                      <div className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                        {error}
                      </div>
                    )}
                  </div>

                  <CardFooter className="border-border mt-4 border-t p-0 pt-4">
                    <Button className="w-full" type="submit" disabled={isSubmitting}>
                      {isSubmitting
                        ? isRegister
                          ? 'Creating account…'
                          : 'Signing in…'
                        : isRegister
                          ? 'Create account'
                          : 'Sign in'}
                    </Button>
                  </CardFooter>
                </form>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleGoogleLogin}
                    disabled={isSubmitting}
                  >
                    <GoogleIcon className="mr-2 h-4 w-4" />
                    Google
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleGithubLogin}
                    disabled={isSubmitting}
                  >
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </Button>
                </div>

                <Button
                  type="button"
                  variant="link"
                  className="w-full"
                  onClick={() => {
                    setError('')
                    setIsRegister(!isRegister)
                  }}
                >
                  {isRegister ? 'Already have an account? Sign in' : 'No account? Create one'}
                </Button>
              </CardContent>
            </MagicCard>
          </Card>
        </div>
      </div>
    </div>
  )
}

