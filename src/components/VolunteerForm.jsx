import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';

const VolunteerForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    email: '',
    phone: '',
    city: '',
    availability: '',
    languages: '',
    motivation: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Store in localStorage
    const existingVolunteers = JSON.parse(localStorage.getItem('volunteers') || '[]');
    const newVolunteer = {
      ...formData,
      id: Date.now(),
      submittedAt: new Date().toISOString()
    };
    localStorage.setItem('volunteers', JSON.stringify([...existingVolunteers, newVolunteer]));

    toast({
      title: "Application Submitted Successfully! 🎉",
      description: "Thank you for your interest! We'll contact you within 2-3 business days to discuss next steps.",
      duration: 6000,
    });

    // Reset form
    setFormData({
      fullName: '',
      age: '',
      email: '',
      phone: '',
      city: '',
      availability: '',
      languages: '',
      motivation: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
      <h3 className="text-3xl font-bold text-[#8B4513] mb-8 text-center">Volunteer Application Form</h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="fullName" className="text-lg font-semibold text-gray-700 mb-2 block">Full Name *</Label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-[#8B4513] focus:outline-none"
              placeholder="Your full name"
            />
          </div>

          <div>
            <Label htmlFor="age" className="text-lg font-semibold text-gray-700 mb-2 block">Age *</Label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              required
              min="16"
              max="35"
              className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-[#8B4513] focus:outline-none"
              placeholder="16-35"
            />
          </div>

          <div>
            <Label htmlFor="email" className="text-lg font-semibold text-gray-700 mb-2 block">Email *</Label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-[#8B4513] focus:outline-none"
              placeholder="your.email@example.com"
            />
          </div>

          <div>
            <Label htmlFor="phone" className="text-lg font-semibold text-gray-700 mb-2 block">Phone Number *</Label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-[#8B4513] focus:outline-none"
              placeholder="+91 98765 43210"
            />
          </div>

          <div>
            <Label htmlFor="city" className="text-lg font-semibold text-gray-700 mb-2 block">City *</Label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
              className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-[#8B4513] focus:outline-none"
              placeholder="Your city"
            />
          </div>

          <div>
            <Label htmlFor="availability" className="text-lg font-semibold text-gray-700 mb-2 block">Availability *</Label>
            <select
              id="availability"
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              required
              className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-[#8B4513] focus:outline-none"
            >
              <option value="">Select your availability</option>
              <option value="weekday-mornings">Weekday Mornings</option>
              <option value="weekday-afternoons">Weekday Afternoons</option>
              <option value="weekday-evenings">Weekday Evenings</option>
              <option value="weekends">Weekends</option>
              <option value="flexible">Flexible</option>
            </select>
          </div>
        </div>

        <div>
          <Label htmlFor="languages" className="text-lg font-semibold text-gray-700 mb-2 block">Languages You Speak *</Label>
          <input
            type="text"
            id="languages"
            name="languages"
            value={formData.languages}
            onChange={handleChange}
            required
            className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-[#8B4513] focus:outline-none"
            placeholder="e.g., Hindi, English, Marathi"
          />
        </div>

        <div>
          <Label htmlFor="motivation" className="text-lg font-semibold text-gray-700 mb-2 block">Why do you want to volunteer with us? *</Label>
          <textarea
            id="motivation"
            name="motivation"
            value={formData.motivation}
            onChange={handleChange}
            required
            rows="5"
            className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-[#8B4513] focus:outline-none resize-none"
            placeholder="Share your motivation for joining our mission..."
          />
        </div>

        <Button type="submit" className="w-full bg-[#8B4513] hover:bg-[#6B3410] text-white text-xl py-7">
          Submit Application
        </Button>

        <p className="text-center text-base text-gray-600">
          By submitting this form, you agree to our volunteer terms and conditions.
        </p>
      </form>
    </div>
  );
};

export default VolunteerForm;