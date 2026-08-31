"use client"

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X, Leaf, Sun, Moon, Heart, Users, Clock, MapPin, Phone, Mail, Instagram, Facebook, ChevronLeft, ChevronRight, Star, Sparkles, Wind, Flower2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'

export default function HomePage() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [selectedClassType, setSelectedClassType] = useState('all')

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Classes', href: '#classes' },
    { name: 'Instructors', href: '#instructors' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Book Now', href: '#booking' },
  ]

  const classes = [
    { name: 'Morning Flow', type: 'vinyasa', time: '6:30 AM', duration: '60 min', level: 'All Levels', day: 'Mon, Wed, Fri' },
    { name: 'Gentle Restore', type: 'restorative', time: '9:00 AM', duration: '75 min', level: 'Beginner', day: 'Tue, Thu' },
    { name: 'Power Vinyasa', type: 'vinyasa', time: '12:00 PM', duration: '60 min', level: 'Intermediate', day: 'Mon, Wed, Fri' },
    { name: 'Yin & Meditation', type: 'yin', time: '7:00 PM', duration: '90 min', level: 'All Levels', day: 'Daily' },
    { name: 'Prenatal Yoga', type: 'specialty', time: '10:30 AM', duration: '60 min', level: 'All Levels', day: 'Sat' },
    { name: 'Sound Bath', type: 'specialty', time: '6:00 PM', duration: '75 min', level: 'All Levels', day: 'Sun' },
  ]

  const instructors = [
    { role: 'Lead Instructor & Founder', specialties: ['Vinyasa Flow', 'Breathwork', 'Meditation'], experience: '15+ years', image: '/images/feature.png' },
    { role: 'Restorative Specialist', specialties: ['Yin Yoga', 'Gentle Flow', 'Yoga Nidra'], experience: '10+ years', image: '/images/feature.png' },
    { role: 'Movement Therapist', specialties: ['Prenatal Yoga', 'Therapeutic Yoga', 'Alignment'], experience: '8+ years', image: '/images/feature.png' },
    { role: 'Sound Healing Guide', specialties: ['Sound Bath', 'Meditation', 'Chakra Work'], experience: '12+ years', image: '/images/feature.png' },
  ]

  const testimonials = [
    { text: 'Breathe Space has transformed my relationship with my body and mind. The instructors create such a nurturing environment that I actually look forward to my morning practice.', author: 'Studio Member', membership: '2 years' },
    { text: 'After trying many studios, I finally found my home. The wabi sabi aesthetic and thoughtful approach to wellness makes every visit feel like a retreat.', author: 'Studio Member', membership: '1 year' },
    { text: 'The prenatal classes helped me stay connected to my body throughout pregnancy. The instructor was incredibly knowledgeable and supportive.', author: 'Studio Member', membership: '6 months' },
  ]

  const pricingTiers = [
    { name: 'Drop In', price: 'Single Class', features: ['Access to any class', 'Mat rental included', 'Herbal tea service', 'No commitment'], highlight: false },
    { name: 'Essence', price: 'Monthly Unlimited', features: ['Unlimited classes', 'Priority booking', 'Guest passes quarterly', 'Workshop discounts', 'Complimentary props'], highlight: true },
    { name: 'Journey', price: '10 Class Pack', features: ['10 classes', 'Valid for 3 months', 'Mat rental included', 'Flexible scheduling'], highlight: false },
  ]

  const galleryImages = [
    { src: '/images/feature.png', alt: 'Serene studio space with natural light' },
    { src: '/images/hero.png', alt: 'Morning yoga class in session' },
    { src: '/images/feature.png', alt: 'Meditation corner with plants' },
    { src: '/images/hero.png', alt: 'Props and wellness essentials' },
    { src: '/images/feature.png', alt: 'Studio entrance' },
    { src: '/images/hero.png', alt: 'Community gathering space' },
  ]

  const stats = [
    { number: '5000+', label: 'Classes Taught' },
    { number: '800+', label: 'Community Members' },
    { number: '15+', label: 'Class Styles' },
    { number: '98%', label: 'Member Satisfaction' },
  ]

  const filteredClasses = selectedClassType === 'all' 
    ? classes 
    : classes.filter(c => c.type === selectedClassType)

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#F5F0EB' }}>
      {/* Sticky Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300" style={{ backgroundColor: 'rgba(245, 240, 235, 0.95)', backdropFilter: 'blur(10px)' }}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Leaf className="w-6 h-6" style={{ color: '#9CAF88' }} />
              <span className="text-xl tracking-wide" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#3D3D3D' }}>Breathe Space</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm tracking-wide transition-colors hover:opacity-70"
                  style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#3D3D3D' }}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="md:hidden p-2"
              style={{ color: '#3D3D3D' }}
              aria-label="Toggle menu"
            >
              {mobileNavOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
              mobileNavOpen ? 'max-h-96 opacity-100 pt-6' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="flex flex-col gap-4 pb-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="text-lg tracking-wide transition-colors hover:opacity-70"
                  style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#3D3D3D' }}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Full */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.png"
            alt="Serene yoga studio with natural morning light"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(245, 240, 235, 0.4), rgba(245, 240, 235, 0.8))' }} />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-20">
          <div className="mb-8">
            <Flower2 className="w-12 h-12 mx-auto mb-6" style={{ color: '#9CAF88' }} />
          </div>
          <h1 
            className="text-5xl md:text-7xl lg:text-8xl mb-6 leading-tight"
            style={{ fontFamily: 'Cormorant Garamond, serif', color: '#3D3D3D' }}
          >
            Find Your Stillness
          </h1>
          <p 
            className="text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#8B8178' }}
          >
            A sanctuary for mindful movement, intentional breath, and inner peace. 
            Welcome to a practice rooted in presence and warmth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild
              className="px-8 py-6 text-base rounded-full transition-all hover:scale-105"
              style={{ backgroundColor: '#9CAF88', color: '#F5F0EB', fontFamily: 'Nunito Sans, sans-serif' }}
            >
              <a href="#booking">Begin Your Journey</a>
            </Button>
            <Button 
              asChild
              variant="outline"
              className="px-8 py-6 text-base rounded-full transition-all hover:scale-105"
              style={{ borderColor: '#8B8178', color: '#3D3D3D', fontFamily: 'Nunito Sans, sans-serif', backgroundColor: 'transparent' }}
            >
              <a href="#classes">Explore Classes</a>
            </Button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <Wind className="w-6 h-6" style={{ color: '#8B8178' }} />
          </div>
        </div>
      </section>

      {/* About Split */}
      <section id="about" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <Badge 
                className="mb-6 rounded-full px-4 py-1"
                style={{ backgroundColor: '#E8DDD4', color: '#8B8178', fontFamily: 'Nunito Sans, sans-serif' }}
              >
                Our Philosophy
              </Badge>
              <h2 
                className="text-4xl md:text-5xl mb-8 leading-tight"
                style={{ fontFamily: 'Cormorant Garamond, serif', color: '#3D3D3D' }}
              >
                Embrace the beauty of imperfection
              </h2>
              <div className="space-y-6" style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#8B8178' }}>
                <p className="text-lg leading-relaxed">
                  Inspired by the Japanese philosophy of wabi sabi, Breathe Space celebrates the 
                  authenticity of your practice. There is no perfect pose, only your pose in this moment.
                </p>
                <p className="text-lg leading-relaxed">
                  Our studio is designed as a retreat from the overstimulation of daily life. Natural 
                  materials, soft morning light, and intentional simplicity create space for you to 
                  reconnect with your breath and body.
                </p>
                <p className="text-lg leading-relaxed">
                  Whether you are stepping onto the mat for the first time or deepening a lifelong 
                  practice, you belong here. We welcome all bodies, all abilities, all journeys.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E8DDD4' }}>
                    <Sun className="w-5 h-5" style={{ color: '#9CAF88' }} />
                  </div>
                  <span style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#3D3D3D' }}>Grounding Practice</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E8DDD4' }}>
                    <Heart className="w-5 h-5" style={{ color: '#9CAF88' }} />
                  </div>
                  <span style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#3D3D3D' }}>Compassionate Teaching</span>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="aspect-[4/5] relative rounded-3xl overflow-hidden">
                <Image
                  src="/images/feature.png"
                  alt="Peaceful studio interior with natural elements"
                  fill
                  className="object-cover"
                />
              </div>
              <div 
                className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full"
                style={{ backgroundColor: '#E8DDD4' }}
              />
              <div 
                className="absolute -top-6 -right-6 w-20 h-20 rounded-full"
                style={{ backgroundColor: '#9CAF88', opacity: 0.3 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services / Classes List */}
      <section id="classes" className="py-24" style={{ backgroundColor: '#E8DDD4' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge 
              className="mb-6 rounded-full px-4 py-1"
              style={{ backgroundColor: '#F5F0EB', color: '#8B8178', fontFamily: 'Nunito Sans, sans-serif' }}
            >
              Class Schedule
            </Badge>
            <h2 
              className="text-4xl md:text-5xl mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: '#3D3D3D' }}
            >
              Find your flow
            </h2>
            <p 
              className="text-lg max-w-2xl mx-auto"
              style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#8B8178' }}
            >
              From energizing morning flows to restorative evening practices, 
              discover classes that meet you where you are.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {['all', 'vinyasa', 'restorative', 'yin', 'specialty'].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedClassType(type)}
                className={`px-6 py-2 rounded-full text-sm transition-all ${
                  selectedClassType === type ? 'scale-105' : 'hover:scale-105'
                }`}
                style={{ 
                  backgroundColor: selectedClassType === type ? '#9CAF88' : '#F5F0EB',
                  color: selectedClassType === type ? '#F5F0EB' : '#3D3D3D',
                  fontFamily: 'Nunito Sans, sans-serif'
                }}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          {/* Classes Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClasses.map((cls, index) => (
              <Card 
                key={index}
                className="p-8 rounded-2xl border-0 transition-all hover:shadow-lg hover:-translate-y-1"
                style={{ backgroundColor: '#F5F0EB' }}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 
                    className="text-2xl"
                    style={{ fontFamily: 'Cormorant Garamond, serif', color: '#3D3D3D' }}
                  >
                    {cls.name}
                  </h3>
                  <Badge 
                    className="rounded-full"
                    style={{ backgroundColor: '#E8DDD4', color: '#8B8178', fontFamily: 'Nunito Sans, sans-serif' }}
                  >
                    {cls.level}
                  </Badge>
                </div>
                <div className="space-y-3" style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#8B8178' }}>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{cls.time} · {cls.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sun className="w-4 h-4" />
                    <span>{cls.day}</span>
                  </div>
                </div>
                <Button 
                  asChild
                  className="w-full mt-6 rounded-full"
                  style={{ backgroundColor: '#9CAF88', color: '#F5F0EB', fontFamily: 'Nunito Sans, sans-serif' }}
                >
                  <a href="#booking">Reserve Spot</a>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Instructors */}
      <section id="instructors" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge 
              className="mb-6 rounded-full px-4 py-1"
              style={{ backgroundColor: '#E8DDD4', color: '#8B8178', fontFamily: 'Nunito Sans, sans-serif' }}
            >
              Our Guides
            </Badge>
            <h2 
              className="text-4xl md:text-5xl mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: '#3D3D3D' }}
            >
              Teachers who inspire
            </h2>
            <p 
              className="text-lg max-w-2xl mx-auto"
              style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#8B8178' }}
            >
              Our instructors bring decades of combined experience, 
              each with a unique approach to guiding your practice.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {instructors.map((instructor, index) => (
              <div key={index} className="group">
                <div className="aspect-[3/4] relative rounded-2xl overflow-hidden mb-6">
                  <Image
                    src={instructor.image}
                    alt={instructor.role}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: 'linear-gradient(to top, rgba(156, 175, 136, 0.8), transparent)' }}
                  />
                </div>
                <h3 
                  className="text-xl mb-2"
                  style={{ fontFamily: 'Cormorant Garamond, serif', color: '#3D3D3D' }}
                >
                  {instructor.role}
                </h3>
                <p 
                  className="text-sm mb-3"
                  style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#8B8178' }}
                >
                  {instructor.experience} of practice
                </p>
                <div className="flex flex-wrap gap-2">
                  {instructor.specialties.map((specialty, i) => (
                    <Badge 
                      key={i}
                      className="rounded-full text-xs"
                      style={{ backgroundColor: '#E8DDD4', color: '#8B8178', fontFamily: 'Nunito Sans, sans-serif' }}
                    >
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24" style={{ backgroundColor: '#E8DDD4' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge 
              className="mb-6 rounded-full px-4 py-1"
              style={{ backgroundColor: '#F5F0EB', color: '#8B8178', fontFamily: 'Nunito Sans, sans-serif' }}
            >
              Our Space
            </Badge>
            <h2 
              className="text-4xl md:text-5xl mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: '#3D3D3D' }}
            >
              A sanctuary designed for stillness
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <div 
                key={index}
                className={`relative rounded-2xl overflow-hidden ${
                  index === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square'
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section id="pricing" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge 
              className="mb-6 rounded-full px-4 py-1"
              style={{ backgroundColor: '#E8DDD4', color: '#8B8178', fontFamily: 'Nunito Sans, sans-serif' }}
            >
              Membership
            </Badge>
            <h2 
              className="text-4xl md:text-5xl mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: '#3D3D3D' }}
            >
              Invest in your wellbeing
            </h2>
            <p 
              className="text-lg max-w-2xl mx-auto"
              style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#8B8178' }}
            >
              Choose the path that aligns with your practice goals. 
              Contact us for current pricing and introductory offers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <Card 
                key={index}
                className={`p-8 rounded-3xl border-0 transition-all hover:shadow-xl ${
                  tier.highlight ? 'scale-105 md:scale-110' : ''
                }`}
                style={{ 
                  backgroundColor: tier.highlight ? '#9CAF88' : '#F5F0EB',
                }}
              >
                {tier.highlight && (
                  <Badge 
                    className="mb-4 rounded-full"
                    style={{ backgroundColor: '#F5F0EB', color: '#9CAF88', fontFamily: 'Nunito Sans, sans-serif' }}
                  >
                    Most Popular
                  </Badge>
                )}
                <h3 
                  className="text-2xl mb-2"
                  style={{ 
                    fontFamily: 'Cormorant Garamond, serif', 
                    color: tier.highlight ? '#F5F0EB' : '#3D3D3D' 
                  }}
                >
                  {tier.name}
                </h3>
                <p 
                  className="text-lg mb-6"
                  style={{ 
                    fontFamily: 'Nunito Sans, sans-serif', 
                    color: tier.highlight ? '#E8DDD4' : '#8B8178' 
                  }}
                >
                  {tier.price}
                </p>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, i) => (
                    <li 
                      key={i}
                      className="flex items-center gap-3 text-sm"
                      style={{ 
                        fontFamily: 'Nunito Sans, sans-serif', 
                        color: tier.highlight ? '#F5F0EB' : '#8B8178' 
                      }}
                    >
                      <Sparkles className="w-4 h-4 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  asChild
                  className="w-full rounded-full"
                  style={{ 
                    backgroundColor: tier.highlight ? '#F5F0EB' : '#9CAF88',
                    color: tier.highlight ? '#9CAF88' : '#F5F0EB',
                    fontFamily: 'Nunito Sans, sans-serif'
                  }}
                >
                  <a href="#booking">Get Started</a>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-24" style={{ backgroundColor: '#E8DDD4' }}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <Badge 
              className="mb-6 rounded-full px-4 py-1"
              style={{ backgroundColor: '#F5F0EB', color: '#8B8178', fontFamily: 'Nunito Sans, sans-serif' }}
            >
              Community Voices
            </Badge>
            <h2 
              className="text-4xl md:text-5xl"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: '#3D3D3D' }}
            >
              Stories from our sangha
            </h2>
          </div>

          <div className="relative">
            <div 
              className="p-12 rounded-3xl text-center"
              style={{ backgroundColor: '#F5F0EB' }}
            >
              <div className="flex justify-center gap-1 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" style={{ color: '#9CAF88' }} />
                ))}
              </div>
              <p 
                className="text-xl md:text-2xl mb-8 leading-relaxed italic"
                style={{ fontFamily: 'Cormorant Garamond, serif', color: '#3D3D3D' }}
              >
                &ldquo;{testimonials[activeTestimonial].text}&rdquo;
              </p>
              <p 
                className="text-sm"
                style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#8B8178' }}
              >
                {testimonials[activeTestimonial].author} · Member for {testimonials[activeTestimonial].membership}
              </p>
            </div>

            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={() => setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ backgroundColor: '#F5F0EB', color: '#3D3D3D' }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ backgroundColor: '#F5F0EB', color: '#3D3D3D' }}
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    activeTestimonial === index ? 'w-8' : ''
                  }`}
                  style={{ backgroundColor: activeTestimonial === index ? '#9CAF88' : '#8B8178' }}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-16" style={{ backgroundColor: '#9CAF88' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p 
                  className="text-4xl md:text-5xl mb-2"
                  style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F5F0EB' }}
                >
                  {stat.number}
                </p>
                <p 
                  className="text-sm tracking-wide"
                  style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#E8DDD4' }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section id="booking" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge 
                className="mb-6 rounded-full px-4 py-1"
                style={{ backgroundColor: '#E8DDD4', color: '#8B8178', fontFamily: 'Nunito Sans, sans-serif' }}
              >
                Book a Class
              </Badge>
              <h2 
                className="text-4xl md:text-5xl mb-6"
                style={{ fontFamily: 'Cormorant Garamond, serif', color: '#3D3D3D' }}
              >
                Begin your practice today
              </h2>
              <p 
                className="text-lg mb-8 leading-relaxed"
                style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#8B8178' }}
              >
                New to Breathe Space? We recommend starting with a Gentle Flow or 
                Restorative class. Reach out and we will help you find the perfect 
                entry point for your journey.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: '#E8DDD4' }}
                  >
                    <MapPin className="w-5 h-5" style={{ color: '#9CAF88' }} />
                  </div>
                  <span style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#3D3D3D' }}>
                    Located in the heart of the wellness district
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: '#E8DDD4' }}
                  >
                    <Mail className="w-5 h-5" style={{ color: '#9CAF88' }} />
                  </div>
                  <a 
                    href="mailto:hello@breathespace.studio"
                    className="hover:underline"
                    style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#3D3D3D' }}
                  >
                    hello@breathespace.studio
                  </a>
                </div>
              </div>
            </div>

            <Card 
              className="p-8 md:p-10 rounded-3xl border-0"
              style={{ backgroundColor: '#E8DDD4' }}
            >
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label 
                      className="block text-sm mb-2"
                      style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#3D3D3D' }}
                    >
                      First Name
                    </label>
                    <Input 
                      type="text"
                      className="rounded-xl border-0 h-12"
                      style={{ backgroundColor: '#F5F0EB', fontFamily: 'Nunito Sans, sans-serif' }}
                    />
                  </div>
                  <div>
                    <label 
                      className="block text-sm mb-2"
                      style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#3D3D3D' }}
                    >
                      Last Name
                    </label>
                    <Input 
                      type="text"
                      className="rounded-xl border-0 h-12"
                      style={{ backgroundColor: '#F5F0EB', fontFamily: 'Nunito Sans, sans-serif' }}
                    />
                  </div>
                </div>
                <div>
                  <label 
                    className="block text-sm mb-2"
                    style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#3D3D3D' }}
                  >
                    Email
                  </label>
                  <Input 
                    type="email"
                    className="rounded-xl border-0 h-12"
                    style={{ backgroundColor: '#F5F0EB', fontFamily: 'Nunito Sans, sans-serif' }}
                  />
                </div>
                <div>
                  <label 
                    className="block text-sm mb-2"
                    style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#3D3D3D' }}
                  >
                    Class Interest
                  </label>
                  <Input 
                    type="text"
                    placeholder="e.g., Morning Flow, Restorative"
                    className="rounded-xl border-0 h-12"
                    style={{ backgroundColor: '#F5F0EB', fontFamily: 'Nunito Sans, sans-serif' }}
                  />
                </div>
                <div>
                  <label 
                    className="block text-sm mb-2"
                    style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#3D3D3D' }}
                  >
                    Tell us about your practice
                  </label>
                  <Textarea 
                    rows={4}
                    placeholder="Experience level, any injuries we should know about, goals..."
                    className="rounded-xl border-0 resize-none"
                    style={{ backgroundColor: '#F5F0EB', fontFamily: 'Nunito Sans, sans-serif' }}
                  />
                </div>
                <Button 
                  type="submit"
                  className="w-full rounded-full h-12 text-base"
                  style={{ backgroundColor: '#9CAF88', color: '#F5F0EB', fontFamily: 'Nunito Sans, sans-serif' }}
                >
                  Request Booking
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter Strip */}
      <section className="py-16" style={{ backgroundColor: '#3D3D3D' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Leaf className="w-10 h-10 mx-auto mb-6" style={{ color: '#9CAF88' }} />
          <h3 
            className="text-3xl md:text-4xl mb-4"
            style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F5F0EB' }}
          >
            Wellness wisdom, delivered
          </h3>
          <p 
            className="mb-8"
            style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#8B8178' }}
          >
            Subscribe for mindful living tips, studio updates, and exclusive offers.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input 
              type="email"
              placeholder="Your email address"
              className="flex-1 rounded-full h-12 border-0 text-center sm:text-left"
              style={{ backgroundColor: '#F5F0EB', fontFamily: 'Nunito Sans, sans-serif' }}
            />
            <Button 
              type="submit"
              className="rounded-full h-12 px-8"
              style={{ backgroundColor: '#9CAF88', color: '#F5F0EB', fontFamily: 'Nunito Sans, sans-serif' }}
            >
              Subscribe
            </Button>
          </form>
        </div>
      </section>

      {/* Footer Full */}
      <footer className="py-16 md:py-20" style={{ backgroundColor: '#E8DDD4' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-6">
                <Leaf className="w-6 h-6" style={{ color: '#9CAF88' }} />
                <span 
                  className="text-xl tracking-wide"
                  style={{ fontFamily: 'Cormorant Garamond, serif', color: '#3D3D3D' }}
                >
                  Breathe Space
                </span>
              </Link>
              <p 
                className="max-w-sm leading-relaxed mb-6"
                style={{ fontFamily: 'Nunito Sans, sans-serif', color: '#8B8178' }}
              >
                A sanctuary for mindful movement, intentional breath, and inner peace. 
                Join our community and discover the transformative power of practice.
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  style={{ backgroundColor: '#F5F0EB', color: '#3D3D3D' }}
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  style={{ backgroundColor: '#F5F0EB', color: '#3D3D3D' }}
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 
                className="text-lg mb-6"
                style={{ fontFamily: 'Cormorant Garamond, serif', color: '#3D3D3D' }}
              >
                Quick Links
              </h4>
              <ul className="space-y-3" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                <li><a href="#about" className="transition-colors hover:opacity-70" style={{ color: '#8B8178' }}>About Us</a></li>
                <li><a href="#classes" className="transition-colors hover:opacity-70" style={{ color: '#8B8178' }}>Class Schedule</a></li>
                <li><a href="#instructors" className="transition-colors hover:opacity-70" style={{ color: '#8B8178' }}>Our Teachers</a></li>
                <li><a href="#pricing" className="transition-colors hover:opacity-70" style={{ color: '#8B8178' }}>Membership</a></li>
                <li><a href="#booking" className="transition-colors hover:opacity-70" style={{ color: '#8B8178' }}>Book Now</a></li>
              </ul>
            </div>

            <div>
              <h4 
                className="text-lg mb-6"
                style={{ fontFamily: 'Cormorant Garamond, serif', color: '#3D3D3D' }}
              >
                Contact
              </h4>
              <ul className="space-y-3" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                <li>
                  <a 
                    href="mailto:hello@breathespace.studio"
                    className="flex items-center gap-2 transition-colors hover:opacity-70"
                    style={{ color: '#8B8178' }}
                  >
                    <Mail className="w-4 h-4" />
                    hello@breathespace.studio
                  </a>
                </li>
                <li className="flex items-center gap-2" style={{ color: '#8B8178' }}>
                  <MapPin className="w-4 h-4" />
                  Wellness District
                </li>
              </ul>
            </div>
          </div>

          <div 
            className="pt-8 text-center text-sm"
            style={{ borderTop: '1px solid #8B817833', fontFamily: 'Nunito Sans, sans-serif', color: '#8B8178' }}
          >
            <p>© {new Date().getFullYear()} Breathe Space. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}