"use client"

import { useState } from "react"
import ProfileForm from "@/components/profile-form"
import RecommendationResults from "@/components/recommendation-results"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function RecommendPage() {
  const [step, setStep] = useState("form")
  const [profile, setProfile] = useState(null)

  const handleProfileSubmit = (formData) => {
    setProfile(formData)
    setStep("results")
  }

  const handleBack = () => {
    setStep("form")
    setProfile(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          {step === "results" && (
            <button onClick={handleBack} className="flex items-center gap-2 text-slate-600 hover:text-slate-900">
              <ChevronLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
          )}
          <Link href="/">
            <button className="text-slate-600 hover:text-slate-900 ml-auto">Home</button>
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {step === "form" && <ProfileForm onSubmit={handleProfileSubmit} />}
        {step === "results" && profile && <RecommendationResults profile={profile} />}
      </div>
    </div>
  )
}
