"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, ImageIcon, Sparkles, X } from "lucide-react"

export function EditorSection() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [prompt, setPrompt] = useState("")
  const [model, setModel] = useState("nano-banana")
  const [isDragging, setIsDragging] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)

    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const handleGenerate = () => {
    // Simulate generation - in real app, this would call an AI API
    if (uploadedImage && prompt) {
      setGeneratedImage(uploadedImage) // Placeholder - would be AI-generated result
    }
  }

  const clearImage = () => {
    setUploadedImage(null)
    setGeneratedImage(null)
  }

  return (
    <section id="editor" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-sm font-semibold text-banana-dark uppercase tracking-wide mb-2">Get Started</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Try The AI Editor</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience the power of Nano Banana&apos;s natural language image editing. Transform any photo with simple
            text commands.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Input Panel */}
          <Card className="border-2 border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-banana-dark" />
                Prompt Engine
              </CardTitle>
              <CardDescription>Transform your image with AI-powered editing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Mode Tabs */}
              <Tabs defaultValue="img2img" className="w-full">
                <TabsList className="w-full">
                  <TabsTrigger value="img2img" className="flex-1">
                    Image to Image
                  </TabsTrigger>
                  <TabsTrigger value="txt2img" className="flex-1">
                    Text to Image
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="img2img" className="space-y-4 mt-4">
                  {/* Model Selection */}
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">AI Model Selection</label>
                    <Select value={model} onValueChange={setModel}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nano-banana">🍌 Nano Banana</SelectItem>
                        <SelectItem value="nano-banana-pro">🍌 Nano Banana Pro</SelectItem>
                        <SelectItem value="seedream">SeeDream 4</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground mt-1">
                      Different models offer unique characteristics and styles
                    </p>
                  </div>

                  {/* Image Upload */}
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Reference Image</label>
                    <div
                      className={`relative border-2 border-dashed rounded-lg p-6 transition-colors ${
                        isDragging ? "border-banana bg-banana/10" : "border-border hover:border-banana/50"
                      }`}
                      onDragOver={(e) => {
                        e.preventDefault()
                        setIsDragging(true)
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                    >
                      {uploadedImage ? (
                        <div className="relative">
                          <img
                            src={uploadedImage || "/placeholder.svg"}
                            alt="Uploaded"
                            className="max-h-48 mx-auto rounded-lg object-contain"
                          />
                          <Button
                            size="icon"
                            variant="destructive"
                            className="absolute top-2 right-2 h-8 w-8"
                            onClick={clearImage}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="text-center">
                          <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                          <p className="text-sm text-muted-foreground mb-2">Drag and drop your image here, or</p>
                          <label className="cursor-pointer">
                            <span className="text-banana-dark hover:underline text-sm font-medium">Browse files</span>
                            <input type="file" accept="image/*" className="hidden" onChange={handleFileSelect} />
                          </label>
                          <p className="text-xs text-muted-foreground mt-2">Max 10MB</p>
                        </div>
                      )}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="txt2img" className="space-y-4 mt-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">AI Model Selection</label>
                    <Select value={model} onValueChange={setModel}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nano-banana">🍌 Nano Banana</SelectItem>
                        <SelectItem value="nano-banana-pro">🍌 Nano Banana Pro</SelectItem>
                        <SelectItem value="seedream">SeeDream 4</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </TabsContent>
              </Tabs>

              {/* Prompt Input */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Main Prompt</label>
                <Textarea
                  placeholder="Describe how you want to transform your image..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[100px] resize-none"
                />
              </div>

              {/* Generate Button */}
              <Button
                className="w-full bg-banana hover:bg-banana-dark text-banana-foreground font-semibold py-6"
                onClick={handleGenerate}
                disabled={!prompt}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Now
              </Button>
            </CardContent>
          </Card>

          {/* Output Panel */}
          <Card className="border-2 border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-banana-dark" />
                Output Gallery
              </CardTitle>
              <CardDescription>Your ultra-fast AI creations appear here instantly</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="aspect-square bg-secondary/50 rounded-lg flex items-center justify-center border-2 border-dashed border-border">
                {generatedImage ? (
                  <img
                    src={generatedImage || "/placeholder.svg"}
                    alt="Generated"
                    className="w-full h-full object-contain rounded-lg"
                  />
                ) : (
                  <div className="text-center p-8">
                    <div className="w-16 h-16 bg-banana/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl">🍌</span>
                    </div>
                    <p className="font-medium text-foreground mb-2">Ready for instant generation</p>
                    <p className="text-sm text-muted-foreground">Enter your prompt and unleash the power</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
