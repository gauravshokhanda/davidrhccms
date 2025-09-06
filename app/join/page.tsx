"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";
import Image from "next/image";

export default function Join() {
  const joinData = {
    hero: {
      title: "Join our network",
      backgroundImage: "/join/Hero.png",
    },
    intro:
      "Help us build resilient communities. Share your skills, learn from others, and contribute to meaningful change in your area.",
    form: {
      fields: {
        name: { label: "Full Name *", type: "text", required: true },
        email: { label: "Email Address *", type: "email", required: true },
        phone: { label: "Phone Number", type: "tel" },
        location: { label: "Location (City, State/Province)", type: "text" },
        interests: {
          label: "Areas of Interest",
          type: "select",
          options: [
            { value: "", label: "Select your primary interest" },
            { value: "community", label: "Community Organizing" },
            { value: "land", label: "Land & Ecology" },
            { value: "learning", label: "Learning & Skills" },
            { value: "governance", label: "Governance & Decision Making" },
            { value: "technology", label: "Appropriate Technology" },
            { value: "economics", label: "Community Economics" },
            { value: "all", label: "All of the above" },
          ],
        },
        experience: {
          label: "Relevant Experience",
          type: "textarea",
          placeholder:
            "Tell us about your background, skills, or experience related to community resilience...",
        },
        notes: {
          label: "Additional Notes",
          type: "textarea",
          placeholder:
            "Anything else you'd like us to know? Questions about getting involved?",
        },
      },
      submitText: "Submit Application",
      confirmationText: "We'll respond within 48 hours with next steps.",
    },
    success: {
      title: "Thank you for joining!",
      message:
        "We've received your information and will be in touch within 48 hours. In the meantime, you'll receive our welcome packet with next steps.",
      buttonText: "Submit another application",
    },
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interests: "",
    experience: "",
    location: "",
    notes: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        alert(
          "There was an error submitting your application. Please try again."
        );
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert(
        "There was an error submitting your application. Please try again."
      );
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-light-green flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl p-12 shadow-sm">
            <CheckCircle size={64} className="mx-auto text-green-600 mb-6" />
            <h1 className="font-space-grotesk text-3xl font-bold text-gray-900 mb-4">
              {joinData.success.title}
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {joinData.success.message}
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="text-royal-green hover:underline font-medium"
            >
              {joinData.success.buttonText}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-64 overflow-hidden flex items-center justify-center">
        <Image
          src={joinData.hero.backgroundImage}
          alt="Join Hero"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-space-grotesk text-4xl lg:text-5xl font-bold text-white">
            {joinData.hero.title}
          </h1>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xl text-gray-600 leading-relaxed">
              {joinData.intro}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-8 bg-gray-50 rounded-2xl p-8"
          >
            {/* Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {joinData.form.fields.name.label}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-royal-green outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {joinData.form.fields.email.label}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-royal-green outline-none"
                />
              </div>
            </div>

            {/* Phone + Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {joinData.form.fields.phone.label}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-royal-green outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {joinData.form.fields.location.label}
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-royal-green outline-none"
                />
              </div>
            </div>

            {/* Interests */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {joinData.form.fields.interests.label}
              </label>
              <select
                name="interests"
                value={formData.interests}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-royal-green outline-none bg-white"
              >
                {joinData.form.fields.interests.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Experience */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {joinData.form.fields.experience.label}
              </label>
              <textarea
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                rows={4}
                placeholder={joinData.form.fields.experience.placeholder}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-royal-green outline-none resize-none"
              />
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {joinData.form.fields.notes.label}
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                placeholder={joinData.form.fields.notes.placeholder}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-royal-green outline-none resize-none"
              />
            </div>

            {/* Submit */}
            <div className="text-center">
              <button
                type="submit"
                className="bg-royal-green text-white px-12 py-4 rounded-lg hover:bg-opacity-90 transition-colors duration-200 font-medium text-lg"
              >
                {joinData.form.submitText}
              </button>
              <p className="text-sm text-gray-500 mt-4">
                {joinData.form.confirmationText}
              </p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
