"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Upload, FileText, TrendingUp } from "lucide-react"

interface AnalysisResult {
  extractedText: string
  categories: { name: string; amount: number; color: string }[]
  total: number
  summary: string
}

export default function ReceiptAnalyzer() {
  const [file, setFile] = useState<File | null>(null)
  const [showResults, setShowResults] = useState(false)
  const [results, setResults] = useState<AnalysisResult | null>(null)
  const [activeSection, setActiveSection] = useState<"home" | "analyze" | "about">("home")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const analyzeReceipt = () => {
    // Simulate analysis with dummy data
    const dummyResults: AnalysisResult = {
      extractedText: `WALMART SUPERCENTER
Store #1234
123 Main Street
Date: ${new Date().toLocaleDateString()}

Milk                    $4.99
Bread                   $2.49
Chicken Breast         $12.99
Tomatoes                $3.49
Lettuce                 $2.99
Shampoo                 $6.99
T-Shirt                $15.99
----------------------------
Subtotal:              $49.93
Tax:                    $4.25
Total:                 $54.18`,
      categories: [
        { name: "Groceries", amount: 24.95, color: "#0078D4" },
        { name: "Food & Dining", amount: 0, color: "#50E6FF" },
        { name: "Clothing", amount: 15.99, color: "#00B7C3" },
        { name: "Essentials", amount: 6.99, color: "#8764B8" },
      ],
      total: 54.18,
      summary:
        "This receipt shows a balanced shopping trip with groceries making up 46% of your spending, essentials at 13%, and clothing at 29%. Your spending is well-distributed across necessary categories. Consider meal planning to optimize grocery spending further.",
    }

    setResults(dummyResults)
    setShowResults(true)
  }

  const maxAmount = results ? Math.max(...results.categories.map((c) => c.amount)) : 0

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-8 w-8 text-[#0078D4]" />
              <h1 className="text-xl md:text-2xl font-semibold text-gray-900">AI-Powered Smart Receipt Analyzer</h1>
            </div>
            <nav className="hidden md:flex gap-6">
              <button
                onClick={() => setActiveSection("home")}
                className={`text-sm font-medium transition-colors ${
                  activeSection === "home"
                    ? "text-[#0078D4] border-b-2 border-[#0078D4]"
                    : "text-gray-600 hover:text-[#0078D4]"
                } pb-1`}
              >
                Home
              </button>
              <button
                onClick={() => setActiveSection("analyze")}
                className={`text-sm font-medium transition-colors ${
                  activeSection === "analyze"
                    ? "text-[#0078D4] border-b-2 border-[#0078D4]"
                    : "text-gray-600 hover:text-[#0078D4]"
                } pb-1`}
              >
                Analyze
              </button>
              <button
                onClick={() => setActiveSection("about")}
                className={`text-sm font-medium transition-colors ${
                  activeSection === "about"
                    ? "text-[#0078D4] border-b-2 border-[#0078D4]"
                    : "text-gray-600 hover:text-[#0078D4]"
                } pb-1`}
              >
                About
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* Hero Section */}
        {activeSection === "home" && (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Analyze Your Spending with AI</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Upload your receipts and get instant insights into your spending patterns with AI-powered analysis
            </p>
          </div>
        )}

        {activeSection === "about" && (
          <Card className="max-w-3xl mx-auto p-8 shadow-lg rounded-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Project</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              The AI-Powered Smart Receipt Analyzer is designed to help individuals and businesses track their spending
              effortlessly. By leveraging advanced AI technology, we extract data from receipts and provide actionable
              insights.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Our goal is to make financial tracking accessible to everyone, helping users make informed decisions about
              their spending habits.
            </p>
            <div className="flex items-center gap-2 text-[#0078D4] font-medium">
              <TrendingUp className="h-5 w-5" />
              <span>Built for Microsoft Imagine Cup 2026</span>
            </div>
          </Card>
        )}

        {/* Upload Section */}
        {activeSection !== "about" && (
          <div className="max-w-2xl mx-auto mb-12">
            <Card className="p-8 shadow-lg rounded-lg">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#E1F5FE] mb-4">
                  <Upload className="h-8 w-8 text-[#0078D4]" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  Upload your receipt to analyze your spending
                </h3>
                <p className="text-gray-600">Supports images (JPG, PNG) and PDF files</p>
              </div>

              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#0078D4] transition-colors">
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
                    <FileText className="h-12 w-12 text-gray-400 mb-2" />
                    <span className="text-sm text-gray-600">
                      {file ? file.name : "Click to select a file or drag and drop"}
                    </span>
                  </label>
                </div>

                <Button
                  onClick={analyzeReceipt}
                  disabled={!file}
                  className="w-full bg-[#0078D4] hover:bg-[#106EBE] text-white py-6 text-lg rounded-lg shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Analyze Receipt
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Results Section */}
        {showResults && results && activeSection !== "about" && (
          <div className="max-w-6xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Analysis Results</h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Extracted Text */}
              <Card className="p-6 shadow-lg rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Extracted Receipt Text</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono">{results.extractedText}</pre>
                </div>
              </Card>

              {/* AI Summary */}
              <Card className="p-6 shadow-lg rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">AI-Generated Summary</h3>
                <p className="text-gray-700 leading-relaxed">{results.summary}</p>
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium text-gray-700">Total Spending:</span>
                    <span className="text-3xl font-bold text-[#0078D4]">${results.total.toFixed(2)}</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Category Breakdown */}
            <Card className="p-6 shadow-lg rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Category-wise Spending Breakdown</h3>
              <div className="space-y-4">
                {results.categories.map((category) => (
                  <div key={category.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700">{category.name}</span>
                      <span className="font-semibold text-gray-900">${category.amount.toFixed(2)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${(category.amount / maxAmount) * 100}%`,
                          backgroundColor: category.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Dashboard Visualization */}
            <Card className="p-6 shadow-lg rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Spending Dashboard</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {results.categories.map((category) => (
                  <div
                    key={category.name}
                    className="p-4 rounded-lg text-center"
                    style={{ backgroundColor: `${category.color}15` }}
                  >
                    <div className="text-3xl font-bold mb-1" style={{ color: category.color }}>
                      ${category.amount.toFixed(0)}
                    </div>
                    <div className="text-sm text-gray-600">{category.name}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {((category.amount / results.total) * 100).toFixed(0)}%
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-gray-600 font-medium">Built for Microsoft Imagine Cup 2026</p>
        </div>
      </footer>
    </div>
  )
}
