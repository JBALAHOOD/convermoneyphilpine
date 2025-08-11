import React from 'react'

const COMMON_AMOUNTS = [100, 500, 1000, 5000, 10000, 50000]
const OFW_AMOUNTS = [1000, 2000, 5000, 10000, 20000, 50000]

const QuickConversions = ({ fromCurrency, toCurrency, exchangeRate, onAmountSelect }) => {
  if (!exchangeRate || !fromCurrency || !toCurrency) {
    return null
  }

  const formatCurrency = (value, currencyCode) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(value)
  }

  const isFromPHP = fromCurrency === 'PHP'
  const amounts = isFromPHP ? OFW_AMOUNTS : COMMON_AMOUNTS

  return (
    <div className="glass-card rounded-3xl p-6 animate-fade-in">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {isFromPHP ? 'Para sa mga OFW' : 'Madalas na Halaga'}
        </h3>
        <p className="text-sm text-gray-600">
          {isFromPHP 
            ? 'Mga karaniwang halagang ipinapadala sa Pilipinas' 
            : 'I-click para sa mabilis na conversion'
          }
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {amounts.map((amount) => (
          <button
            key={amount}
            className="h-auto p-4 border-2 border-gray-100 hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 rounded-xl group"
            onClick={() => onAmountSelect(amount)}
          >
            <div className="text-center">
              <div className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                {formatCurrency(amount, fromCurrency)}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                ≈ {formatCurrency(amount * exchangeRate, toCurrency)}
              </div>
            </div>
          </button>
        ))}
      </div>

      {isFromPHP && (
        <div className="mt-6 p-4 bg-blue-50 rounded-xl">
          <div className="text-center">
            <div className="text-sm font-medium text-blue-800 mb-1">
              💡 Tip para sa mga OFW
            </div>
            <div className="text-xs text-blue-600">
              Palaging i-check ang exchange rate bago magpadala ng pera para sa pinakamataas na value
            </div>
          </div>
        </div>
      )}

      {/* Additional Info */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="text-center text-xs text-gray-500">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Real-time rates updated every few seconds
          </span>
        </div>
      </div>
    </div>
  )
}

export default QuickConversions