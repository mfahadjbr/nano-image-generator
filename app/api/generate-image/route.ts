import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { prompt, style, size } = await request.json()

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
    }

    const apiKey = process.env.OPENROUTER_API_KEY
    if (!apiKey) {
      console.log("[v0] Missing OPENROUTER_API_KEY environment variable")
      return NextResponse.json({ 
        error: "API key not configured. Please set OPENROUTER_API_KEY in your environment variables." 
      }, { status: 500 })
    }

    console.log("[v0] API key found, length:", apiKey.length)

    const enhancedPrompt = `${prompt}, ${style} style, high quality, detailed, vibrant colors`
    console.log("[v0] Enhanced prompt:", enhancedPrompt)

    // Use the same approach as the working n8n workflow
    // Google Gemini model with chat completions endpoint
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://nano-banana.vercel.app",
        "X-Title": "Nano Banana Image Generator",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash-image-preview:free",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: enhancedPrompt
              }
            ]
          }
        ]
      }),
    })

    console.log("[v0] OpenRouter response status:", response.status)

    if (!response.ok) {
      const errorText = await response.text()
      console.log("[v0] OpenRouter error response:", errorText)
      
      // Provide more specific error messages based on status codes
      if (response.status === 401) {
        return NextResponse.json({ 
          error: "Invalid API key. Please check your OpenRouter API key." 
        }, { status: 500 })
      } else if (response.status === 403) {
        return NextResponse.json({ 
          error: "Access denied. Your API key may not have permission for image generation." 
        }, { status: 500 })
      } else if (response.status === 429) {
        return NextResponse.json({ 
          error: "Rate limit exceeded. Please try again later." 
        }, { status: 500 })
      } else if (response.status >= 500) {
        return NextResponse.json({ 
          error: "OpenRouter service is temporarily unavailable. Please try again later." 
        }, { status: 500 })
      } else {
        return NextResponse.json({ 
          error: `OpenRouter API error: ${response.status} - ${errorText}` 
        }, { status: 500 })
      }
    }

    const data = await response.json()
    console.log("[v0] OpenRouter response data:", data)

    // Extract image URL from the Gemini response format
    const imageUrl = data.choices?.[0]?.message?.images?.[0]?.image_url?.url

    if (!imageUrl) {
      console.log("[v0] No image URL in response data:", data)
      return NextResponse.json({ 
        error: "No image URL generated. Please try again with a different prompt." 
      }, { status: 500 })
    }

    return NextResponse.json({ imageUrl })
  } catch (error) {
    console.error("[v0] Image generation error:", error)
    
    // Handle specific error types
    if (error instanceof Error) {
      if (error.message.includes("fetch")) {
        return NextResponse.json({ 
          error: "Network error. Please check your internet connection and try again." 
        }, { status: 500 })
      }
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    
    return NextResponse.json({ 
      error: "An unexpected error occurred. Please try again." 
    }, { status: 500 })
  }
}
