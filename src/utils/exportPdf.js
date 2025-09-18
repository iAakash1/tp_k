// Export PDF utility using html2pdf.js
// This is a placeholder implementation - requires html2pdf.js to be installed and configured

/**
 * Export the current plan to PDF
 * @param {Object} planData - The plan data to export
 * @param {string} filename - Optional filename for the PDF
 */
export const exportPlanToPDF = async (planData, filename = 'career-plan.pdf') => {
  try {
    // Check if html2pdf is available
    if (typeof window.html2pdf === 'undefined') {
      console.warn('html2pdf.js not loaded. Using browser print instead.')
      window.print()
      return
    }

    // Create a temporary element with the plan content
    const element = createPlanHTML(planData)
    
    // Configure PDF options
    const options = {
      margin: 10,
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    }

    // Generate and download the PDF
    await window.html2pdf().set(options).from(element).save()
    
    // Clean up
    document.body.removeChild(element)
    
    return { success: true }
  } catch (error) {
    console.error('Error exporting PDF:', error)
    
    // Fallback to browser print
    console.log('Falling back to browser print...')
    window.print()
    
    return { success: false, error: error.message }
  }
}

/**
 * Create HTML content for PDF export
 * @param {Object} planData - The plan data
 * @returns {HTMLElement} - The HTML element to convert to PDF
 */
const createPlanHTML = (planData) => {
  const element = document.createElement('div')
  element.style.padding = '20px'
  element.style.fontFamily = 'Arial, sans-serif'
  element.style.backgroundColor = '#ffffff'
  element.style.color = '#000000'
  
  element.innerHTML = `
    <div style="text-align: center; margin-bottom: 30px;">
      <h1 style="color: #1a73e8; margin-bottom: 10px;">${planData.selectedPath || 'Career Plan'}</h1>
      <p style="font-size: 16px; color: #666;">Personalized Learning Plan</p>
      <p style="font-size: 14px; color: #888;">Generated on ${new Date(planData.createdAt).toLocaleDateString()}</p>
    </div>

    <div style="margin-bottom: 30px;">
      <h2 style="color: #1a73e8; border-bottom: 2px solid #1a73e8; padding-bottom: 5px;">Plan Overview</h2>
      <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Duration:</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${planData.totalWeeks || 24} weeks</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Track:</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${planData.track || 'Balanced'}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Estimated Hours:</td>
          <td style="padding: 8px; border: 1px solid #ddd;">${planData.estimatedHours || planData.totalWeeks * 10} hours total</td>
        </tr>
        ${planData.costEstimate ? `
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Cost Range:</td>
          <td style="padding: 8px; border: 1px solid #ddd;">$${planData.costEstimate.low} - $${planData.costEstimate.high}</td>
        </tr>
        ` : ''}
      </table>
    </div>

    ${planData.milestones && planData.milestones.length > 0 ? `
    <div style="margin-bottom: 30px;">
      <h2 style="color: #1a73e8; border-bottom: 2px solid #1a73e8; padding-bottom: 5px;">Learning Timeline</h2>
      <div style="margin-top: 15px;">
        ${planData.milestones.map((milestone, index) => `
          <div style="margin-bottom: 20px; padding: 15px; border: 1px solid #ddd; border-radius: 8px;">
            <h3 style="color: #333; margin: 0 0 10px 0;">Week ${milestone.week}: ${milestone.title}</h3>
            <p style="margin: 5px 0; color: #666;">${milestone.description}</p>
            <div style="font-size: 14px; color: #888;">
              <span>📅 Month ${milestone.month}</span> | 
              <span>⏱️ ${milestone.hours} hours</span> | 
              <span>📚 ${milestone.resources?.length || 0} resources</span>
            </div>
            ${milestone.resources && milestone.resources.length > 0 ? `
              <div style="margin-top: 10px;">
                <strong>Resources:</strong>
                <ul style="margin: 5px 0; padding-left: 20px;">
                  ${milestone.resources.map(resource => `
                    <li style="margin: 2px 0;">
                      ${resource.title} ${resource.cost === 0 ? '(Free)' : `($${resource.cost})`}
                    </li>
                  `).join('')}
                </ul>
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>
    </div>
    ` : ''}

    <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #888; font-size: 12px;">
      <p>Generated by Student Career & Skills Advisor</p>
      <p>Visit our platform for interactive features and progress tracking</p>
    </div>
  `
  
  // Add element to body temporarily (required for html2pdf)
  element.style.position = 'absolute'
  element.style.left = '-9999px'
  document.body.appendChild(element)
  
  return element
}

/**
 * Simple browser print fallback
 */
export const printPlan = () => {
  // Hide non-printable elements
  const nonPrintable = document.querySelectorAll('.no-print, .ant-affix, .ant-back-top')
  nonPrintable.forEach(el => {
    el.style.display = 'none'
  })
  
  // Add print styles
  const printStyles = document.createElement('style')
  printStyles.textContent = `
    @media print {
      body { background: white !important; color: black !important; }
      .glass-panel { background: white !important; border: 1px solid #ccc !important; }
      .text-white { color: black !important; }
      .bg-gradient-to-br { background: white !important; }
      .neon-glow { box-shadow: none !important; }
      .gradient-text { color: #1a73e8 !important; background: none !important; }
    }
  `
  document.head.appendChild(printStyles)
  
  // Print
  window.print()
  
  // Restore elements
  setTimeout(() => {
    nonPrintable.forEach(el => {
      el.style.display = ''
    })
    document.head.removeChild(printStyles)
  }, 1000)
}

export default {
  exportPlanToPDF,
  printPlan
}