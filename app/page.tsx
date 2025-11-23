import Link from 'next/link';
import { Heart, MapPin, Building2, ArrowRight, Sparkles } from 'lucide-react';

export default function LandingPage() {
  const pathways = [
    {
      href: '/in-need',
      icon: MapPin,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      hoverBorder: 'hover:border-blue-400',
      hoverIconBg: 'group-hover:bg-blue-600',
      hoverArrow: 'group-hover:text-blue-600',
      title: 'I need resources',
      description: 'Find food, shelter, and aid nearby',
      gradient: 'from-blue-50 to-white',
    },
    {
      href: '/donate',
      icon: Heart,
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
      hoverBorder: 'hover:border-orange-400',
      hoverIconBg: 'group-hover:bg-orange-600',
      hoverArrow: 'group-hover:text-orange-600',
      title: 'I want to donate',
      description: 'Give items local organizations need',
      gradient: 'from-orange-50 to-white',
    },
    {
      href: '/org/dashboard',
      icon: Building2,
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
      hoverBorder: 'hover:border-purple-400',
      hoverIconBg: 'group-hover:bg-purple-600',
      hoverArrow: 'group-hover:text-purple-600',
      title: "I'm an Organization",
      description: 'Manage services and requests',
      gradient: 'from-purple-50 to-white',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sand-50 via-white to-primary-50/30 relative overflow-hidden pt-16">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAwMDAiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDM0djItMnpNMjggMzR2Mi0yelI20IDM2aDItMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />

      {/* Main content */}
      <main className="relative flex flex-col items-center justify-center min-h-screen p-6 sm:p-8">
        <div className="w-full max-w-2xl mx-auto space-y-12 animate-fade-in">
          {/* Hero Section */}
          <header className="text-center space-y-6">
            {/* Logo */}
            <div className="flex justify-center mb-8 animate-scale-in">
              <div className="relative">
                <div className="absolute inset-0 bg-primary-400 blur-2xl opacity-20 rounded-full" />
                <div className="relative bg-white p-5 rounded-3xl shadow-lg border border-sand-200">
                  <Heart className="w-12 h-12 text-primary-600" fill="currentColor" strokeWidth={1.5} />
                </div>
              </div>
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-sand-900">
                Neighbor<span className="text-primary-600">Net</span>
              </h1>
              <div className="flex items-center justify-center gap-2 text-primary-700">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium tracking-wide uppercase">AI-Powered Community Support</span>
              </div>
              <p className="text-xl sm:text-2xl text-sand-600 font-light max-w-lg mx-auto leading-relaxed">
                Connecting communities.<br className="hidden sm:block" />
                Supporting each other.
              </p>
            </div>
          </header>

          {/* Pathway Selection */}
          <section className="space-y-6 animate-slide-up">
            <div className="text-center">
              <p className="text-sm font-semibold text-sand-500 uppercase tracking-wider">
                Who are you today?
              </p>
            </div>

            <div className="space-y-4">
              {pathways.map((pathway, index) => {
                const Icon = pathway.icon;
                return (
                  <Link
                    key={pathway.href}
                    href={pathway.href}
                    className="group block"
                    style={{
                      animation: `slide-up 0.5s ease-out ${index * 0.1}s both`,
                    }}
                  >
                    <div
                      className={`
                        relative bg-white border-2 border-sand-200 rounded-3xl p-6 sm:p-7
                        shadow-soft hover:shadow-xl
                        transition-all duration-300 ease-out
                        ${pathway.hoverBorder}
                        hover:-translate-y-1.5
                        active:translate-y-0 active:shadow-lg
                      `}
                    >
                      {/* Subtle gradient background */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${pathway.gradient} opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300`} />

                      <div className="relative flex items-center gap-5">
                        {/* Icon */}
                        <div
                          className={`
                            ${pathway.iconBg} ${pathway.hoverIconBg}
                            p-4 rounded-2xl
                            transition-all duration-300 ease-out
                            group-hover:scale-110 group-hover:shadow-lg
                          `}
                        >
                          <Icon
                            className={`
                              w-7 h-7 ${pathway.iconColor}
                              group-hover:text-white
                              transition-colors duration-300
                            `}
                            strokeWidth={2}
                          />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-sand-900 text-lg sm:text-xl mb-1 group-hover:text-sand-900 transition-colors">
                            {pathway.title}
                          </h3>
                          <p className="text-sand-600 text-sm sm:text-base">
                            {pathway.description}
                          </p>
                        </div>

                        {/* Arrow */}
                        <ArrowRight
                          className={`
                            w-6 h-6 text-sand-300 ${pathway.hoverArrow}
                            transition-all duration-300 ease-out
                            group-hover:translate-x-1
                          `}
                          strokeWidth={2}
                        />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Footer */}
          <footer className="text-center pt-8 animate-fade-in">
            <button className="text-sand-500 text-sm hover:text-sand-700 transition-colors duration-200 underline decoration-dotted underline-offset-4">
              Learn how NeighborNet works
            </button>
          </footer>
        </div>
      </main>
    </div>
  );
}
