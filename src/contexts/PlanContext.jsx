import React, { createContext, useContext, useState, useEffect } from 'react'
// Firestore imports (commented out - add when Firebase is configured)
// import { 
//   getFirestore, 
//   collection, 
//   addDoc, 
//   getDocs, 
//   doc, 
//   getDoc, 
//   updateDoc, 
//   deleteDoc,
//   query,
//   where,
//   orderBy 
// } from 'firebase/firestore'

const PlanContext = createContext({})

export const usePlans = () => {
  const context = useContext(PlanContext)
  if (!context) {
    throw new Error('usePlans must be used within a PlanProvider')
  }
  return context
}

export const PlanProvider = ({ children }) => {
  const [plans, setPlans] = useState([])
  const [currentPlan, setCurrentPlan] = useState(null)
  const [questionnaire, setQuestionnaire] = useState(null)
  const [suggestions, setSuggestions] = useState(null)
  const [loading, setLoading] = useState(false)

  // Load plans from localStorage on mount
  useEffect(() => {
    const storedPlans = localStorage.getItem('career_plans')
    if (storedPlans) {
      try {
        setPlans(JSON.parse(storedPlans))
      } catch (error) {
        console.error('Error parsing stored plans:', error)
      }
    }
  }, [])

  // Save plans to localStorage whenever plans change
  useEffect(() => {
    localStorage.setItem('career_plans', JSON.stringify(plans))
  }, [plans])

  // Save a new plan
  const savePlan = async (planData, userId = null) => {
    try {
      setLoading(true)
      
      // Create plan object with metadata
      const newPlan = {
        ...planData,
        id: planData.planId || `plan_${Date.now()}`,
        userId: userId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'active'
      }

      // Save to localStorage (demo mode)
      setPlans(prevPlans => [...prevPlans, newPlan])

      // TODO: Save to Firestore when Firebase is configured
      // const db = getFirestore()
      // const docRef = await addDoc(collection(db, 'plans'), newPlan)
      // newPlan.id = docRef.id
      
      setLoading(false)
      return { success: true, plan: newPlan }
    } catch (error) {
      setLoading(false)
      console.error('Error saving plan:', error)
      return { success: false, error: error.message }
    }
  }

  // Load user's plans
  const loadUserPlans = async (userId) => {
    try {
      setLoading(true)
      
      // In demo mode, filter localStorage plans by userId
      const storedPlans = localStorage.getItem('career_plans')
      if (storedPlans) {
        const allPlans = JSON.parse(storedPlans)
        const userPlans = allPlans.filter(plan => plan.userId === userId)
        setPlans(userPlans)
      }

      // TODO: Load from Firestore when Firebase is configured
      // const db = getFirestore()
      // const q = query(
      //   collection(db, 'plans'),
      //   where('userId', '==', userId),
      //   orderBy('createdAt', 'desc')
      // )
      // const querySnapshot = await getDocs(q)
      // const userPlans = []
      // querySnapshot.forEach((doc) => {
      //   userPlans.push({ id: doc.id, ...doc.data() })
      // })
      // setPlans(userPlans)
      
      setLoading(false)
      return { success: true }
    } catch (error) {
      setLoading(false)
      console.error('Error loading plans:', error)
      return { success: false, error: error.message }
    }
  }

  // Get a specific plan by ID
  const getPlan = async (planId) => {
    try {
      // First check local state
      const localPlan = plans.find(plan => plan.id === planId)
      if (localPlan) {
        setCurrentPlan(localPlan)
        return { success: true, plan: localPlan }
      }

      // Check localStorage
      const storedPlans = localStorage.getItem('career_plans')
      if (storedPlans) {
        const allPlans = JSON.parse(storedPlans)
        const foundPlan = allPlans.find(plan => plan.id === planId)
        if (foundPlan) {
          setCurrentPlan(foundPlan)
          return { success: true, plan: foundPlan }
        }
      }

      // TODO: Load from Firestore when Firebase is configured
      // const db = getFirestore()
      // const docRef = doc(db, 'plans', planId)
      // const docSnap = await getDoc(docRef)
      // if (docSnap.exists()) {
      //   const plan = { id: docSnap.id, ...docSnap.data() }
      //   setCurrentPlan(plan)
      //   return { success: true, plan }
      // }
      
      return { success: false, error: 'Plan not found' }
    } catch (error) {
      console.error('Error getting plan:', error)
      return { success: false, error: error.message }
    }
  }

  // Update a plan
  const updatePlan = async (planId, updates) => {
    try {
      setLoading(true)
      
      // Update in local state
      setPlans(prevPlans => 
        prevPlans.map(plan => 
          plan.id === planId 
            ? { ...plan, ...updates, updatedAt: new Date().toISOString() }
            : plan
        )
      )

      // Update current plan if it's the one being updated
      if (currentPlan && currentPlan.id === planId) {
        setCurrentPlan(prev => ({ ...prev, ...updates, updatedAt: new Date().toISOString() }))
      }

      // TODO: Update in Firestore when Firebase is configured
      // const db = getFirestore()
      // const planRef = doc(db, 'plans', planId)
      // await updateDoc(planRef, {
      //   ...updates,
      //   updatedAt: new Date().toISOString()
      // })
      
      setLoading(false)
      return { success: true }
    } catch (error) {
      setLoading(false)
      console.error('Error updating plan:', error)
      return { success: false, error: error.message }
    }
  }

  // Delete a plan
  const deletePlan = async (planId) => {
    try {
      setLoading(true)
      
      // Remove from local state
      setPlans(prevPlans => prevPlans.filter(plan => plan.id !== planId))
      
      // Clear current plan if it's the one being deleted
      if (currentPlan && currentPlan.id === planId) {
        setCurrentPlan(null)
      }

      // TODO: Delete from Firestore when Firebase is configured
      // const db = getFirestore()
      // await deleteDoc(doc(db, 'plans', planId))
      
      setLoading(false)
      return { success: true }
    } catch (error) {
      setLoading(false)
      console.error('Error deleting plan:', error)
      return { success: false, error: error.message }
    }
  }

  // Store questionnaire responses
  const saveQuestionnaire = (questionnaireData) => {
    setQuestionnaire(questionnaireData)
    localStorage.setItem('current_questionnaire', JSON.stringify(questionnaireData))
  }

  // Store AI suggestions
  const saveSuggestions = (suggestionsData) => {
    setSuggestions(suggestionsData)
    localStorage.setItem('current_suggestions', JSON.stringify(suggestionsData))
  }

  // Clear current session data
  const clearSession = () => {
    setQuestionnaire(null)
    setSuggestions(null)
    setCurrentPlan(null)
    localStorage.removeItem('current_questionnaire')
    localStorage.removeItem('current_suggestions')
  }

  const value = {
    plans,
    currentPlan,
    questionnaire,
    suggestions,
    loading,
    savePlan,
    loadUserPlans,
    getPlan,
    updatePlan,
    deletePlan,
    saveQuestionnaire,
    saveSuggestions,
    clearSession,
    setCurrentPlan
  }

  return (
    <PlanContext.Provider value={value}>
      {children}
    </PlanContext.Provider>
  )
}