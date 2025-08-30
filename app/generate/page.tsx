import ImageGenerator from "@/components/image-generator"

export default function GeneratePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-12 px-4">
        <ImageGenerator />
      </div>
    </div>
  )
}
