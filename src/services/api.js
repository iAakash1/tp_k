import axios from 'axios'
import { mockSuggestCareer, mockGeneratePlan } from '../mocks/mockApi'

// Base API URL from environment variables
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

// Configure axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds timeout
})

// Request interceptor to add auth headers
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error)
    
    // If backend is not available, fall back to mocks
    if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK' || error.response?.status === 404) {
      console.warn('Backend not available, using mock data')
      return Promise.reject({ useMock: true, originalError: error })
    }
    
    return Promise.reject(error)
  }
)

/**
 * Send questionnaire data to AI suggestion endpoint
 * @param {Object} questionnairePayload - Complete questionnaire data
 * @param {string} userId - Optional user ID
 * @returns {Promise<Object>} Suggestions response
 */
export const suggestCareer = async (questionnairePayload, userId = null) => {
  try {
    console.log('Calling /api/ai/suggest with payload:', questionnairePayload)
    
    const requestBody = {
      userId: userId,
      questionnaire: questionnairePayload
    }
    
    const response = await api.post('/api/ai/suggest', requestBody)
    
    // Validate response structure
    if (!response.data.top_paths || !Array.isArray(response.data.top_paths)) {
      throw new Error('Invalid response format: missing top_paths array')
    }
    
    return {
      success: true,
      data: response.data
    }
  } catch (error) {
    console.error('Error in suggestCareer:', error)
    
    // Fall back to mock data if backend is unavailable
    if (error.useMock) {
      console.log('Using mock data for career suggestions')
      const mockData = await mockSuggestCareer(questionnairePayload, userId)
      return {
        success: true,
        data: mockData,
        isMock: true
      }
    }
    
    return {
      success: false,
      error: error.response?.data?.error || error.message || 'Failed to get career suggestions'
    }
  }
}

/**
 * Generate detailed plan for selected career path
 * @param {Object} planRequest - Plan generation request
 * @returns {Promise<Object>} Plan response
 */
export const generatePlan = async (planRequest) => {
  try {
    console.log('Calling /api/ai/plan with request:', planRequest)
    
    const response = await api.post('/api/ai/plan', planRequest)
    
    // Validate response structure
    if (!response.data.planId || !response.data.milestones) {
      throw new Error('Invalid response format: missing planId or milestones')
    }
    
    return {
      success: true,
      data: response.data
    }
  } catch (error) {
    console.error('Error in generatePlan:', error)
    
    // Fall back to mock data if backend is unavailable
    if (error.useMock) {
      console.log('Using mock data for plan generation')
      const mockData = await mockGeneratePlan(planRequest)
      return {
        success: true,
        data: mockData,
        isMock: true
      }
    }
    
    return {
      success: false,
      error: error.response?.data?.error || error.message || 'Failed to generate plan'
    }
  }
}

/**
 * Save plan to backend (placeholder - implement when backend is ready)
 * @param {Object} plan - Plan data to save
 * @param {string} userId - User ID
 * @returns {Promise<Object>} Save response
 */
export const savePlan = async (plan, userId) => {
  try {
    console.log('Calling /api/plans/save with plan:', plan)
    
    const requestBody = {
      userId: userId,
      plan: plan
    }
    
    const response = await api.post('/api/plans/save', requestBody)
    
    return {
      success: true,
      data: response.data
    }
  } catch (error) {
    console.error('Error in savePlan:', error)
    
    // For now, just return success since we're saving locally
    if (error.useMock || error.response?.status === 404) {
      console.log('Backend not available, plan saved locally only')
      return {
        success: true,
        data: { planId: plan.planId || `plan_${Date.now()}` },
        isMock: true
      }
    }
    
    return {
      success: false,
      error: error.response?.data?.error || error.message || 'Failed to save plan'
    }
  }
}

/**
 * Get user's saved plans (placeholder - implement when backend is ready)
 * @param {string} userId - User ID
 * @returns {Promise<Object>} Plans response
 */
export const getUserPlans = async (userId) => {
  try {
    console.log('Calling /api/plans/user/' + userId)
    
    const response = await api.get(`/api/plans/user/${userId}`)
    
    return {
      success: true,
      data: response.data
    }
  } catch (error) {
    console.error('Error in getUserPlans:', error)
    
    // Fall back to local storage
    if (error.useMock || error.response?.status === 404) {
      console.log('Backend not available, loading from local storage')
      const localPlans = JSON.parse(localStorage.getItem('career_plans') || '[]')
      const userPlans = localPlans.filter(plan => plan.userId === userId)
      
      return {
        success: true,
        data: { plans: userPlans },
        isMock: true
      }
    }
    
    return {
      success: false,
      error: error.response?.data?.error || error.message || 'Failed to load plans'
    }
  }
}

/**
 * Generate interview preparation content
 * @param {Object} planData - Plan data for context
 * @returns {Promise<Object>} Interview prep response
 */
export const generateInterviewPrep = async (planData) => {
  try {
    console.log('Calling /api/ai/interview-prep with plan:', planData)
    
    const requestBody = {
      selectedPath: planData.selectedPath,
      skills: planData.skills || [],
      experience: planData.questionnaire?.education || ''
    }
    
    const response = await api.post('/api/ai/interview-prep', requestBody)
    
    return {
      success: true,
      data: response.data
    }
  } catch (error) {
    console.error('Error in generateInterviewPrep:', error)
    
    // Fall back to mock interview prep data
    if (error.useMock || error.response?.status === 404) {
      console.log('Using mock data for interview prep')
      const mockInterviewData = {
        resumeBullets: [
          `• Developed skills in ${planData.selectedPath} through structured learning`,
          `• Completed ${planData.milestones?.length || 24} milestone projects`,
          `• Gained expertise in key technologies and frameworks`,
          `• Built portfolio demonstrating practical application of skills`
        ],
        interviewQuestions: [
          {
            question: `Why are you interested in ${planData.selectedPath}?`,
            suggestedAnswer: `I'm passionate about ${planData.selectedPath} because it combines my interests in technology and problem-solving. Through my learning journey, I've developed a strong foundation and am excited to apply these skills in a professional setting.`
          },
          {
            question: "What's your greatest strength?",
            suggestedAnswer: "My greatest strength is my ability to learn quickly and adapt to new technologies. I've demonstrated this through my structured learning approach and project-based experience."
          },
          {
            question: `What projects have you worked on related to ${planData.selectedPath}?`,
            suggestedAnswer: `I've completed several milestone projects including [describe 2-3 key projects from your learning plan]. Each project helped me develop practical skills and understanding of real-world applications.`
          },
          {
            question: "Where do you see yourself in 5 years?",
            suggestedAnswer: `In 5 years, I see myself as an experienced ${planData.selectedPath} professional, contributing to innovative projects and potentially mentoring others entering the field.`
          },
          {
            question: "Why should we hire you?",
            suggestedAnswer: "You should hire me because I bring a unique combination of technical skills, learning agility, and passion for the field. My structured approach to skill development and project experience demonstrate my commitment to excellence."
          }
        ],
        elevatorPitch: `I'm an aspiring ${planData.selectedPath} with a strong foundation in relevant technologies and hands-on project experience. Through a structured learning approach, I've developed both technical skills and problem-solving abilities. I'm passionate about applying these skills to create meaningful solutions and contribute to innovative projects.`
      }
      
      return {
        success: true,
        data: mockInterviewData,
        isMock: true
      }
    }
    
    return {
      success: false,
      error: error.response?.data?.error || error.message || 'Failed to generate interview prep'
    }
  }
}

export default api