// Mock API responses for development and when backend is not available

/**
 * Mock response for career suggestion endpoint
 * Simulates POST /api/ai/suggest
 */
export const mockSuggestCareer = async (questionnairePayload, userId = null) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  console.log('Mock: Processing questionnaire for user:', userId)
  console.log('Mock: Questionnaire data:', questionnairePayload)
  
  // Generate mock suggestions based on questionnaire data
  const mockPaths = []
  
  // Base paths with different scoring based on student level and preferences
  const allPaths = [
    {
      name: "Data Scientist",
      baseScore: 85,
      skills: ["Python", "Statistics", "Machine Learning", "SQL", "Pandas"],
      costRange: { low: 200, mid: 800, high: 2500 },
      description: "Analyze data to extract insights and build predictive models"
    },
    {
      name: "Software Engineer",
      baseScore: 90,
      skills: ["JavaScript", "React", "Node.js", "Git", "Problem Solving"],
      costRange: { low: 150, mid: 600, high: 2000 },
      description: "Design and develop software applications and systems"
    },
    {
      name: "Cybersecurity Analyst",
      baseScore: 78,
      skills: ["Network Security", "Ethical Hacking", "Risk Assessment", "Compliance"],
      costRange: { low: 300, mid: 1000, high: 3000 },
      description: "Protect organizations from cyber threats and vulnerabilities"
    },
    {
      name: "UX/UI Designer",
      baseScore: 82,
      skills: ["Figma", "User Research", "Prototyping", "Design Systems", "HTML/CSS"],
      costRange: { low: 100, mid: 500, high: 1800 },
      description: "Create intuitive and engaging user experiences for digital products"
    },
    {
      name: "Cloud Solutions Architect",
      baseScore: 88,
      skills: ["AWS", "Azure", "Docker", "Kubernetes", "DevOps"],
      costRange: { low: 400, mid: 1200, high: 3500 },
      description: "Design and implement scalable cloud infrastructure solutions"
    },
    {
      name: "Mobile App Developer",
      baseScore: 84,
      skills: ["React Native", "Flutter", "iOS", "Android", "Mobile UI"],
      costRange: { low: 200, mid: 700, high: 2200 },
      description: "Build native and cross-platform mobile applications"
    }
  ]
  
  // Adjust scores based on questionnaire responses
  allPaths.forEach(path => {
    let adjustedScore = path.baseScore
    
    // Adjust for coding preference
    if (questionnairePayload.codingPref > 7 && path.skills.some(skill => 
      skill.toLowerCase().includes('programming') || 
      skill.toLowerCase().includes('javascript') || 
      skill.toLowerCase().includes('python')
    )) {
      adjustedScore += 5
    }
    
    // Adjust for student level
    if (questionnairePayload.studentLevel === 'college') {
      adjustedScore += 3
    } else if (questionnairePayload.studentLevel === '11-12') {
      adjustedScore += 1
    }
    
    // Adjust for known skills overlap
    const skillMatches = path.skills.filter(skill => 
      questionnairePayload.knownSkills?.some(known => 
        known.toLowerCase().includes(skill.toLowerCase()) || 
        skill.toLowerCase().includes(known.toLowerCase())
      )
    ).length
    adjustedScore += skillMatches * 2
    
    // Adjust for budget constraints
    if (questionnairePayload.budgetPerMonth < path.costRange.low) {
      adjustedScore -= 10
    } else if (questionnairePayload.budgetPerMonth >= path.costRange.mid) {
      adjustedScore += 5
    }
    
    // Random variation to simulate AI uncertainty
    adjustedScore += Math.random() * 10 - 5
    
    path.finalScore = Math.min(Math.max(Math.round(adjustedScore), 60), 95)
  })
  
  // Sort by score and take top 4
  const topPaths = allPaths
    .sort((a, b) => b.finalScore - a.finalScore)
    .slice(0, 4)
    .map(path => ({
      name: path.name,
      score: path.finalScore,
      why: `Based on your ${questionnairePayload.studentLevel} level, coding preference (${questionnairePayload.codingPref}/10), and interests in ${questionnairePayload.topSubjects?.join(', ') || 'technology'}, this path aligns well with your goals. ${path.description} Your timeline of ${questionnairePayload.goalTimeline} months provides sufficient time to develop the necessary skills.`,
      key_skills: path.skills.slice(0, 5),
      estimated_cost_range: path.costRange
    }))
  
  // Determine skill gaps
  const allRequiredSkills = topPaths.flatMap(path => path.key_skills)
  const uniqueRequiredSkills = [...new Set(allRequiredSkills)]
  const knownSkills = questionnairePayload.knownSkills || []
  const skillGap = {
    have: knownSkills.filter(skill => 
      uniqueRequiredSkills.some(required => 
        required.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(required.toLowerCase())
      )
    ),
    need: uniqueRequiredSkills.filter(required => 
      !knownSkills.some(known => 
        required.toLowerCase().includes(known.toLowerCase()) ||
        known.toLowerCase().includes(required.toLowerCase())
      )
    ).slice(0, 8) // Limit to most important gaps
  }
  
  // Generate next steps
  const nextSteps = [
    `1. Start with ${topPaths[0].key_skills[0]} fundamentals - allocate ${Math.ceil(questionnairePayload.hoursPerWeek * 0.4)} hours/week`,
    `2. Build a portfolio project using ${topPaths[0].key_skills.slice(0, 2).join(' and ')}`,
    `3. Complete online courses in ${skillGap.need.slice(0, 2).join(' and ')}`,
    `4. Join ${topPaths[0].name} communities and start networking`,
    `5. Apply for ${questionnairePayload.roleSeeking} positions in ${questionnairePayload.goalTimeline} months`
  ]
  
  return {
    top_paths: topPaths,
    confidence: topPaths[0].score > 85 ? "high" : topPaths[0].score > 75 ? "medium" : "moderate",
    skill_gap: skillGap,
    next_steps: nextSteps
  }
}

/**
 * Mock response for plan generation endpoint
 * Simulates POST /api/ai/plan
 */
export const mockGeneratePlan = async (planRequest) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  console.log('Mock: Generating plan for:', planRequest.selectedPath)
  
  const selectedPath = planRequest.selectedPath
  const timelineMonths = planRequest.context?.questionnaire?.goalTimeline || 6
  const hoursPerWeek = planRequest.context?.questionnaire?.hoursPerWeek || 10
  const track = planRequest.preferences?.track || 'Balanced'
  
  // Generate milestones based on the selected path
  const milestones = []
  const weeksTotal = timelineMonths * 4
  
  // Define learning progression for different career paths
  const pathProgressions = {
    "Data Scientist": [
      { skill: "Python Basics", weeks: 3, resources: ["Python for Everybody", "Codecademy Python"] },
      { skill: "Statistics Fundamentals", weeks: 2, resources: ["Khan Academy Statistics", "StatQuest YouTube"] },
      { skill: "Data Manipulation (Pandas)", weeks: 3, resources: ["Pandas Documentation", "DataCamp Pandas"] },
      { skill: "Data Visualization", weeks: 2, resources: ["Matplotlib Tutorial", "Seaborn Guide"] },
      { skill: "Machine Learning Basics", weeks: 4, resources: ["Scikit-learn Tutorial", "Andrew Ng Course"] },
      { skill: "SQL for Data Analysis", weeks: 2, resources: ["SQLBolt", "W3Schools SQL"] },
      { skill: "Advanced ML Algorithms", weeks: 3, resources: ["Hands-On ML Book", "Kaggle Learn"] },
      { skill: "Deep Learning Introduction", weeks: 3, resources: ["Fast.ai Course", "TensorFlow Tutorial"] },
      { skill: "Portfolio Project 1", weeks: 2, resources: ["Kaggle Datasets", "GitHub Pages"] },
      { skill: "Big Data Tools (Spark)", weeks: 2, resources: ["Apache Spark Tutorial", "Databricks Community"] },
      { skill: "Portfolio Project 2", weeks: 2, resources: ["Real-world Dataset", "Medium Publication"] },
      { skill: "Job Preparation", weeks: 2, resources: ["LeetCode SQL", "Interview Prep"] }
    ],
    "Software Engineer": [
      { skill: "JavaScript Fundamentals", weeks: 3, resources: ["freeCodeCamp", "MDN Web Docs"] },
      { skill: "HTML/CSS Mastery", weeks: 2, resources: ["CSS-Tricks", "Flexbox Froggy"] },
      { skill: "React.js Basics", weeks: 3, resources: ["React Official Tutorial", "Scrimba React"] },
      { skill: "Node.js & Express", weeks: 3, resources: ["Node.js Guide", "Express.js Tutorial"] },
      { skill: "Database Design (SQL)", weeks: 2, resources: ["PostgreSQL Tutorial", "Database Design"] },
      { skill: "Git & Version Control", weeks: 1, resources: ["Git Handbook", "GitHub Learning Lab"] },
      { skill: "Advanced React (Hooks, Context)", weeks: 2, resources: ["React Hooks Guide", "React Context"] },
      { skill: "RESTful API Development", weeks: 2, resources: ["REST API Tutorial", "Postman Learning"] },
      { skill: "Testing (Jest, React Testing)", weeks: 2, resources: ["Jest Documentation", "Testing Library"] },
      { skill: "Full-Stack Project", weeks: 3, resources: ["Project Ideas", "Deployment Guide"] },
      { skill: "DevOps Basics (Docker, CI/CD)", weeks: 2, resources: ["Docker Tutorial", "GitHub Actions"] },
      { skill: "Portfolio & Job Prep", weeks: 1, resources: ["Portfolio Examples", "Resume Tips"] }
    ],
    "UX/UI Designer": [
      { skill: "Design Principles", weeks: 2, resources: ["Design Basics", "Color Theory"] },
      { skill: "Figma Mastery", weeks: 2, resources: ["Figma Academy", "Figma Community"] },
      { skill: "User Research Methods", weeks: 3, resources: ["UX Research Guide", "Interview Techniques"] },
      { skill: "Wireframing & Prototyping", weeks: 3, resources: ["Wireframe Examples", "Prototyping Best Practices"] },
      { skill: "Visual Design", weeks: 3, resources: ["Typography Guide", "Layout Principles"] },
      { skill: "Interaction Design", weeks: 2, resources: ["Microinteractions", "Animation Principles"] },
      { skill: "Design Systems", weeks: 2, resources: ["Atomic Design", "Component Libraries"] },
      { skill: "Usability Testing", weeks: 2, resources: ["Testing Methods", "Analytics Tools"] },
      { skill: "Portfolio Project 1", weeks: 3, resources: ["Case Study Examples", "Dribbble Inspiration"] },
      { skill: "Frontend Basics (HTML/CSS)", weeks: 2, resources: ["Web Development Basics", "CSS Grid"] },
      { skill: "Portfolio Project 2", weeks: 2, resources: ["Real Client Project", "Behance Portfolio"] },
      { skill: "Job Preparation", weeks: 2, resources: ["Portfolio Review", "Design Interviews"] }
    ]
  }
  
  // Use default progression if path not found
  const progression = pathProgressions[selectedPath] || pathProgressions["Software Engineer"]
  
  let currentWeek = 1
  progression.forEach((phase, index) => {
    const weeksForPhase = Math.min(phase.weeks, Math.max(1, Math.floor(weeksTotal / progression.length)))
    
    for (let week = 0; week < weeksForPhase && currentWeek <= weeksTotal; week++) {
      const milestone = {
        month: Math.ceil(currentWeek / 4),
        week: currentWeek,
        title: week === 0 ? phase.skill : `${phase.skill} (continued)`,
        description: generateMilestoneDescription(phase.skill, week, selectedPath),
        hours: Math.round(hoursPerWeek * (0.8 + Math.random() * 0.4)), // Vary hours slightly
        resources: generateResources(phase.resources, track, week === 0)
      }
      milestones.push(milestone)
      currentWeek++
    }
  })
  
  // Ensure we have exactly the right number of weeks
  while (milestones.length < weeksTotal) {
    const lastMilestone = milestones[milestones.length - 1]
    milestones.push({
      ...lastMilestone,
      week: milestones.length + 1,
      month: Math.ceil((milestones.length + 1) / 4),
      title: "Review & Practice",
      description: "Review previous concepts and work on practice problems"
    })
  }
  
  // Calculate cost estimate based on track
  const baseCost = {
    "Budget": { low: 100, mid: 300, high: 800 },
    "Balanced": { low: 200, mid: 600, high: 1500 },
    "Premium": { low: 500, mid: 1200, high: 3000 }
  }
  
  const costEstimate = baseCost[track] || baseCost["Balanced"]
  
  return {
    planId: `plan_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
    selectedPath: selectedPath,
    milestones: milestones.slice(0, weeksTotal),
    costEstimate: costEstimate,
    track: track,
    totalWeeks: weeksTotal,
    estimatedHours: milestones.reduce((sum, m) => sum + m.hours, 0)
  }
}

// Helper function to generate milestone descriptions
function generateMilestoneDescription(skill, weekInPhase, selectedPath) {
  const descriptions = {
    0: `Introduction to ${skill}. Learn fundamental concepts and setup your development environment.`,
    1: `Dive deeper into ${skill} with hands-on exercises and practical examples.`,
    2: `Advanced ${skill} techniques and best practices. Start building small projects.`,
    3: `Master ${skill} through complex challenges and real-world applications.`
  }
  
  return descriptions[Math.min(weekInPhase, 3)] || `Continue practicing ${skill} with additional exercises and projects.`
}

// Helper function to generate resources based on track
function generateResources(baseResources, track, isFirstWeek) {
  const trackMultipliers = {
    "Budget": 0.8,
    "Balanced": 1.0,
    "Premium": 1.5
  }
  
  const multiplier = trackMultipliers[track] || 1.0
  const numResources = Math.max(1, Math.round(baseResources.length * multiplier))
  
  return baseResources.slice(0, numResources).map((resourceName, index) => {
    const costs = {
      "Budget": [0, 0, 29, 49],
      "Balanced": [0, 39, 79, 149], 
      "Premium": [49, 99, 199, 299]
    }
    
    const cost = costs[track] ? costs[track][index] || 0 : 0
    
    return {
      title: resourceName,
      url: `https://example.com/${resourceName.toLowerCase().replace(/\s+/g, '-')}`,
      cost: cost,
      type: cost === 0 ? "free" : index < 2 ? "course" : "book"
    }
  })
}