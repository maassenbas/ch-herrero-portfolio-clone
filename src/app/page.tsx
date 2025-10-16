'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, Grid3x3, List } from 'lucide-react';

type Project = {
  id: number;
  title: string;
  image: string;
  year: string;
  location: string;
  type: string[];
  scope: string;
  link: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: "Western Melrose Theater",
    image: "https://ext.same-assets.com/2167175055/581182779.jpeg",
    year: "2024",
    location: "Los Angeles, CA",
    type: ["buildings", "commercial"],
    scope: "New Construction",
    link: "/projects/western-melrose-theater"
  },
  {
    id: 2,
    title: "Mi'raj House",
    image: "https://ext.same-assets.com/2167175055/4240508819.jpeg",
    year: "2023",
    location: "Joshua Tree, CA",
    type: ["buildings", "residential"],
    scope: "New Construction",
    link: "/projects/miraj-house"
  },
  {
    id: 3,
    title: "Glass House",
    image: "https://ext.same-assets.com/2167175055/2721286091.png",
    year: "2024",
    location: "Beverly Hills, CA",
    type: ["buildings", "residential"],
    scope: "New Construction",
    link: "/projects/glass-house"
  },
  {
    id: 4,
    title: "Missoula Innovation District",
    image: "https://ext.same-assets.com/2167175055/3935329363.jpeg",
    year: "2023",
    location: "Missoula, MT",
    type: ["buildings", "commercial"],
    scope: "New Construction",
    link: "/projects/missoula-innovation-district"
  },
  {
    id: 5,
    title: "Garden House",
    image: "https://ext.same-assets.com/2167175055/430764492.jpeg",
    year: "2024",
    location: "Los Angeles, CA",
    type: ["buildings", "residential"],
    scope: "New Construction",
    link: "/projects/garden-house"
  },
  {
    id: 6,
    title: "Brooklyn Biohacking Retreat",
    image: "https://ext.same-assets.com/2167175055/1196955282.jpeg",
    year: "2024",
    location: "Brooklyn, NY",
    type: ["buildings", "commercial"],
    scope: "New Construction",
    link: "/projects/brooklyn-biohacking-retreat"
  },
  {
    id: 7,
    title: "Lake Austin Residence",
    image: "https://ext.same-assets.com/2167175055/614555895.jpeg",
    year: "2022",
    location: "Austin, TX",
    type: ["buildings", "residential"],
    scope: "Renovation",
    link: "/projects/lake-austin-residence"
  },
  {
    id: 8,
    title: "Rammed Earth Villa",
    image: "https://ext.same-assets.com/2167175055/2776224478.jpeg",
    year: "2022",
    location: "Tucson, AZ",
    type: ["buildings", "residential"],
    scope: "New Construction",
    link: "/projects/rammed-earth-villa"
  },
  {
    id: 9,
    title: "Virtual Gallery for In Ruins",
    image: "https://ext.same-assets.com/2167175055/3639355216.png",
    year: "2024",
    location: "Metaverse",
    type: ["buildings", "cultural"],
    scope: "Curatorial",
    link: "/projects/virtual-gallery-for-in-ruins"
  },
  {
    id: 10,
    title: "Saguaro Guest House",
    image: "https://ext.same-assets.com/2167175055/594214246.jpeg",
    year: "2022",
    location: "Tuscon, AZ",
    type: ["buildings", "residential"],
    scope: "New Construction",
    link: "/projects/saguaro-guest-house"
  },
  {
    id: 11,
    title: "Tucson House II",
    image: "https://ext.same-assets.com/2167175055/4178073423.jpeg",
    year: "2023",
    location: "Tuscon, AZ",
    type: ["buildings", "residential"],
    scope: "New Construction",
    link: "/projects/tucson-house-ii"
  },
  {
    id: 12,
    title: "Beachwood Studio",
    image: "https://ext.same-assets.com/2167175055/1269491409.jpeg",
    year: "2021",
    location: "Los Angeles, CA",
    type: ["buildings", "residential"],
    scope: "New Construction",
    link: "/projects/beachwood-studio"
  },
  {
    id: 13,
    title: "Joshua Tree House II",
    image: "https://ext.same-assets.com/2167175055/2696801880.png",
    year: "2022",
    location: "Joshua Tree, CA",
    type: ["buildings", "residential"],
    scope: "New Construction",
    link: "/projects/joshua-tree-house-ii"
  },
  {
    id: 14,
    title: "Joshua Tree House",
    image: "https://ext.same-assets.com/2167175055/3484943335.png",
    year: "2022",
    location: "Joshua Tree, CA",
    type: ["buildings", "residential"],
    scope: "New Construction",
    link: "/projects/joshua-tree-house"
  },
  {
    id: 15,
    title: "Tucson House",
    image: "https://ext.same-assets.com/2167175055/2973405836.jpeg",
    year: "2021",
    location: "Tuscon, AZ",
    type: ["buildings", "residential"],
    scope: "New Construction",
    link: "/projects/tuscon-house"
  },
  {
    id: 16,
    title: "Moravia House",
    image: "https://ext.same-assets.com/2167175055/4239362639.jpeg",
    year: "2020",
    location: "Los Angeles, CA",
    type: ["buildings", "residential"],
    scope: "New Construction",
    link: "/projects/moravia-house"
  },
  {
    id: 17,
    title: "Sunday Goods",
    image: "https://ext.same-assets.com/2167175055/1435812356.jpeg",
    year: "2018",
    location: "Los Angeles, CA",
    type: ["buildings", "commercial"],
    scope: "Renovation",
    link: "/projects/sunday-goods"
  },
  {
    id: 18,
    title: "Eclisse House",
    image: "https://ext.same-assets.com/2167175055/19450288.jpeg",
    year: "2018",
    location: "Los Angeles, CA",
    type: ["buildings", "residential"],
    scope: "New Construction",
    link: "/projects/eclisse-house"
  },
  {
    id: 19,
    title: "Gallery",
    image: "https://ext.same-assets.com/2167175055/3634335232.jpeg",
    year: "2017",
    location: "Los Angeles, CA",
    type: ["buildings", "commercial"],
    scope: "New Construction",
    link: "/projects/gallery"
  },
  {
    id: 20,
    title: "Mixed Use Arts Building",
    image: "https://ext.same-assets.com/2167175055/1222970429.jpeg",
    year: "2017",
    location: "Los Angeles, CA",
    type: ["buildings", "commercial"],
    scope: "New Construction",
    link: "/projects/mixed-use-arts-building"
  },
  {
    id: 21,
    title: "Marfa House",
    image: "https://ext.same-assets.com/2167175055/3108509205.jpeg",
    year: "2017",
    location: "Marfa, TX",
    type: ["buildings", "residential"],
    scope: "New Construction",
    link: "/projects/marfa-house"
  },
];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<string>('buildings');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.type.includes(activeFilter));

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto px-6 py-6 flex items-center justify-between">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 text-sm uppercase tracking-wide text-[#494338] hover:opacity-60 transition-opacity"
          >
            <Menu size={18} />
            <span>Menu</span>
          </button>

          <h1 className="text-2xl font-serif text-[#494338]">
            Charlap Hyman & Herrero
          </h1>

          <button className="text-sm uppercase tracking-wide text-[#494338] hover:opacity-60 transition-opacity">
            Contact
          </button>
        </div>
      </header>

      {/* Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-6 text-4xl text-[#494338] hover:opacity-60"
          >
            ×
          </button>
          <nav className="flex flex-col gap-6 text-center">
            <Link href="/projects" className="text-3xl font-serif text-[#494338] hover:opacity-60">Projects</Link>
            <Link href="/products" className="text-3xl font-serif text-[#494338] hover:opacity-60">Products</Link>
            <Link href="/announcements" className="text-3xl font-serif text-[#494338] hover:opacity-60">Announcements</Link>
            <Link href="/press" className="text-3xl font-serif text-[#494338] hover:opacity-60">Press</Link>
            <Link href="/practice" className="text-3xl font-serif text-[#494338] hover:opacity-60">Practice</Link>
            <Link href="/offices" className="text-3xl font-serif text-[#494338] hover:opacity-60">Offices</Link>
          </nav>
        </div>
      )}

      {/* Filters */}
      <div className="max-w-[1400px] mx-auto px-6 pt-12 pb-8">
        <nav className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-sm uppercase tracking-wide">
          <button
            onClick={() => setActiveFilter('all')}
            className={`transition-opacity ${
              activeFilter === 'all' ? 'text-[#494338]' : 'text-gray-400 hover:text-[#494338]'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setActiveFilter('buildings')}
            className={`transition-opacity ${
              activeFilter === 'buildings' ? 'text-[#494338]' : 'text-gray-400 hover:text-[#494338]'
            }`}
          >
            Buildings
          </button>
          <button
            onClick={() => setActiveFilter('cultural')}
            className={`transition-opacity ${
              activeFilter === 'cultural' ? 'text-[#494338]' : 'text-gray-400 hover:text-[#494338]'
            }`}
          >
            Cultural
          </button>
          <button
            onClick={() => setActiveFilter('residential')}
            className={`transition-opacity ${
              activeFilter === 'residential' ? 'text-[#494338]' : 'text-gray-400 hover:text-[#494338]'
            }`}
          >
            Residential
          </button>
          <button
            onClick={() => setActiveFilter('commercial')}
            className={`transition-opacity ${
              activeFilter === 'commercial' ? 'text-[#494338]' : 'text-gray-400 hover:text-[#494338]'
            }`}
          >
            Commercial
          </button>
        </nav>
      </div>

      {/* View Toggle */}
      <div className="max-w-[1400px] mx-auto px-6 pb-8 flex justify-center gap-4">
        <button
          onClick={() => setViewMode('grid')}
          className={`p-2 transition-opacity ${
            viewMode === 'grid' ? 'text-[#494338]' : 'text-gray-400 hover:text-[#494338]'
          }`}
        >
          <Grid3x3 size={20} />
        </button>
        <button
          onClick={() => setViewMode('list')}
          className={`p-2 transition-opacity ${
            viewMode === 'list' ? 'text-[#494338]' : 'text-gray-400 hover:text-[#494338]'
          }`}
        >
          <List size={20} />
        </button>
      </div>

      {/* Projects Grid/List */}
      <div className="max-w-[1400px] mx-auto px-6 pb-20">
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                href={project.link}
                className="group cursor-pointer block"
              >
                <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end p-4 opacity-0 group-hover:opacity-100">
                    <div className="text-white">
                      <h3 className="font-medium text-sm mb-1">{project.title}</h3>
                      <p className="text-xs opacity-90">{project.location}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-gray-200 text-xs uppercase tracking-wide text-gray-500">
              <div className="col-span-1">Year</div>
              <div className="col-span-4">Project</div>
              <div className="col-span-3">Location</div>
              <div className="col-span-2">Type</div>
              <div className="col-span-2">Scope</div>
            </div>
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                href={project.link}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 py-4 md:py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors text-sm"
              >
                <div className="md:col-span-1 text-[#494338] text-xs md:text-sm">
                  <span className="md:hidden text-gray-500">Year: </span>{project.year}
                </div>
                <div className="md:col-span-4 text-[#494338] font-medium">{project.title}</div>
                <div className="md:col-span-3 text-gray-600">
                  <span className="md:hidden text-xs text-gray-500">Location: </span>{project.location}
                </div>
                <div className="md:col-span-2 text-gray-600 capitalize">
                  <span className="md:hidden text-xs text-gray-500">Type: </span>{project.type.join(', ')}
                </div>
                <div className="md:col-span-2 text-gray-600">
                  <span className="md:hidden text-xs text-gray-500">Scope: </span>{project.scope}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200">
        <div className="max-w-[1400px] mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs uppercase tracking-wide text-[#494338]">
            <div>
              New York • Los Angeles
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 text-center">
              <Link href="/" className="hover:opacity-60 transition-opacity">
                © 2025 Charlap Hyman & Herrero
              </Link>
              <Link href="/privacy-policy" className="hover:opacity-60 transition-opacity">
                Legal Notice
              </Link>
              <a href="mailto:office@ch-herrero.com" className="hover:opacity-60 transition-opacity">
                office@ch-herrero.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
