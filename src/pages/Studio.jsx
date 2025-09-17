import React, { useState, useEffect } from "react";
import { MapPin, Clock, Users, Camera, Music, Palette, Calendar, Star, Phone, Mail, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function Studio() {

  const amenities = [
    {
      icon: Palette,
      title: "Art Studios",
      description: "Fully equipped painting and drawing spaces with easels, natural lighting, and ventilation systems."
    },
    {
      icon: Camera,
      title: "Photography Studio",
      description: "Professional photo studio with lighting equipment, backdrops, and editing stations."
    },
    {
      icon: Music,
      title: "Music Production",
      description: "Soundproof recording rooms with industry-standard equipment and instruments."
    },
    {
      icon: Users,
      title: "Collaborative Spaces",
      description: "Open areas designed for group projects, workshops, and creative collaboration."
    }
  ];

  const events = [
    {
      title: "Weekly Art Circle",
      time: "Thursdays 7-9 PM",
      description: "Join fellow artists for collaborative painting sessions and creative discussions.",
      price: "$25"
    },
    {
      title: "Photography Workshops",
      time: "Saturdays 2-5 PM",
      description: "Learn from professional photographers in hands-on workshops.",
      price: "$75"
    },
    {
      title: "Music Jam Sessions",
      time: "Fridays 6-8 PM",
      description: "Open mic and collaborative music sessions for musicians of all levels.",
      price: "$15"
    },
    {
      title: "Creative Business Bootcamp",
      time: "Monthly - First Sunday",
      description: "Learn how to turn your creative passion into a sustainable business.",
      price: "$95"
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full">
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Spacious creative studio"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-8xl font-bold mb-4 tracking-tighter">
                Studio 3
              </h1>
              <p className="text-xl md:text-2xl mb-8 font-light text-gray-200">
                A space for creatives.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-black hover:bg-gray-200 rounded-full px-8 text-base">
                  Book a Tour
                </Button>
                <Button size="lg" variant="outline" className="border-white/50 text-white hover:bg-white hover:text-black rounded-full px-8 text-base backdrop-blur-sm">
                  View Membership
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Location Info */}
        <section className="mb-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tighter">
                The best place to create, in the heart of Dallas.
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our 8,000 sq ft sanctuary in Deep Ellum is designed to inspire. Surrounded by a vibrant art scene, it's the perfect place to bring your vision to life.
              </p>
              
              <div className="space-y-4 text-gray-700">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <span>2847 Main Street, Deep Ellum, Dallas, TX 75226</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <span>Open 7 days a week, 7 AM - 11 PM</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img
                src="https://images.unsplash.com/photo-1497366412874-3415097a27e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Modern studio exterior"
                className="rounded-xl"
              />
            </motion.div>
          </div>
        </section>

        {/* Amenities Section */}
        <section className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tighter">
              Creative Facilities
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Everything you need to create your best work, all under one roof.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {amenities.map((amenity, index) => (
              <motion.div
                key={amenity.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="bg-gray-50/80 p-8 rounded-xl h-full">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                      <amenity.icon className="w-6 h-6 text-gray-700" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{amenity.title}</h3>
                    <p className="text-gray-600">{amenity.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Events & Programs Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tighter">
              Events & Programs
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Join our vibrant community. Learn, connect, and get inspired.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-4">
            {events.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50/80 p-6 rounded-xl flex items-center justify-between"
              >
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{event.title}</h3>
                    <p className="text-gray-500 text-sm">{event.time}</p>
                  </div>
                  <div className="text-right">
                     <p className="font-semibold text-gray-900">{event.price}</p>
                     <Button variant="link" className="p-0 h-auto font-normal text-blue-600">Details</Button>
                  </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}