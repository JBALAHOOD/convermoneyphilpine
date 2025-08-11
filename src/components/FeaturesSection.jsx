import React from 'react'
import { TrendingUp, Users, Shield, Globe, Zap, Heart } from 'lucide-react'

const FeaturesSection = () => {
  const features = [
    {
      icon: TrendingUp,
      title: 'Real-time na Rates',
      description: 'Laging updated na exchange rates mula sa mga international markets. Walang delay, walang luma na data.',
      color: 'blue'
    },
    {
      icon: Users,
      title: 'Para sa OFW',
      description: 'May mga preset na amounts na karaniwan sa remittances. Madaling gamitin para sa mga padala.',
      color: 'green'
    },
    {
      icon: Shield,
      title: 'Libre at Secure',
      description: 'Walang bayad, walang registration. Secure at hindi nami-mine ang inyong personal information.',
      color: 'purple'
    },
    {
      icon: Zap,
      title: 'Mabilis na Conversion',
      description: 'Instant na results sa loob ng ilang segundo. Walang antay, walang hassle.',
      color: 'yellow'
    },
    {
      icon: Globe,
      title: 'Maraming Currency',
      description: 'Suportado ang lahat ng major currencies na ginagamit ng mga Pilipino worldwide.',
      color: 'indigo'
    },
    {
      icon: Heart,
      title: 'Made for Pinoys',
      description: 'Ginawa specifically para sa pangangailangan ng mga Pilipino sa buong mundo.',
      color: 'red'
    }
  ]

  const getColorClasses = (color) => {
    const colorMap = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      yellow: 'bg-yellow-100 text-yellow-600',
      indigo: 'bg-indigo-100 text-indigo-600',
      red: 'bg-red-100 text-red-600'
    }
    return colorMap[color] || 'bg-gray-100 text-gray-600'
  }

  return (
    <section className="py-20 bg-white/60 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Bakit Pipiliin ang Aming Converter?
          </h2>
          <p className="text-xl text-gray-600">
            Ginawa para sa pangangailangan ng mga Pilipino
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div 
                key={index} 
                className="text-center p-8 glass-card rounded-3xl hover:shadow-xl transition-all duration-300 hover:scale-105 group"
              >
                <div className={`w-16 h-16 ${getColorClasses(feature.color)} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Additional Info Section */}
        <div className="mt-16 text-center">
          <div className="glass-card rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Trusted ng mga Pilipino Worldwide
            </h3>
            <p className="text-gray-600 mb-6">
              Ginagamit ng libu-libong OFWs at mga Pilipino sa iba't ibang bansa para sa kanilang daily currency conversion needs.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold gradient-text">50K+</div>
                <div className="text-sm text-gray-600">Monthly Users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold gradient-text">14+</div>
                <div className="text-sm text-gray-600">Currencies</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold gradient-text">24/7</div>
                <div className="text-sm text-gray-600">Available</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold gradient-text">100%</div>
                <div className="text-sm text-gray-600">Free</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection