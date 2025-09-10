import Replicate from 'replicate'

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN!,
})

export interface AIGoalSuggestion {
  title: string
  description: string
  steps: string[]
  timeline: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
}

export interface MentorMatchingInput {
  menteeProfile: {
    skills: string[]
    goals: string[]
    experience: string
    industry: string
  }
  availableMentors: Array<{
    id: string
    skills: string[]
    experience: string
    industry: string
    rating: number
  }>
}

export class ReplicateAIClient {
  async generateGoalSuggestions(prompt: string): Promise<AIGoalSuggestion[]> {
    try {
      const output = await replicate.run(
        "meta/llama-2-70b-chat:02e509c789964a7ea8736978a43525956ef40397be9033abf9fd2badfe68c9e3",
        {
          input: {
            prompt: `Generate 3 SMART goal suggestions based on this prompt: "${prompt}". 
                    Return as JSON array with title, description, steps (array), timeline, and difficulty.`,
            max_new_tokens: 1000,
            temperature: 0.7,
          }
        }
      ) as unknown as string

      // Parse the AI response and structure it
      return this.parseGoalSuggestions(output)
    } catch (error) {
      console.error('Error generating goal suggestions:', error)
      throw new Error('Failed to generate goal suggestions')
    }
  }

  async findBestMentorMatches(input: MentorMatchingInput): Promise<string[]> {
    try {
      const output = await replicate.run(
        "meta/llama-2-70b-chat:02e509c789964a7ea8736978a43525956ef40397be9033abf9fd2badfe68c9e3",
        {
          input: {
            prompt: `Analyze this mentee profile and find the best 3 mentor matches from the available mentors.
                    Mentee: ${JSON.stringify(input.menteeProfile)}
                    Available Mentors: ${JSON.stringify(input.availableMentors)}
                    Return mentor IDs ranked by compatibility.`,
            max_new_tokens: 500,
            temperature: 0.3,
          }
        }
      ) as unknown as string

      return this.parseMentorMatches(output)
    } catch (error) {
      console.error('Error finding mentor matches:', error)
      throw new Error('Failed to find mentor matches')
    }
  }

  async improveGoalDescription(currentDescription: string): Promise<string> {
    try {
      const output = await replicate.run(
        "meta/llama-2-70b-chat:02e509c789964a7ea8736978a43525956ef40397be9033abf9fd2badfe68c9e3",
        {
          input: {
            prompt: `Improve this goal description to be more specific, measurable, and actionable:
                    "${currentDescription}"
                    
                    Make it follow SMART criteria (Specific, Measurable, Achievable, Relevant, Time-bound).`,
            max_new_tokens: 300,
            temperature: 0.5,
          }
        }
      ) as unknown as string

      return this.cleanAIResponse(output)
    } catch (error) {
      console.error('Error improving goal description:', error)
      throw new Error('Failed to improve goal description')
    }
  }

  private parseGoalSuggestions(aiResponse: string): AIGoalSuggestion[] {
    try {
      // Try to extract JSON from AI response
      const jsonMatch = aiResponse.match(/\[[\s\S]*\]/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
      
      // Fallback: create structured suggestions from text
      return this.createFallbackSuggestions()
    } catch {
      return this.createFallbackSuggestions()
    }
  }

  private parseMentorMatches(aiResponse: string): string[] {
    try {
      // Extract mentor IDs from AI response
      const matches = aiResponse.match(/[a-f0-9-]{36}/g) || []
      return matches.slice(0, 3)
    } catch {
      return []
    }
  }

  private cleanAIResponse(response: string): string {
    // Remove common AI response prefixes/suffixes
    return response
      .replace(/^(Here's an improved version:|Improved description:)/i, '')
      .replace(/^["']|["']$/g, '')
      .trim()
  }

  private createFallbackSuggestions(): AIGoalSuggestion[] {
    // Create basic suggestions if AI parsing fails
    return [
      {
        title: "Improve Professional Skills",
        description: "Develop key professional skills to advance your career",
        steps: ["Identify skill gaps", "Create learning plan", "Practice regularly", "Seek feedback"],
        timeline: "3 months",
        difficulty: "intermediate"
      }
    ]
  }
}

export const aiClient = new ReplicateAIClient()
