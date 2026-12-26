"use client"
import { useEffect, useState } from "react"
import { isAxiosError } from "axios"
import { CheckCircle2, Send, X } from "lucide-react"
import { contactApi, uploadApi } from "@/lib/api"

const MAX_FILE_MB = 10

const inputClass =
  "w-full border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 outline-none transition-all"
const labelClass = "block text-sm font-semibold text-slate-700 mb-2"

export function ProposalFormModal({ onClose }: { onClose: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [onClose])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")

    const form = new FormData(e.currentTarget)
    const text = (name: string) => String(form.get(name) || "").trim()
    const file = form.get("document") as File

    if (file.type !== "application/pdf") {
      setError("Please upload your proposal as a PDF file.")
      return
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setError(`The PDF must be smaller than ${MAX_FILE_MB} MB.`)
      return
    }

    setIsSubmitting(true)
    try {
      const upload = new FormData()
      upload.append("image", file) // field name expected by the upload endpoint
      const { file: uploaded } = await uploadApi.uploadProposal(upload)

      await contactApi.submit({
        name: text("name"),
        email: text("email"),
        phone: text("phone") || undefined,
        subject: text("title"),
        message: `Organization / University: ${text("organization") || "-"}\n\n${text("summary")}`,
        type: "research",
        cvUrl: uploaded.url,
      })
      setSubmitted(true)
    } catch (err) {
      const message = isAxiosError(err) ? err.response?.data?.error : undefined
      setError(message || "Your proposal could not be submitted. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="proposal-form-title"
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <h3 id="proposal-form-title" className="text-xl font-bold text-slate-900">
            Submit Your Proposal
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        {submitted ? (
          <div className="text-center px-6 py-16">
            <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h4 className="text-xl font-bold text-slate-900 mb-2">Proposal Submitted!</h4>
            <p className="text-slate-600">Our research team will review it and get back to you.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="proposal-name" className={labelClass}>Full Name *</label>
                <input id="proposal-name" name="name" maxLength={100} required className={inputClass} />
              </div>
              <div>
                <label htmlFor="proposal-email" className={labelClass}>Email *</label>
                <input id="proposal-email" name="email" type="email" maxLength={100} required className={inputClass} />
              </div>
              <div>
                <label htmlFor="proposal-phone" className={labelClass}>Phone</label>
                <input id="proposal-phone" name="phone" type="tel" maxLength={20} className={inputClass} />
              </div>
              <div>
                <label htmlFor="proposal-organization" className={labelClass}>Organization / University</label>
                <input id="proposal-organization" name="organization" maxLength={200} className={inputClass} />
              </div>
            </div>
            <div>
              <label htmlFor="proposal-title" className={labelClass}>Research Title *</label>
              <input id="proposal-title" name="title" maxLength={200} required className={inputClass} />
            </div>
            <div>
              <label htmlFor="proposal-summary" className={labelClass}>Summary *</label>
              <textarea
                id="proposal-summary"
                name="summary"
                rows={5}
                maxLength={5000}
                required
                className={`${inputClass} resize-none`}
              />
            </div>
            <div>
              <label htmlFor="proposal-document" className={labelClass}>
                Proposal Document (PDF, max {MAX_FILE_MB} MB) *
              </label>
              <input
                id="proposal-document"
                name="document"
                type="file"
                accept="application/pdf,.pdf"
                required
                className={`${inputClass} file:mr-4 file:rounded-lg file:border-0 file:bg-slate-100 file:px-4 file:py-2 file:font-semibold`}
              />
            </div>

            {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:bg-yellow-300 text-slate-900 font-bold py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              {isSubmitting ? "Submitting..." : "Submit Proposal"}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
