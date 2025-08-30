"use client"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Zap, ImageIcon, Download, Palette, Wand2, Star, Users, Clock } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-24 px-4 text-center bg-gradient-to-b from-card/30 via-background to-background">
        <div className="container mx-auto max-w-5xl">
          <Badge className="mb-8 bg-secondary text-secondary-foreground px-4 py-2 text-sm" variant="secondary">
            <Sparkles className="w-4 h-4 mr-2" />
            AI-Powered Image Generation
          </Badge>
          <h2 className="text-5xl md:text-7xl font-bold mb-8 text-balance leading-tight">
            Unleash Your Imagination with{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Nano Banana!
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 text-pretty max-w-3xl mx-auto leading-relaxed">
            Transform your wildest ideas into stunning visuals with our playful AI image generator. 
            From bananas to beyond - create anything your mind can dream up!
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105" asChild>
              <Link href="/generate">
                <Wand2 className="w-6 h-6 mr-3" />
                Generate Your Image!
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-secondary text-secondary cursor-pointer hover:bg-secondary hover:text-secondary-foreground bg-transparent text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <ImageIcon className="w-6 h-6 mr-3" />
              <Link href="/gallery">  View Gallery</Link>
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-primary mb-2">10K+</h3>
              <p className="text-muted-foreground">Happy Creators</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <ImageIcon className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-3xl font-bold text-secondary mb-2">50K+</h3>
              <p className="text-muted-foreground">Images Generated</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-3xl font-bold text-accent mb-2">5s</h3>
              <p className="text-muted-foreground">Average Generation</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 bg-card/20">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-primary/10 text-primary px-4 py-2" variant="secondary">
              Features
            </Badge>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">Why Choose Nano Banana?</h3>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our AI-powered platform makes image generation fun, fast, and absolutely bananas!
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-card/50 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl mb-4">Lightning Fast</CardTitle>
                <CardDescription className="text-lg leading-relaxed">
                  Generate stunning images in seconds with our optimized AI pipeline. No more waiting around!
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-card/50 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Palette className="w-8 h-8 text-secondary" />
                </div>
                <CardTitle className="text-2xl mb-4">Endless Creativity</CardTitle>
                <CardDescription className="text-lg leading-relaxed">
                  From realistic photos to abstract art - your imagination is the only limit. Create anything!
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-card/50 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Download className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-2xl mb-4">Easy Download</CardTitle>
                <CardDescription className="text-lg leading-relaxed">
                  High-quality images ready to download and use in your projects. No watermarks!
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-secondary/10 text-secondary px-4 py-2" variant="secondary">
              Process
            </Badge>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">How It Works</h3>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Creating amazing images is as easy as 1-2-3! Our AI does all the heavy lifting.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-3xl font-bold mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                1
              </div>
              <h4 className="text-2xl font-semibold mb-4">Describe Your Vision</h4>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Type in what you want to see - be as creative and detailed as you like! The more specific, the better.
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center text-secondary-foreground text-3xl font-bold mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                2
              </div>
              <h4 className="text-2xl font-semibold mb-4">AI Magic Happens</h4>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our advanced AI processes your request and creates something amazing in just seconds.
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center text-accent-foreground text-3xl font-bold mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                3
              </div>
              <h4 className="text-2xl font-semibold mb-4">Download & Enjoy</h4>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Get your high-quality image and share it with the world! Use it anywhere you want.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section id="gallery" className="py-24 px-4 bg-card/20">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-accent/10 text-accent px-4 py-2" variant="secondary">
              Gallery
            </Badge>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">Gallery Showcase</h3>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              See what amazing creations our users have made! Get inspired and create your own masterpieces.
            </p>
          </div>
          
          {/* Gallery Grid with Actual Images */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { id: 1, title: "Cosmic Banana", style: "Space Art", imageUrl: "/nano-banana.png" },
              { id: 2, title: "Tropical Paradise", style: "Realistic", imageUrl: "/nano-banana-1.png" },
              { id: 3, title: "Cyberpunk City", style: "Digital Art", imageUrl: "/1.png" },
              { id: 4, title: "Watercolor Dreams", style: "Watercolor", imageUrl: "/2.png" },
              { id: 5, title: "Anime Adventure", style: "Anime", imageUrl: "/nano-banana-1756592225827.png" },
              { id: 6, title: "Oil Painting", style: "Classical", imageUrl: "/Generated Image August 30, 2025 - 9_59PM.jpeg" },
              { id: 7, title: "Cartoon Fun", style: "Cartoon", imageUrl: "/nano-banana.png" },
              { id: 8, title: "Abstract Mind", style: "Abstract", imageUrl: "/nano-banana-1.png" },
            ].map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 bg-card/50 backdrop-blur-sm group">
                <div className="aspect-square relative overflow-hidden">
                  {/* Actual Image */}
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                    onError={(e) => {
                      // Fallback to placeholder if image fails to load
                      e.currentTarget.src = "/placeholder.svg"
                    }}
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-center p-4">
                      <h4 className="font-bold text-lg mb-2 drop-shadow-lg">{item.title}</h4>
                      <p className="text-sm opacity-90 drop-shadow-lg">{item.style}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300"
              asChild
            >
              <Link href="/gallery">
                <ImageIcon className="w-6 h-6 mr-3" />
              View Full Gallery
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5">
        <div className="container mx-auto max-w-5xl text-center">
          <Badge className="mb-6 bg-primary/10 text-primary px-4 py-2" variant="secondary">
            Get Started
          </Badge>
          <h3 className="text-4xl md:text-5xl font-bold mb-8">Ready to Go Bananas?</h3>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Join thousands of creators who are already using Nano Banana to bring their wildest ideas to life!
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-10 py-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105" asChild>
              <Link href="/generate">
                <Sparkles className="w-6 h-6 mr-3" />
              Start Creating Now - It's FREE!
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Star className="w-6 h-6 mr-3" />
              Learn More
          </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-primary to-secondary text-primary-foreground py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="text-3xl">🍌</div>
                <h4 className="text-2xl font-bold">Nano Banana</h4>
              </div>
              <p className="text-primary-foreground/90 text-lg leading-relaxed">
                Making AI image generation fun and accessible for everyone! Create, inspire, and go bananas with your imagination.
              </p>
            </div>
            <div>
              <h5 className="font-semibold mb-6 text-lg">Product</h5>
              <ul className="space-y-3 text-primary-foreground/90">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors duration-200 text-base">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors duration-200 text-base">
                    Gallery
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors duration-200 text-base">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors duration-200 text-base">
                    API
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-6 text-lg">Support</h5>
              <ul className="space-y-3 text-primary-foreground/90">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors duration-200 text-base">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors duration-200 text-base">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors duration-200 text-base">
                    API Docs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors duration-200 text-base">
                    Community
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-6 text-lg">Connect</h5>
              <ul className="space-y-3 text-primary-foreground/90">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors duration-200 text-base">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors duration-200 text-base">
                    Discord
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors duration-200 text-base">
                    Newsletter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors duration-200 text-base">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-primary-foreground/90">
            <p className="text-lg">&copy; 2024 Nano Banana. Made with 🍌 and AI magic!</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
