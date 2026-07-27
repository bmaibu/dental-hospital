const bcrypt = require('bcryptjs');

// Pre-hashed password for Admin@12345
const adminPasswordHash = bcrypt.hashSync('Admin@12345', 10);

const store = {
  users: [
    {
      _id: 'usr_1',
      name: 'Dr. Srikanth M.',
      email: 'admin@srikanthdental.com',
      password: adminPasswordHash,
      role: 'admin',
      phone: '097739 03193',
      createdAt: new Date('2024-01-01T00:00:00.000Z')
    },
    {
      _id: 'usr_2',
      name: 'Clinic Manager',
      email: 'manager@srikanthdental.com',
      password: adminPasswordHash,
      role: 'admin',
      phone: '097739 03194',
      createdAt: new Date('2024-02-01T00:00:00.000Z')
    }
  ],
  doctors: [
    {
      _id: 'doc_1',
      name: 'Dr. Srikanth M.',
      qualification: 'BDS, MDS (Oral & Maxillofacial Surgery)',
      specialization: 'Implantologist & Oral Surgeon',
      experienceYears: 15,
      rating: 4.9,
      reviewsCount: 340,
      photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop',
      bio: 'Leading Chief Dental Surgeon with 15+ years of clinical excellence in dental implants, full-mouth rehabilitation, and painless wisdom tooth extractions.',
      timings: 'Mon - Sat: 9:30 AM - 2:00 PM, 5:00 PM - 8:30 PM',
      consultationFee: 500,
      isAvailable: true,
      services: ['Dental Implants', 'Oral Surgery', 'Wisdom Tooth Extraction']
    },
    {
      _id: 'doc_2',
      name: 'Dr. Ananya Reddy',
      qualification: 'BDS, MDS (Endodontics & Conservative Dentistry)',
      specialization: 'Root Canal Specialist',
      experienceYears: 11,
      rating: 4.9,
      reviewsCount: 215,
      photo: 'https://images.unsplash.com/photo-1594824813566-88855ce7896c?q=80&w=800&auto=format&fit=crop',
      bio: 'Specialist in microscopic single-sitting root canals, aesthetic restorations, and tooth preservation techniques with ultra-gentle care.',
      timings: 'Mon - Sat: 10:00 AM - 1:30 PM, 4:30 PM - 8:00 PM',
      consultationFee: 400,
      isAvailable: true,
      services: ['Root Canal Treatment', 'Dental Crowns', 'Cosmetic Fillings']
    },
    {
      _id: 'doc_3',
      name: 'Dr. Rajesh Varma',
      qualification: 'BDS, MDS (Orthodontics & Dentofacial Orthopedics)',
      specialization: 'Orthodontist & Aligners Specialist',
      experienceYears: 12,
      rating: 4.8,
      reviewsCount: 180,
      photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=800&auto=format&fit=crop',
      bio: 'Expert in invisible aligners, clear braces, and smile alignment for teenagers and adults. Certified Invisalign provider.',
      timings: 'Mon - Sat: 11:00 AM - 4:00 PM, 6:00 PM - 9:00 PM',
      consultationFee: 500,
      isAvailable: true,
      services: ['Orthodontics & Braces', 'Clear Aligners', 'Smile Designing']
    },
    {
      _id: 'doc_4',
      name: 'Dr. Sneha K.',
      qualification: 'BDS, MDS (Pediatric & Preventive Dentistry)',
      specialization: 'Pediatric Dentist',
      experienceYears: 8,
      rating: 4.9,
      reviewsCount: 145,
      photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop',
      bio: 'Friendly and compassionate children dentist dedicated to preventive dental care, fluoride therapy, and stress-free treatments.',
      timings: 'Mon - Sat: 9:00 AM - 1:00 PM, 4:00 PM - 7:30 PM',
      consultationFee: 400,
      isAvailable: true,
      services: ['Pediatric Dentistry', 'Fluoride Treatment', 'Dental Sealants']
    }
  ],
  services: [
    {
      _id: 'srv_1',
      title: 'Dental Implants',
      slug: 'dental-implants',
      iconName: 'ShieldCheck',
      shortDescription: 'Permanent, natural-looking replacement for missing teeth using titanium implants and ceramic crowns.',
      fullDescription: 'At Srikanth Dental Hospital, we utilize modern computer-guided dental implant techniques that ensure painless placement, fast healing, and permanent tooth restoration. Implants function like your natural root structure, preserving jawbone density and facial aesthetics.',
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop',
      features: ['Lifetime Warranty Option', 'Computer Guided Accuracy', 'Painless Local Anesthesia', 'Natural Aesthetic Match'],
      priceRange: '₹18,000 - ₹45,000',
      durationMinutes: 60,
      category: 'Restorative'
    },
    {
      _id: 'srv_2',
      title: 'Root Canal Treatment',
      slug: 'root-canal-treatment',
      iconName: 'Zap',
      shortDescription: 'Painless single-sitting root canal treatment to save infected or severely damaged teeth.',
      fullDescription: 'Save your natural tooth with our high-precision rotary Endodontics. We remove infected pulp, sterilize the canals under rubber dam isolation, and seal them securely to eliminate toothache immediately.',
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop',
      features: ['Single Sitting Available', 'Rotary Endodontic System', 'Zero Pain Protocol', 'High Durability Zirconia Crowns'],
      priceRange: '₹3,500 - ₹8,500',
      durationMinutes: 45,
      category: 'Endodontics'
    },
    {
      _id: 'srv_3',
      title: 'Cosmetic Dentistry & Veneers',
      slug: 'cosmetic-dentistry',
      iconName: 'Sparkles',
      shortDescription: 'Transform your smile with porcelain veneers, smile design, composite bonding, and gum contouring.',
      fullDescription: 'Achieve a radiant, picture-perfect smile tailored to your facial proportions. Our digital smile design technology lets you preview your new smile before procedure commencement.',
      image: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?q=80&w=800&auto=format&fit=crop',
      features: ['Digital Smile Preview', 'Ultra-thin Porcelain Veneers', 'Stain Resistant Materials', 'Quick 2-Session Results'],
      priceRange: '₹5,000 - ₹25,000',
      durationMinutes: 60,
      category: 'Cosmetic'
    },
    {
      _id: 'srv_4',
      title: 'Orthodontics & Aligners',
      slug: 'orthodontics-aligners',
      iconName: 'Smile',
      shortDescription: 'Straighten misaligned teeth with clear invisible aligners or ceramic ceramic/metal braces.',
      fullDescription: 'We provide custom teeth alignment treatment for children, teenagers, and adults using 3D scanned clear aligners and modern self-ligating braces with minimal discomfort.',
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop',
      features: ['3D Scanned Clear Aligners', 'Ceramic & Metal Braces', 'Monthly Payment EMI Available', 'Discreet & Removable Options'],
      priceRange: '₹25,000 - ₹95,000',
      durationMinutes: 30,
      category: 'Orthodontics'
    },
    {
      _id: 'srv_5',
      title: 'Teeth Whitening',
      slug: 'teeth-whitening',
      iconName: 'Sun',
      shortDescription: 'Professional laser teeth whitening for up to 8 shades brighter teeth in just 45 minutes.',
      fullDescription: 'Remove deep stubborn stains caused by tea, coffee, smoking, or aging safely under clinical supervision. Safe for tooth enamel with long-lasting brilliant results.',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop',
      features: ['Instant 8-Shade Lighter', 'Enamel-Safe Formulation', 'Sensitivity Relief Gel Included', 'Includes Home Care Kit'],
      priceRange: '₹4,500 - ₹9,000',
      durationMinutes: 45,
      category: 'Cosmetic'
    },
    {
      _id: 'srv_6',
      title: 'Pediatric Dentistry',
      slug: 'pediatric-dentistry',
      iconName: 'Heart',
      shortDescription: 'Gentle, child-friendly dental care including cavity fillings, fluoride, and space maintainers.',
      fullDescription: 'We create a fun, stress-free environment for kids to build lifelong healthy dental habits. Our specialists handle pediatric dental decay, habits correction, and early interception.',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop',
      features: ['Child-Friendly Environment', 'Pain-Free Cavity Fillings', 'Protective Sealants', 'Habit Correction Appliances'],
      priceRange: '₹1,200 - ₹4,500',
      durationMinutes: 30,
      category: 'Pediatric'
    },
    {
      _id: 'srv_7',
      title: 'Wisdom Tooth Surgery',
      slug: 'wisdom-tooth-surgery',
      iconName: 'Scissors',
      shortDescription: 'Pain-free extraction of impacted wisdom teeth with quick surgical recovery.',
      fullDescription: 'Relieve wisdom tooth swelling, infection, or crowding with painless microsurgical extraction performed under sterile operating protocols.',
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop',
      features: ['Painless Local Anesthesia', 'Minimal Swelling Protocol', 'Same-Day Discharge', 'Post-Op Followup Included'],
      priceRange: '₹3,000 - ₹8,000',
      durationMinutes: 45,
      category: 'Surgery'
    },
    {
      _id: 'srv_8',
      title: 'Emergency Dental Care',
      slug: 'emergency-dental-care',
      iconName: 'PhoneCall',
      shortDescription: 'Immediate treatment for acute toothache, broken teeth, knocked-out teeth, and facial trauma.',
      fullDescription: 'Dental emergencies need instant attention. Our clinic prioritizes walk-ins and emergency phone calls to relieve pain and prevent further nerve damage immediately.',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop',
      features: ['Priority Walk-In Slots', 'Immediate Pain Relief', 'Trauma Stabilization', 'On-Call Emergency Line'],
      priceRange: '₹500 - ₹3,000',
      durationMinutes: 30,
      category: 'Emergency'
    }
  ],
  appointments: [
    {
      _id: 'apt_101',
      appointmentId: 'SDH-2026-8801',
      patientName: 'Ramesh Kumar',
      patientPhone: '98490 12345',
      patientEmail: 'ramesh.k@gmail.com',
      serviceId: 'srv_1',
      serviceName: 'Dental Implants',
      doctorId: 'doc_1',
      doctorName: 'Dr. Srikanth M.',
      date: '2026-07-25',
      timeSlot: '11:00 AM',
      status: 'Confirmed',
      notes: 'Consultation for lower molar implant restoration.',
      createdAt: new Date('2026-07-23T10:30:00.000Z')
    },
    {
      _id: 'apt_102',
      appointmentId: 'SDH-2026-8802',
      patientName: 'Priya Sharma',
      patientPhone: '97001 98765',
      patientEmail: 'priya.s@yahoo.com',
      serviceId: 'srv_2',
      serviceName: 'Root Canal Treatment',
      doctorId: 'doc_2',
      doctorName: 'Dr. Ananya Reddy',
      date: '2026-07-25',
      timeSlot: '05:30 PM',
      status: 'Pending',
      notes: 'Severe upper tooth pain since yesterday.',
      createdAt: new Date('2026-07-24T08:15:00.000Z')
    },
    {
      _id: 'apt_103',
      appointmentId: 'SDH-2026-8803',
      patientName: 'Vikram Rao',
      patientPhone: '99890 54321',
      patientEmail: 'vikram.rao@outlook.com',
      serviceId: 'srv_4',
      serviceName: 'Orthodontics & Aligners',
      doctorId: 'doc_3',
      doctorName: 'Dr. Rajesh Varma',
      date: '2026-07-26',
      timeSlot: '06:00 PM',
      status: 'Confirmed',
      notes: 'Interested in clear aligners assessment.',
      createdAt: new Date('2026-07-24T06:00:00.000Z')
    },
    {
      _id: 'apt_104',
      appointmentId: 'SDH-2026-8804',
      patientName: 'Sujatha Rao',
      patientPhone: '98480 33445',
      patientEmail: 'sujatha@gmail.com',
      serviceId: 'srv_5',
      serviceName: 'Teeth Whitening',
      doctorId: 'doc_2',
      doctorName: 'Dr. Ananya Reddy',
      date: '2026-07-24',
      timeSlot: '02:00 PM',
      status: 'Completed',
      notes: 'Wedding event prep whitening.',
      createdAt: new Date('2026-07-22T14:20:00.000Z')
    }
  ],
  testimonials: [
    {
      _id: 'tst_1',
      name: 'Venkatesh Rao',
      location: 'Sun City, Hyderabad',
      rating: 5,
      comment: 'Best dental clinic in Sun City! Dr. Srikanth did my dental implant procedure with absolute ease. I experienced zero pain during or after the procedure. Highly recommended!',
      treatment: 'Dental Implant',
      date: '2026-07-10',
      status: 'Approved',
      source: 'Google Review'
    },
    {
      _id: 'tst_2',
      name: 'Kavitha N.',
      location: 'Bandlaguda Jagir, Hyderabad',
      rating: 5,
      comment: 'Got my single-sitting root canal done by Dr. Ananya. Extremely gentle, clean facility above Bank of Baroda, and polite staff. 5-star experience!',
      treatment: 'Root Canal Treatment',
      date: '2026-07-04',
      status: 'Approved',
      source: 'Google Review'
    },
    {
      _id: 'tst_3',
      name: 'Mohammed Irfan',
      location: 'Mehdipatnam, Hyderabad',
      rating: 5,
      comment: 'Very professional doctors and state-of-the-art equipment. Got wisdom tooth surgery done effortlessly. Best prices and honest advice.',
      treatment: 'Wisdom Tooth Removal',
      date: '2026-06-28',
      status: 'Approved',
      source: 'Google Review'
    },
    {
      _id: 'tst_4',
      name: 'Sneha Chintala',
      location: 'Kismetpur, Hyderabad',
      rating: 5,
      comment: 'Brought my 7-year-old daughter for tooth cavity filling. Dr. Sneha was so patient and made my child feel completely comfortable. Great pediatric care!',
      treatment: 'Pediatric Care',
      date: '2026-06-15',
      status: 'Approved',
      source: 'Google Review'
    }
  ],
  successStories: [
    {
      _id: 'ss_1',
      title: 'Full Mouth Dental Implant Rehabilitation',
      category: 'Dental Implants',
      patientAge: 58,
      beforeImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=600&auto=format&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=600&auto=format&fit=crop',
      story: 'Patient presented with severe tooth mobility and loss of chewing function. With computer-guided 4-implant placement and fixed ceramic bridges, full function and aesthetics were restored in 3 weeks.',
      duration: '3 Weeks'
    },
    {
      _id: 'ss_2',
      title: 'Aesthetic Smile Design with Ceramic Veneers',
      category: 'Cosmetic Dentistry',
      patientAge: 26,
      beforeImage: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=600&auto=format&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?q=80&w=600&auto=format&fit=crop',
      story: 'Corrected severe tooth discoloration and mid-line gap with 6 hand-crafted porcelain veneers for a natural bright smile transformation.',
      duration: '2 Appointments'
    },
    {
      _id: 'ss_3',
      title: 'Invisible Aligners Teeth Straightening',
      category: 'Orthodontics',
      patientAge: 22,
      beforeImage: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=600&auto=format&fit=crop',
      story: 'Crowded anterior teeth aligned seamlessly using 14 sets of customized clear aligners without traditional wires or brackets.',
      duration: '7 Months'
    }
  ],
  blogs: [
    {
      _id: 'blg_1',
      title: '5 Warning Signs You Need a Root Canal Before Pain Gets Worse',
      slug: '5-signs-you-need-root-canal',
      category: 'Oral Health',
      author: 'Dr. Ananya Reddy',
      readTime: '4 min read',
      publishedAt: '2026-07-15',
      isPublished: true,
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop',
      summary: 'Learn how to identify early dental infection symptoms such as temperature sensitivity, chewing discomfort, and gum swelling.',
      content: `A toothache is often the final signal of a deep dental infection. Recognizing early warning signs can save your natural tooth from extraction.

### Key Symptoms to Watch For:
1. **Persistent Sharp Pain**: Throb or pain that intensifies when lying down.
2. **Sensitivity to Hot & Cold**: lingering sensitivity even after removing the hot beverage or cold food.
3. **Swollen Gum Tissue**: Small pimple-like bump (fistula) near the affected tooth root.
4. **Tooth Discoloration**: Darkening of tooth enamel indicating nerve necrosis.
5. **Pain When Chewing**: Discomfort when applying bite pressure.

At **Srikanth Dental Hospital**, our single-sitting rotary root canal technology eliminates infection pain within 45 minutes.`
    },
    {
      _id: 'blg_2',
      title: 'Dental Implants vs Bridges: Which Option is Right for You?',
      slug: 'dental-implants-vs-bridges',
      category: 'Implantology',
      author: 'Dr. Srikanth M.',
      readTime: '6 min read',
      publishedAt: '2026-07-02',
      isPublished: true,
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop',
      summary: 'A comprehensive comparison between titanium dental implants and traditional dental bridges for missing teeth replacement.',
      content: `Replacing a missing tooth is essential not only for appearance but also to maintain proper chewing alignment and prevent bone loss.

### Dental Implants
- **Structure**: Standalone biocompatible titanium post inserted in the jawbone.
- **Adjacent Teeth**: Preserves adjacent healthy teeth without trimming.
- **Lifespan**: 25+ years to lifetime with proper hygiene.

### Dental Bridges
- **Structure**: Uses adjacent anchor teeth to support a floating false crown.
- **Requirement**: Requires grinding down adjacent teeth enamel.
- **Lifespan**: 8 to 12 years average.

Visit **Srikanth Dental Hospital** in Sun City, Hyderabad for a free implant consultation and 3D digital assessment.`
    },
    {
      _id: 'blg_3',
      title: 'Clear Aligners vs Metal Braces: A Complete Patient Guide',
      slug: 'clear-aligners-vs-metal-braces',
      category: 'Orthodontics',
      author: 'Dr. Rajesh Varma',
      readTime: '5 min read',
      publishedAt: '2026-06-20',
      isPublished: true,
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop',
      summary: 'Discover the pros and cons of invisible clear aligners versus traditional braces for adults and teens.',
      content: `Achieving a straight, confident smile is now more comfortable than ever. Clear aligners offer a virtually invisible, removable alternative to traditional braces.`
    }
  ],
  gallery: [
    {
      _id: 'gal_1',
      title: 'Reception & Waiting Lounge',
      category: 'Facility',
      imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop',
      description: 'Clean, air-conditioned comfortable waiting lounge for patients and families.'
    },
    {
      _id: 'gal_2',
      title: 'Advanced Surgical Operatory',
      category: 'Equipment',
      imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop',
      description: 'Sterile surgical operatory with digital intraoral scanner and LED surgical lights.'
    },
    {
      _id: 'gal_3',
      title: 'Digital X-Ray & RVG Diagnostic Bay',
      category: 'Equipment',
      imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop',
      description: 'Low-radiation digital RVG x-ray imaging station for instant accurate diagnostics.'
    },
    {
      _id: 'gal_4',
      title: 'Autoclave Sterilization Suite',
      category: 'Facility',
      imageUrl: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop',
      description: 'Class-B Autoclave 6-step hospital grade sterilization system ensuring 100% hygiene.'
    }
  ],
  settings: {
    hospitalName: 'Srikanth Dental Hospital',
    tagline: 'Premier Multispeciality Dental Center in Sun City, Hyderabad',
    rating: 4.9,
    reviewsCount: 568,
    phone: '097739 03193',
    emergencyPhone: '097739 03193',
    email: 'contact@srikanthdental.com',
    address: 'Bandlaguda Jagir Road, Above Bank of Baroda, Himagiri Nagar, West End Colony, Sun City, Hyderabad, Bandlaguda Jagir, Telangana – 500091',
    googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.828782974864!2d78.375253!3d17.355152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb963836109cb1%3A0x6b63d917bbd3e69a!2sSrikanth%20Dental%20Hospital!5e0!3m2!1sen!2sin!4v1700000000000',
    workingHours: 'Monday – Saturday: 9:00 AM – 9:00 PM (Sunday Emergency Only)',
    emergencyBannerText: '🚨 Emergency Dental Support Available: Call 097739 03193 for immediate walk-in assistance.',
    emergencyBannerActive: true,
    socialLinks: {
      facebook: 'https://facebook.com/srikanthdental',
      instagram: 'https://instagram.com/srikanthdental',
      google: 'https://g.co/kgs/srikanthdental',
      whatsapp: 'https://wa.me/919773903193'
    }
  }
};

module.exports = store;
