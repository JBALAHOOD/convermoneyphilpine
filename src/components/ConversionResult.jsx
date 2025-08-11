import React from 'react'
import { RefreshCw, Clock, TrendingUp } from 'lucide-react'

const ConversionResult = ({
  amount,
  fromCurrency,
  toCurrency,
  convertedAmount,
  exchangeRate,
  isLoading,
  lastUpdated
}) => {
  const formatCurrency = (value, currencyCode) => {
    if (!value || isNaN(value)) return '0.00'
    
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: 6
    }).format(value)
  }

  const formatDate = (dateString) => {
    if (!dateString) return ''
    
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  if (!amount || !fromCurrency || !toCurrency) {
    return (
      <div className="glass-card rounded-3xl p-8 text-center animate-slide-up">
        <div className="text-gray-400">
          <RefreshCw className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Pumili ng currency at maglagay ng halaga para makita ang result</p>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="glass-card rounded-3xl p-8 text-center animate-slide-up">
        <div className="space-y-4">
          <RefreshCw className="w-8 h-8 mx-auto animate-spin text-blue-500" />
          <p className="text-gray-600">Kinukuha ang latest exchange rate...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="glass-card rounded-3xl p-8 space-y-6 animate-slide-up">
      <div className="text-center">
        <div className="text-sm text-gray-500 mb-2">Converted Amount</div>
        <div className="text-4xl font-bold gradient-text mb-2">
          {formatCurrency(convertedAmount, toCurrency)}
        </div>
        <div className="text-lg text-gray-600">
          {formatCurrency(amount, fromCurrency)}
        </div>
      </div>

      <div className="border-t border-gray-100 pt-6 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Exchange Rate</span>
          <div className="text-right">
            <div className="font-semibold">
              1 {fromCurrency} = {exchangeRate?.toFixed(6)} {toCurrency}
            </div>
            <div className="text-sm text-gray-500">
              1 {toCurrency} = {(1/exchangeRate)?.toFixed(6)} {fromCurrency}
            </div>
          </div>
        </div>

        {lastUpdated && (
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <Clock className="w-4 h-4" />
            <span>
              Huling update: {formatDate(lastUpdated)}
            </span>
          </div>
        )}

        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full text-sm text-green-700">
            <TrendingUp className="w-4 h-4" />
            Live na rates mula sa international markets
          </div>
        </div>
      </div>

      {/* Rate Change Indicator */}
      <div className="bg-blue-50 rounded-xl p-4">
        <div className="text-center">
          <div className="text-sm font-medium text-blue-800 mb-1">
            💡 Tip
          </div>
          <div className="text-xs text-blue-600">
            Ang exchange rates ay nag-babago araw-araw. I-bookmark ang page na ito para sa latest rates!
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConversionResult