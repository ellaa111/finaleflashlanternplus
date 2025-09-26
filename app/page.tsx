import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { HeaderSearch } from "@/components/header-search" // Import HeaderSearch component
import {
  ArrowRight,
  Droplets,
  Wrench,
  Waves,
  Heart,
  ChefHat,
  Lightbulb,
  Settings,
  Leaf,
  Zap,
  Phone,
  MapPin,
  Mail,
  Menu,
  Clock,
} from "lucide-react"
import HeroSlideshow from "@/components/hero-slideshow"

const productCategories = [
  {
    title: "Water Pumps",
    description: "Industrial and commercial water pumping solutions for all applications",
    icon: Wrench,
    href: "/products/water-pumps",
    color: "bg-blue-500",
    itemCount: "12 items",
  },
  {
    title: "Water Treatment",
    description: "Advanced water purification and treatment systems",
    icon: Droplets,
    href: "/products/water-treatment",
    color: "bg-cyan-500",
    itemCount: "5 items",
  },
  {
    title: "Swimming Pools",
    description: "Complete pool equipment and maintenance solutions",
    icon: Waves,
    href: "/products/swimming-pools",
    color: "bg-blue-600",
    itemCount: "2 items",
  },
  {
    title: "Power Extensions",
    description: "Electrical power extension and distribution solutions",
    icon: Zap,
    href: "/products/power-extensions",
    color: "bg-yellow-500",
    itemCount: "2 items",
  },
  {
    title: "Appliances",
    description: "Home and commercial appliances for everyday use",
    icon: Settings,
    href: "/products/appliances",
    color: "bg-gray-500",
    itemCount: "4 items",
  },
  {
    title: "Personal Care",
    description: "Health and wellness products for personal use",
    icon: Heart,
    href: "/products/personal-care",
    color: "bg-pink-500",
    itemCount: "4 items",
  },
  {
    title: "Kitchen Appliances",
    description: "Modern kitchen equipment and appliances",
    icon: ChefHat,
    href: "/products/kitchen-appliances",
    color: "bg-orange-500",
    itemCount: "9 items",
  },
  {
    title: "Solar LED Flood Light",
    description: "Energy-efficient outdoor lighting solutions",
    icon: Lightbulb,
    href: "/products/solar-flood-light",
    color: "bg-amber-500",
    itemCount: "1 item",
  },
  {
    title: "Controllers",
    description: "Smart control systems and automation equipment",
    icon: Settings,
    href: "/products/controllers",
    color: "bg-purple-500",
    itemCount: "5 items",
  },
  {
    title: "Lighting Devices",
    description: "Professional lighting equipment and fixtures",
    icon: Lightbulb,
    href: "/products/lighting-devices",
    color: "bg-indigo-500",
    itemCount: "4 items",
  },
  {
    title: "Coconut Coir Seed Starter Pots",
    description: "Eco-friendly biodegradable seed starting solutions",
    icon: Leaf,
    href: "/products/coconut-coir-pots",
    color: "bg-green-500",
    itemCount: "Available",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Company Info */}
            <div className="flex items-center space-x-4">
              <div className="bg-orange-500 rounded-lg p-2">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">FlashLanternplus</h1>
                <div className="text-sm text-gray-600 flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3" />
                    <span>Licensed Address House, Ground Floor</span>
                  </div>
                </div>
                <div className="text-sm text-gray-600 flex items-center space-x-4">
                  <span>Tom Mboya Street</span>
                  <div className="flex items-center space-x-1">
                    <Phone className="w-3 h-3" />
                    <span>Tel: 0710345944</span>
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  <span>Nairobi-Kenya</span>
                </div>
              </div>
            </div>

            <div className="hidden lg:flex items-center space-x-6">
              <HeaderSearch />
            </div>

            {/* Social Media Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Link href="https://facebook.com/flashlanternplus" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="p-2 hover:bg-blue-50">
                    <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </Button>
                </Link>
                <Link href="https://twitter.com/flashlanternplus" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="p-2 hover:bg-blue-50">
                    <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                    </svg>
                  </Button>
                </Link>
                <Link href="https://instagram.com/flashlanternplus" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="p-2 hover:bg-pink-50">
                    <svg className="w-4 h-4 text-pink-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.418-3.323C6.001 8.198 7.152 7.708 8.449 7.708s2.448.49 3.323 1.416c.875.875 1.365 2.026 1.365 3.323s-.49 2.448-1.365 3.323c-.875.807-2.026 1.218-3.323 1.218zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.875-.875-1.365-2.026-1.365-3.323s.49-2.448 1.365-3.323c.875-.926 2.026-1.416 3.323-1.416s2.448.49 3.323 1.416c.875.875 1.365 2.026 1.365 3.323s-.49 2.448-1.365 3.323z" />
                    </svg>
                  </Button>
                </Link>
                <Link href="https://linkedin.com/company/flashlanternplus" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="p-2 hover:bg-blue-50">
                    <svg className="w-4 h-4 text-blue-700" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </Button>
                </Link>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <Link href="/" className="text-orange-500 font-semibold hover:text-orange-600 transition-colors">
                Home
              </Link>
              <Link href="/categories" className="text-gray-700 hover:text-orange-500 transition-colors">
                Categories
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-orange-500 transition-colors">
                About
              </Link>
              <Link href="/services" className="text-gray-700 hover:text-orange-500 transition-colors">
                Our Services
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-orange-500 transition-colors">
                Contact
              </Link>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white px-6">Get Quote</Button>
            </nav>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="sm" className="lg:hidden">
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <HeroSlideshow />

      {/* Featured Product - Vuna Seed Starter Pots */}
      <section className="py-16 bg-green-50 dark:bg-green-950/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Leaf className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Use Vuna Seed Starter Pots, Save The Environment And Future Generations
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              Our eco-friendly coconut coir seed starter pots are biodegradable and perfect for sustainable gardening
              practices.
            </p>
            <Button size="lg" className="bg-green-600 hover:bg-green-700">
              Learn More About Vuna Pots
            </Button>
          </div>
        </div>
      </section>

      {/* Browse Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Browse our Categories</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our comprehensive range of products across multiple categories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {productCategories.map((category, index) => {
              const IconComponent = category.icon
              return (
                <Card
                  key={index}
                  className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-0 shadow-lg overflow-hidden"
                >
                  <div className="relative">
                    <div
                      className={`h-2 ${category.color} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}
                    />
                  </div>
                  <CardHeader className="pb-4">
                    <div
                      className={`w-16 h-16 rounded-xl ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}
                    >
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-orange-500 transition-colors duration-300">
                      {category.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 leading-relaxed">{category.description}</CardDescription>
                    <div className="text-sm text-orange-500 font-semibold mt-2">{category.itemCount}</div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Link href={category.href}>
                      <Button className="w-full bg-gray-100 text-gray-700 hover:bg-orange-500 hover:text-white transition-all duration-300 group-hover:shadow-lg">
                        View Products
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Visit Our Location Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">Visit Our Location</h3>
            <p className="text-lg text-muted-foreground">Find us at our Nairobi office for personalized service</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Google Maps Embed */}
              <div className="bg-card rounded-lg shadow-lg overflow-hidden">
                <div className="w-full h-80">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8199!2d36.8219!3d-1.2921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d22c5b7c7b%3A0x1234567890abcdef!2sTom%20Mboya%20Street%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1234567890123!5m2!1sen!2ske"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Flashlantern Plus Location"
                  ></iframe>
                </div>
              </div>

              {/* Location Details */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-primary" />
                      Our Address
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Licensed Address House, Ground Floor
                      <br />
                      Tom Mboya Street
                      <br />
                      Nairobi, Kenya
                      <br />
                      P.O. Box 7095 - 00623
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Phone className="w-5 h-5 text-primary" />
                      Contact Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        <span>0710345944</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        <span>info@flashlanternplus.com</span>
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-primary" />
                      Business Hours
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Monday - Friday</span>
                        <span>8:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Saturday</span>
                        <span>9:00 AM - 4:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sunday</span>
                        <span>Closed</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold text-foreground mb-4">Flashlantern Plus</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Your trusted partner for quality products that simplify life and elevate experiences.
              </p>
              <p className="text-xs text-muted-foreground mb-4">
                P.O. Box 7095 - 00623
                <br />
                Nairobi, Kenya
              </p>
              {/* Social Media Buttons */}
              <div className="flex items-center space-x-3">
                <Link href="https://facebook.com/flashlanternplus" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="p-2 hover:bg-blue-50">
                    <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </Button>
                </Link>
                <Link href="https://twitter.com/flashlanternplus" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="p-2 hover:bg-blue-50">
                    <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                    </svg>
                  </Button>
                </Link>
                <Link href="https://instagram.com/flashlanternplus" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="p-2 hover:bg-pink-50">
                    <svg className="w-5 h-5 text-pink-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.418-3.323C6.001 8.198 7.152 7.708 8.449 7.708s2.448.49 3.323 1.416c.875.875 1.365 2.026 1.365 3.323s-.49 2.448-1.365 3.323c-.875.807-2.026 1.218-3.323 1.218zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.875-.875-1.365-2.026-1.365-3.323s.49-2.448 1.365-3.323c.875-.926 2.026-1.416 3.323-1.416s2.448.49 3.323 1.416c.875.875 1.365 2.026 1.365 3.323s-.49 2.448-1.365 3.323z" />
                    </svg>
                  </Button>
                </Link>
                <Link href="https://linkedin.com/company/flashlanternplus" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="p-2 hover:bg-blue-50">
                    <svg className="w-5 h-5 text-blue-700" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </Button>
                </Link>
                <Link href="mailto:info@flashlanternplus.com">
                  <Button variant="ghost" size="sm" className="p-2 hover:bg-gray-50">
                    <Mail className="w-5 h-5 text-gray-600" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Categories</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>
                  <Link href="/products/water-pumps" className="hover:text-foreground transition-colors">
                    Water Pumps
                  </Link>
                </li>
                <li>
                  <Link href="/products/water-treatment" className="hover:text-foreground transition-colors">
                    Water Treatment
                  </Link>
                </li>
                <li>
                  <Link href="/products/kitchen-appliances" className="hover:text-foreground transition-colors">
                    Kitchen Appliances
                  </Link>
                </li>
                <li>
                  <Link href="/products/solar-flood-light" className="hover:text-foreground transition-colors">
                    Solar Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/products/power-extensions" className="hover:text-foreground transition-colors">
                    Power Extensions
                  </Link>
                </li>
                <li>
                  <Link href="/products/appliances" className="hover:text-foreground transition-colors">
                    Appliances
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>
                  <Link href="/about" className="hover:text-foreground transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/categories" className="hover:text-foreground transition-colors">
                    All Categories
                  </Link>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Connect</h3>
              <p className="text-muted-foreground text-sm mb-4">Stay updated with our latest products and offers</p>
              <Button className="w-full mb-4">Get In Touch</Button>
              {/* Contact Info */}
              <div className="text-sm text-muted-foreground space-y-1">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>0710345944</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>info@flashlanternplus.com</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-muted-foreground text-sm">
            <p>&copy; Flashlanternpluslimited 2014. All rights reserved</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
