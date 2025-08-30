"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Wand2, Download, Loader2, ImageIcon, Sparkles, Palette, Settings } from "lucide-react"

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState("")
  const [style, setStyle] = useState("realistic")
  const [size, setSize] = useState("1024x1024")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please enter a description for your image")
      return
    }

    setIsGenerating(true)
    setError(null)
    setGeneratedImage(null)

    try {
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
          style,
          size,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        // Show more specific error messages
        if (data.error === "API key not configured. Please set OPENROUTER_API_KEY in your environment variables.") {
          setError("API key not configured. Please check your environment variables.")
        } else if (data.error && data.error.includes("Invalid API key")) {
          setError("Invalid API key. Please check your OpenRouter API key.")
        } else if (data.error && data.error.includes("Access denied")) {
          setError("Access denied. Your API key may not have permission for image generation.")
        } else if (data.error && data.error.includes("Rate limit exceeded")) {
          setError("Rate limit exceeded. Please try again later.")
        } else if (data.error && data.error.includes("OpenRouter service is temporarily unavailable")) {
          setError("OpenRouter service is temporarily unavailable. Please try again later.")
        } else if (data.error && data.error.includes("OpenRouter API error")) {
          setError(data.error) // Show the full error message
        } else {
          setError(data.error || "Failed to generate image. Please try again.")
        }
        return
      }

      if (data.imageUrl) {
        setGeneratedImage(data.imageUrl)
      } else {
        setError("No image URL received from the API")
      }
    } catch (err) {
      console.error("Image generation error:", err)
      if (err instanceof Error) {
        setError(`Network error: ${err.message}`)
      } else {
        setError("An unexpected error occurred. Please try again.")
      }
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement("a")
      link.href = generatedImage
      link.download = `nano-banana-${Date.now()}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center space-y-6">
        <div className="flex items-center justify-center gap-3">
          <div className="text-5xl transition-transform hover:scale-110">🍌</div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary">Nano Banana Generator</h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          Transform your imagination into stunning visuals with AI-powered image generation! 
          Create anything from realistic photos to abstract art.
        </p>
      </div>

      {/* Generation Form */}
      <Card className="border-border shadow-xl bg-card/50 backdrop-blur-sm">
        <CardHeader className="text-center pb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-3xl mb-4">Create Your Image</CardTitle>
          <CardDescription className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Describe what you want to see and let our AI bring it to life. Be as creative and detailed as you like!
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 px-8 pb-8">
          <div className="space-y-3">
            <Label htmlFor="prompt" className="text-lg font-semibold">Image Description</Label>
            <Textarea
              id="prompt"
              placeholder="A cute nano-sized banana wearing sunglasses on a tropical beach with palm trees, sunset colors, and a playful atmosphere..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="min-h-[120px] resize-none text-lg p-4 border-2 focus:border-primary transition-colors duration-200"
            />
            <p className="text-sm text-muted-foreground">
              💡 Tip: Be specific about colors, lighting, composition, and mood for better results!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="style" className="text-lg font-semibold flex items-center gap-2">
                <Palette className="w-5 h-5 text-secondary" />
                Art Style
              </Label>
              <Select value={style} onValueChange={setStyle}>
                <SelectTrigger className="h-12 text-lg border-2 focus:border-secondary transition-colors duration-200">
                  <SelectValue placeholder="Select style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="realistic">Realistic</SelectItem>
                  <SelectItem value="cartoon">Cartoon</SelectItem>
                  <SelectItem value="anime">Anime</SelectItem>
                  <SelectItem value="digital-art">Digital Art</SelectItem>
                  <SelectItem value="oil-painting">Oil Painting</SelectItem>
                  <SelectItem value="watercolor">Watercolor</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label htmlFor="size" className="text-lg font-semibold flex items-center gap-2">
                <Settings className="w-5 h-5 text-accent" />
                Image Size
              </Label>
              <Select value={size} onValueChange={setSize}>
                <SelectTrigger className="h-12 text-lg border-2 focus:border-accent transition-colors duration-200">
                  <SelectValue placeholder="Select size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1024x1024">Square (1024x1024)</SelectItem>
                  <SelectItem value="1024x1792">Portrait (1024x1792)</SelectItem>
                  <SelectItem value="1792x1024">Landscape (1792x1024)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {error && (
            <div className="p-6 bg-destructive/10 border-2 border-destructive/20 rounded-xl">
              <p className="text-base text-destructive mb-4 font-medium">{error}</p>
              {error.includes("API key not configured") && (
                <div className="text-sm text-muted-foreground bg-background p-4 rounded-lg border">
                  <p className="font-medium mb-3">To fix this error:</p>
                  <ol className="list-decimal list-inside space-y-2">
                    <li>Get an API key from <a href="https://openrouter.ai/keys" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">OpenRouter</a></li>
                    <li>Create a <code className="bg-muted px-2 py-1 rounded">.env.local</code> file in your project root</li>
                    <li>Add: <code className="bg-muted px-2 py-1 rounded">OPENROUTER_API_KEY=your_api_key_here</code></li>
                    <li>Restart your development server</li>
                  </ol>
                  <p className="mt-3 text-sm">See <code className="bg-muted px-2 py-1 rounded">SETUP.md</code> for detailed instructions.</p>
                </div>
              )}
              {error.includes("External API error") && (
                <div className="text-sm text-muted-foreground bg-background p-4 rounded-lg border">
                  <p className="font-medium mb-3">This error usually means:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>OpenRouter API is having temporary issues</li>
                    <li>Your API key may not have image generation permissions</li>
                    <li>You may have insufficient credits in your account</li>
                  </ul>
                  <p className="mt-3 text-sm">Try running <code className="bg-muted px-2 py-1 rounded">npm run test-api</code> to diagnose the issue.</p>
                </div>
              )}
            </div>
          )}

          <Button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer text-xl px-8 py-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 disabled:transform-none disabled:shadow-lg"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                Generating Magic...
              </>
            ) : (
              <>
                <Wand2 className="w-6 h-6 mr-3" />
                Generate Image
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Generated Image Display */}
      {generatedImage && (
        <Card className="border-border shadow-xl bg-card/50 backdrop-blur-sm">
          <CardHeader className="text-center pb-8">
            <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <ImageIcon className="w-8 h-8 text-secondary" />
            </div>
            <CardTitle className="text-3xl mb-4">Your Generated Image</CardTitle>
            <CardDescription className="text-lg text-muted-foreground">
              Here's your AI-generated masterpiece! Download it and share it with the world.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 px-8 pb-8">
            <div className="relative rounded-xl overflow-hidden bg-card border-2 border-border/50">
              <img
                src={generatedImage || "/placeholder.svg"}
                alt="Generated image"
                className="w-full h-auto max-h-[700px] object-contain"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleDownload}
                className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground cursor-pointer text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Download className="w-5 h-5 mr-3" />
                Download Image
              </Button>
              <Button 
                onClick={() => {
                  setPrompt("")
                  setGeneratedImage(null)
                  setError(null)
                  setStyle("realistic")
                  setSize("1024x1024")
                }} 
                variant="outline" 
                className="flex-1 text-lg px-8 py-6 border-2 hover:bg-muted/50 hover:text-primary cursor-pointer text-primary transition-all duration-300"
              >
                Generate Another
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tips */}
      <Card className="border-border bg-gradient-to-r from-primary/5 to-secondary/5 shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl flex items-center justify-center gap-3">
            <span className="text-3xl">💡</span>
            Pro Tips for Better Results
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-base">
            <div className="space-y-3">
              <Badge variant="secondary" className="text-sm px-3 py-1">
                Be Descriptive
              </Badge>
              <p className="text-muted-foreground leading-relaxed">
                Include specific details about colors, lighting, composition, and mood. 
                Instead of "a cat", try "a fluffy orange cat sitting in golden sunlight on a wooden windowsill".
              </p>
            </div>
            <div className="space-y-3">
              <Badge variant="secondary" className="text-sm px-3 py-1">
                Get Creative
              </Badge>
              <p className="text-muted-foreground leading-relaxed">
                Don't be afraid to combine unusual concepts - that's where magic happens! 
                Try mixing different styles, eras, or themes for unique results.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
