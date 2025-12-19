import type { NextApiRequest, NextApiResponse } from 'next'

interface InputValues {
  enabled: boolean
  profit1: string
  profit2: string
  profit3: string
  stopLoss: string
}

interface AllInputs {
  spot: InputValues
  futures: InputValues
  options: InputValues
  mtCopy: InputValues
}

// Validation function to check if input values are valid
function validateInputs(inputs: any): inputs is AllInputs {
  const requiredCards = ['spot', 'futures', 'options', 'mtCopy']
  
  // Check if all required cards are present
  if (!requiredCards.every(card => card in inputs)) {
    return false
  }

  // Validate each card
  for (const card of requiredCards) {
    const cardData = inputs[card]
    
    // Check if card has all required fields
    if (!cardData || typeof cardData !== 'object') {
      return false
    }

    const requiredFields = ['enabled', 'profit1', 'profit2', 'profit3', 'stopLoss']
    if (!requiredFields.every(field => field in cardData)) {
      return false
    }

    // Validate enabled is boolean
    if (typeof cardData.enabled !== 'boolean') {
      return false
    }

    // Validate profit and stopLoss values are strings (can be converted to numbers)
    const numericFields = ['profit1', 'profit2', 'profit3', 'stopLoss']
    for (const field of numericFields) {
      if (typeof cardData[field] !== 'string') {
        return false
      }
      const numValue = parseFloat(cardData[field])
      if (isNaN(numValue) || numValue < 0) {
        return false
      }
    }
  }

  return true
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ 
      error: 'Method not allowed',
      message: 'Only POST requests are allowed' 
    })
  }

  try {
    // Validate request body exists
    if (!req.body) {
      return res.status(400).json({ 
        error: 'Bad request',
        message: 'Request body is required' 
      })
    }

    // Validate input structure
    if (!validateInputs(req.body)) {
      return res.status(400).json({ 
        error: 'Validation error',
        message: 'Invalid input structure. All cards (spot, futures, options, mtCopy) must have enabled, profit1, profit2, profit3, and stopLoss fields.' 
      })
    }

    // At this point, inputs are validated
    // In a real application, you would save this data to a database
    // For now, we'll just return a success response
    
    // Example: You could save to a database here
    // await saveToDatabase(req.body)
    
    // Log the received data (in production, you might want to remove this)
    console.log('Received inputs:', JSON.stringify(req.body, null, 2))

    // Return success response
    return res.status(200).json({
      success: true,
      message: 'Inputs saved successfully!',
      data: req.body
    })

  } catch (error) {
    console.error('Error saving inputs:', error)
    return res.status(500).json({ 
      error: 'Internal server error',
      message: 'An error occurred while saving inputs. Please try again.' 
    })
  }
}


