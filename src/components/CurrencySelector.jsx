import React from 'react'
import { ArrowUpDown } from 'lucide-react'

const CURRENCIES = [
  { code: 'PHP', name: 'Philippine Peso', flag: '🇵🇭' },
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', flag: '🇬🇧' },
  { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦' },
  { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺' },
  { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵' },
  { code: 'SGD', name: 'Singapore Dollar', flag: '🇸🇬' },
  { code: 'HKD', name: 'Hong Kong Dollar', flag: '🇭🇰' },
  { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳' },
  { code: 'MYR', name: 'Malaysian Ringgit', flag: '🇲🇾' },
  { code: 'THB', name: 'Thai Baht', flag: '🇹🇭' },
  { code: 'KRW', name: 'South Korean Won', flag: '🇰🇷' },
  { code: 'INR', name: 'Indian Rupee', flag: '🇮🇳' },
]

const CurrencySelector = ({
  amount,
  fromCurrency,
  toCurrency,
  onAmountChange,
  onFromCurrencyChange,
  onToCurrencyChange,
  onSwap
}) => {
  const getCurrencyInfo = (code) => {
    return CURRENCIES.find(c => c.code === code) || { code, name: code, flag: '💱' }
  }

  return (
    <div className="glass-card rounded-3xl p-8 space-y-6 animate-slide-up">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">I-convert ang Pera</h2>
        <p className="text-gray-600">Makakuha ng real-time na exchange rates</p>
      </div>

      <div className="space-y-6">
        {/* Amount Input */}
        <div className="space-y-2">
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
            Halaga (Amount)
          </label>
          <input
            id="amount"
            type="text"
            placeholder="0.00"
            value={amount}
            onChange={(e) => onAmountChange(e.target.value)}
            className="input-field text-2xl h-16 text-center"
          />
        </div>

        {/* From Currency */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Mula sa (From)
          </label>
          <div className="relative">
            <select
              value={fromCurrency}
              onChange={(e) => onFromCurrencyChange(e.target.value)}
              className="select-field h-14 pr-10"
            >
              {CURRENCIES.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.flag} {currency.code} - {currency.name}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
            <span className="text-2xl">{getCurrencyInfo(fromCurrency).flag}</span>
            <div>
              <div className="font-medium text-gray-800">{fromCurrency}</div>
              <div className="text-sm text-gray-600">{getCurrencyInfo(fromCurrency).name}</div>
            </div>
          </div>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <button
            onClick={onSwap}
            className="p-3 bg-white border-2 border-blue-200 hover:border-blue-400 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg"
            title="Swap currencies"
          >
            <ArrowUpDown className="w-5 h-5 text-blue-600" />
          </button>
        </div>

        {/* To Currency */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Papunta sa (To)
          </label>
          <div className="relative">
            <select
              value={toCurrency}
              onChange={(e) => onToCurrencyChange(e.target.value)}
              className="select-field h-14 pr-10"
            >
              {CURRENCIES.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.flag} {currency.code} - {currency.name}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
            <span className="text-2xl">{getCurrencyInfo(toCurrency).flag}</span>
            <div>
              <div className="font-medium text-gray-800">{toCurrency}</div>
              <div className="text-sm text-gray-600">{getCurrencyInfo(toCurrency).name}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CurrencySelector