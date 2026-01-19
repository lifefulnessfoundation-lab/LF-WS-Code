import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
const SeniorRegistrationForm = () => {
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    phone: '',
    address: '',
    city: '',
    familyContact: '',
    healthStatus: '',
    interests: '',
    preferredLanguage: ''
  });
  const handleSubmit = e => {
    e.preventDefault();

    // Store in localStorage
    const existingSeniors = JSON.parse(localStorage.getItem('seniors') || '[]');
    const newSenior = {
      ...formData,
      id: Date.now(),
      submittedAt: new Date().toISOString()
    };
    localStorage.setItem('seniors', JSON.stringify([...existingSeniors, newSenior]));
    toast({
      title: "Registration Successful! 🎉",
      description: "Thank you for registering! Our team will contact you within 24 hours to schedule your first visit.",
      duration: 6000
    });

    // Reset form
    setFormData({
      fullName: '',
      age: '',
      phone: '',
      address: '',
      city: '',
      familyContact: '',
      healthStatus: '',
      interests: '',
      preferredLanguage: ''
    });
  };
  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  return <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
      <h3 className="text-3xl lg:text-4xl font-bold text-[#8B4513] mb-8 text-center">Registration Form</h3>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <Label htmlFor="fullName" className="text-xl font-semibold text-gray-700 mb-3 block">Your Name *</Label>
            <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} required className="w-full px-5 py-5 text-xl border-2 border-gray-300 rounded-lg focus:border-[#2E8B57] focus:outline-none" placeholder="Your full name" />
          </div>

          <div>
            <Label htmlFor="age" className="text-xl font-semibold text-gray-700 mb-3 block">Your Age *</Label>
            <input type="number" id="age" name="age" value={formData.age} onChange={handleChange} required min="60" className="w-full px-5 py-5 text-xl border-2 border-gray-300 rounded-lg focus:border-[#2E8B57] focus:outline-none" placeholder="Your age" />
          </div>

          <div>
            <Label htmlFor="phone" className="text-xl font-semibold text-gray-700 mb-3 block">Phone Number *</Label>
            <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required className="w-full px-5 py-5 text-xl border-2 border-gray-300 rounded-lg focus:border-[#2E8B57] focus:outline-none" placeholder="Your phone number" />
          </div>

          <div>
            <Label htmlFor="familyContact" className="text-xl font-semibold text-gray-700 mb-3 block">Family Contact Number</Label>
            <input type="tel" id="familyContact" name="familyContact" value={formData.familyContact} onChange={handleChange} className="w-full px-5 py-5 text-xl border-2 border-gray-300 rounded-lg focus:border-[#2E8B57] focus:outline-none" placeholder="Family member's number" />
          </div>

          <div>
            <Label htmlFor="city" className="text-xl font-semibold text-gray-700 mb-3 block">City *</Label>
            <input type="text" id="city" name="city" value={formData.city} onChange={handleChange} required className="w-full px-5 py-5 text-xl border-2 border-gray-300 rounded-lg focus:border-[#2E8B57] focus:outline-none" placeholder="Your city" />
          </div>

          <div>
            <Label htmlFor="preferredLanguage" className="text-xl font-semibold text-gray-700 mb-3 block">Preferred Language *</Label>
            <select id="preferredLanguage" name="preferredLanguage" value={formData.preferredLanguage} onChange={handleChange} required className="w-full px-5 py-5 text-xl border-2 border-gray-300 rounded-lg focus:border-[#2E8B57] focus:outline-none">
              <option value="">Select language</option>
              <option value="hindi">Hindi</option>
              <option value="english">English</option>
              <option value="marathi">Marathi</option>
              <option value="tamil">Tamil</option>
              <option value="telugu">Telugu</option>
              <option value="gujarati">Gujarati</option>
              <option value="bengali">Bengali</option>
              <option value="kannada">Kannada</option>
              <option value="malayalam">Malayalam</option>
            </select>
          </div>
        </div>

        <div>
          <Label htmlFor="address" className="text-xl font-semibold text-gray-700 mb-3 block">Your Address *</Label>
          <textarea id="address" name="address" value={formData.address} onChange={handleChange} required rows="3" className="w-full px-5 py-5 text-xl border-2 border-gray-300 rounded-lg focus:border-[#2E8B57] focus:outline-none resize-none" placeholder="Your complete address" />
        </div>

        <div>
          <Label htmlFor="healthStatus" className="text-xl font-semibold text-gray-700 mb-3 block">Health Status</Label>
          <textarea id="healthStatus" name="healthStatus" value={formData.healthStatus} onChange={handleChange} rows="3" className="w-full px-5 py-5 text-xl border-2 border-gray-300 rounded-lg focus:border-[#2E8B57] focus:outline-none resize-none" placeholder="Please share if you have any health conditions we should know about" />
        </div>

        <div>
          <Label htmlFor="interests" className="text-xl font-semibold text-gray-700 mb-3 block">Your Interests & Hobbies</Label>
          <textarea id="interests" name="interests" value={formData.interests} onChange={handleChange} rows="3" className="w-full px-5 py-5 text-xl border-2 border-gray-300 rounded-lg focus:border-[#2E8B57] focus:outline-none resize-none" placeholder="What do you enjoy doing? Reading, music, gardening, cooking, etc." />
        </div>

        <Button type="submit" className="w-full bg-[#2E8B57] hover:bg-[#267347] text-white text-2xl py-8">
          Submit Registration
        </Button>

        <p className="text-center text-lg text-gray-600">
          All information is kept confidential. We will contact you soon!
        </p>
      </form>
    </div>;
};
export default SeniorRegistrationForm;