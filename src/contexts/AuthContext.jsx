import React, { createContext, useContext, useState, useEffect } from 'react'
// Firebase Auth imports (commented out - add when Firebase is configured)
// import { initializeApp } from 'firebase/app'
// import { 
//   getAuth, 
//   signInWithEmailAndPassword, 
//   createUserWithEmailAndPassword,
//   signOut,
//   onAuthStateChanged 
// } from 'firebase/auth'

// Firebase configuration (to be added in .env)
// const firebaseConfig = {
//   apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
//   authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
//   projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
//   storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
//   messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
//   appId: import.meta.env.VITE_FIREBASE_APP_ID
// }

// Initialize Firebase (uncomment when configured)
// const app = initializeApp(firebaseConfig)
// const auth = getAuth(app)

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Mock authentication for demo purposes
  // Replace with Firebase auth when configured
  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      // Check for stored auth state in localStorage
      const storedUser = localStorage.getItem('demo_user')
      if (storedUser) {
        const userData = JSON.parse(storedUser)
        setUser(userData)
        setIsAuthenticated(true)
      }
      setLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  // Mock login function
  const login = async (email, password) => {
    try {
      setLoading(true)
      
      // Mock authentication - replace with Firebase signInWithEmailAndPassword
      // const userCredential = await signInWithEmailAndPassword(auth, email, password)
      // const user = userCredential.user
      
      // Mock user data
      const mockUser = {
        uid: 'demo_user_123',
        email: email,
        displayName: email.split('@')[0],
        emailVerified: true
      }
      
      localStorage.setItem('demo_user', JSON.stringify(mockUser))
      setUser(mockUser)
      setIsAuthenticated(true)
      setLoading(false)
      
      return { success: true }
    } catch (error) {
      setLoading(false)
      return { success: false, error: error.message }
    }
  }

  // Mock signup function
  const signup = async (email, password, displayName) => {
    try {
      setLoading(true)
      
      // Mock authentication - replace with Firebase createUserWithEmailAndPassword
      // const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      // const user = userCredential.user
      
      // Mock user data
      const mockUser = {
        uid: 'demo_user_' + Date.now(),
        email: email,
        displayName: displayName || email.split('@')[0],
        emailVerified: false
      }
      
      localStorage.setItem('demo_user', JSON.stringify(mockUser))
      setUser(mockUser)
      setIsAuthenticated(true)
      setLoading(false)
      
      return { success: true }
    } catch (error) {
      setLoading(false)
      return { success: false, error: error.message }
    }
  }

  // Mock logout function
  const logout = async () => {
    try {
      // Replace with Firebase signOut
      // await signOut(auth)
      
      localStorage.removeItem('demo_user')
      setUser(null)
      setIsAuthenticated(false)
      
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    signup,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}