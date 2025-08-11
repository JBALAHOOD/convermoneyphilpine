import React from 'react'

const PopularConversions = ({ onConversionClick }) => {
  const popularConversions = [
    { from: 'PHP', to: 'USD', desc: 'Peso to Dollar', flag1: '🇵🇭', flag2: '🇺🇸' },
    { from: 'USD', to: 'PHP', desc: 'Dollar to Peso', flag1: '🇺🇸', flag2: '🇵🇭' },
    { from: 'PHP', to: 'EUR', desc: 'Peso to Euro', flag1: '🇵🇭', flag2: '🇪🇺' },
    { from: 'PHP', to: 'CAD', desc: 'Peso to Canadian Dollar', flag1: '🇵🇭', flag2: '🇨🇦' },
    { from: 'PHP', to: 'GBP', desc: 'Peso to British Pound', flag1: '🇵🇭', flag2: '🇬🇧' },
    { from: 'PHP', to: 'AUD', desc: 'Peso to Australian Dollar', flag1: '🇵🇭', flag2: '🇦🇺' },
    { from: 'PHP', to: 'SGD', desc: 'Peso to Singapore Dollar', flag1: '🇵🇭', flag2: '🇸🇬' },
    { from: 'PHP', to: 'HKD', desc: 'Peso to Hong Kong Dollar', flag1: '🇵🇭', flag2: '🇭🇰' }
  ]

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Mga Popular na Conversion
          </h2>
          <p className="text-xl text-gray-600">
            Pinakamaraming ginagamit ng mga Pilipino
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularConversions.map((conversion, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-6 cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105 group"
              onClick={() => onConversionClick(conversion.from, conversion.to)}
            >
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <span className="text-3xl">{conversion.flag1}</span>
                  <span className="text-gray-400 group-hover:text-blue-500 transition-colors">→</span>
                  <span className="text-3xl">{conversion.flag2}</span>
                </div>
                <div className="text-xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform">
                  {conversion.from} → {conversion.to}
                </div>
                <div className="text-sm text-gray-600">{conversion.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Popular Pairs */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold text-gray-800 text-center mb-8">
            Iba pang Popular na Pairs
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { from: 'EUR', to: 'USD', flags: '🇪🇺→🇺🇸' },
              { from: 'GBP', to: 'USD', flags: '🇬🇧→🇺🇸' },
              { from: 'USD', to: 'CAD', flags: '🇺🇸→🇨🇦' },
              { from: 'USD', to: 'AUD', flags: '🇺🇸→🇦🇺' },
              { from: 'JPY', to: 'USD', flags: '🇯🇵→🇺🇸' },
              { from: 'CNY', to: 'USD', flags: '🇨🇳→🇺🇸' }
            ].map((pair, index) => (
              <button
                key={index}
                onClick={() => onConversionClick(pair.from, pair.to)}
                className="p-3 bg-white/60 hover:bg-white/80 border border-gray-200 hover:border-blue-300 rounded-xl transition-all duration-300 hover:scale-105"
              >
                <div className="text-center">
                  <div className="text-lg mb-1">{pair.flags}</div>
                  <div className="text-xs font-medium text-gray-700">
                    {pair.from}/{pair.to}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="glass-card rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Hindi nakita ang currency na hinahanap mo?
            </h3>
            <p className="text-gray-600 mb-6">
              Suportado namin ang lahat ng major currencies. Gamitin ang converter sa taas para sa iba pang currency pairs.
            </p>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="btn-primary"
            >
              Bumalik sa Converter
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PopularConversions