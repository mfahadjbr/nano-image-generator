"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Users, Zap, Heart, Github, Twitter, Mail, Globe, Code, Palette } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-card/30 to-background">
        <div className="container mx-auto max-w-5xl text-center">
          <Badge className="mb-8 bg-primary/10 text-primary px-4 py-2" variant="secondary">
            About Us
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-8 text-balance">
            The Story Behind{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Nano Banana
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're on a mission to make AI image generation accessible, fun, and absolutely bananas! 
            Our platform combines cutting-edge technology with a playful approach to creativity.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-6 bg-secondary/10 text-secondary px-4 py-2" variant="secondary">
                Our Mission
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Democratizing AI Creativity
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We believe that everyone should have access to powerful AI tools that can bring their 
                imagination to life. Whether you're an artist, designer, content creator, or just someone 
                with a wild idea, Nano Banana is here to help you create something amazing.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our platform combines state-of-the-art AI models with an intuitive interface, making 
                it easy for anyone to generate stunning images from simple text descriptions.
              </p>
            </div>
            <div className="relative">
              <div className="w-full h-80 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 rounded-2xl overflow-hidden">
                <img
                  src="/nano-banana.png"
                  alt="Nano Banana AI Art"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Sparkles className="w-12 h-12 text-secondary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-card/20">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-accent/10 text-accent px-4 py-2" variant="secondary">
              Our Values
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">What Drives Us</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These core principles guide everything we do at Nano Banana
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-card/50 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl mb-4">Innovation</CardTitle>
                <CardDescription className="text-lg leading-relaxed">
                  We're constantly exploring new AI technologies and pushing the boundaries of what's possible 
                  in image generation.
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-card/50 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-secondary" />
                </div>
                <CardTitle className="text-2xl mb-4">Accessibility</CardTitle>
                <CardDescription className="text-lg leading-relaxed">
                  We believe AI tools should be available to everyone, regardless of technical expertise 
                  or artistic background.
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-card/50 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-2xl mb-4">Community</CardTitle>
                <CardDescription className="text-lg leading-relaxed">
                  We're building a vibrant community of creators who inspire and support each other 
                  in their creative journeys.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="w-full h-80 bg-gradient-to-br from-secondary/20 via-accent/20 to-primary/20 rounded-2xl overflow-hidden relative">
                <img
                  src="/nano-banana-1756592225827.png"
                  alt="AI Technology"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.svg"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-accent/20 to-primary/20"></div>
                <div className="absolute top-4 right-4 bg-black/40 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                  AI Powered
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <Badge className="mb-6 bg-primary/10 text-primary px-4 py-2" variant="secondary">
                Technology
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Powered by Advanced AI
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Nano Banana leverages cutting-edge AI models to deliver exceptional image generation results. 
                Our platform integrates with leading AI services to provide you with the best possible output.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">State-of-the-art diffusion models</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-secondary rounded-full"></div>
                  <span className="text-muted-foreground">Real-time processing and optimization</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-accent rounded-full"></div>
                  <span className="text-muted-foreground">Multiple art styles and techniques</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-card/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-secondary/10 text-secondary px-4 py-2" variant="secondary">
              Our Team
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Meet the Creators</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A passionate team of developers, designers, and AI enthusiasts
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-xl transition-all duration-300 bg-card/50 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Code className="w-12 h-12 text-primary" />
                </div>
                <CardTitle className="text-xl">AI Engineers</CardTitle>
                <CardDescription>
                  Experts in machine learning and AI model optimization
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="border-border hover:shadow-xl transition-all duration-300 bg-card/50 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-24 h-24 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Palette className="w-12 h-12 text-secondary" />
                </div>
                <CardTitle className="text-xl">UX Designers</CardTitle>
                <CardDescription>
                  Creating intuitive and beautiful user experiences
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="border-border hover:shadow-xl transition-all duration-300 bg-card/50 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-12 h-12 text-accent" />
                </div>
                <CardTitle className="text-xl">Community</CardTitle>
                <CardDescription>
                  Building and nurturing our creative community
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge className="mb-6 bg-accent/10 text-accent px-4 py-2" variant="secondary">
            Get in Touch
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's Connect</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Have questions, suggestions, or just want to say hello? We'd love to hear from you!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button variant="outline" size="lg" className="px-8 py-6">
              <Mail className="w-5 h-5 mr-2" />
              Contact Us
            </Button>
            <Button variant="outline" size="lg" className="px-8 py-6">
              <Github className="w-5 h-5 mr-2" />
              GitHub
            </Button>
            <Button variant="outline" size="lg" className="px-8 py-6">
              <Twitter className="w-5 h-5 mr-2" />
              Twitter
            </Button>
          </div>
          
          <div className="bg-card/50 rounded-2xl p-8 border border-border/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5"></div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4">Join Our Community</h3>
              <p className="text-muted-foreground mb-6">
                Be part of the growing Nano Banana community and stay updated with the latest features and updates.
              </p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                <Link href="/generate">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Start Creating Now
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
