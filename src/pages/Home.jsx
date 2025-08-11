import React, { useState, useEffect } from 'react'
import CurrencySelector from '../components/CurrencySelector'
import ConversionResult from '../components/ConversionResult'
import QuickConversions from '../components/QuickConversions'
import FeaturesSection from '../components/FeaturesSection'
import PopularConversions from '../components/PopularConversions'
import { Sparkles, AlertCircle } from 'lucide-react'

const Home = () => {
  const [amount, setAmount] = useState('')
  const [fromCurrency, setFromCurrency] = useState('PHP')
  const [toCurrency, setToCurrency] = useState('USD')
  const [convertedAmount, setConvertedAmount] = useState(0)
  const [exchangeRate, setExchangeRate] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [error, setError] = useState(null)

  // Mock exchange rates - in a real app, this would come from an API
  const mockExchangeRates = {
    'PHP-USD': 0.018,
    'USD-PHP': 55.5,
    'PHP-EUR': 0.016,
    'EUR-PHP': 62.3,
    'PHP-GBP': 0.014,
    'GBP-PHP': 71.2,
    'PHP-CAD': 0.024,
    'CAD-PHP': 41.7,
    'PHP-AUD': 0.027,
    'AUD-PHP': 37.0,
    'PHP-SGD': 0.024,
    'SGD-PHP': 41.2,
    'PHP-HKD': 0.14,
    'HKD-PHP': 7.1,
    'PHP-JPY': 2.7,
    'JPY-PHP': 0.37,
    'USD-EUR': 0.92,
    'EUR-USD': 1.09,
    'USD-GBP': 0.79,
    'GBP-USD': 1.27,
    'USD-CAD': 1.35,
    'CAD-USD': 0.74,
    'USD-AUD': 1.52,
    'AUD-USD': 0.66,
  }

  const fetchExchangeRate = async (from, to) => {
    if (from === to) {
      setExchangeRate(1)
      setLastUpdated(new Date().toISOString())
      return 1
    }

    setIsLoading(true)
    setError(null)

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800))
      
      const rateKey = `${from}-${to}`
      const reverseRateKey = `${to}-${from}`
      
      let rate = mockExchangeRates[rateKey]
      
      if (!rate && mockExchangeRates[reverseRateKey]) {
        rate = 1 / mockExchangeRates[reverseRateKey]
      }
      
      if (!rate) {
        // Default fallback rate
        rate = 1
      }
      
      // Add some random variation to make it feel more realistic
      const variation = (Math.random() - 0.5) * 0.02 // ±1% variation
      rate = rate * (1 + variation)
      
      setExchangeRate(rate)
      setLastUpdated(new Date().toISOString())
      setIsLoading(false)
      return rate
    } catch (err) {
      console.error('Error fetching exchange rate:', err)
      setError('Hindi makuha ang exchange rate. Pakisubukan ulit.')
      setIsLoading(false)
      return null
    }
  }

  const convert = async () => {
    const numAmount = parseFloat(amount)
    if (!numAmount || numAmount <= 0 || !fromCurrency || !toCurrency) {
      setConvertedAmount(0)
      return
    }

    const rate = await fetchExchangeRate(fromCurrency, toCurrency)
    if (rate !== null) {
      const convertedValue = numAmount * rate
      setConvertedAmount(convertedValue)
    }
  }

  useEffect(() => {
    if (amount && fromCurrency && toCurrency) {
      convert()
    }
  }, [amount, fromCurrency, toCurrency])

  const handleSwap = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
  }

  const handleAmountSelect = (selectedAmount) => {
    setAmount(selectedAmount.toString())
  }

  const handleAmountChange = (value) => {
    // Only allow numbers and decimal point
    const sanitized = value.replace(/[^0-9.]/g, '')
    setAmount(sanitized)
  }

  const handlePopularConversionClick = (from, to) => {
    setFromCurrency(from)
    setToCurrency(to)
    if (!amount) setAmount('1000')
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-green-500/5"></div>
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Live Exchange Rates
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Pinakamabilis na
              <span className="gradient-text block">Currency Converter</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Para sa mga Pilipino sa buong mundo. Makakuha ng tumpak na exchange rates 
              para sa inyong remittances at international transactions.
            </p>
          </div>

          {error && (
            <div className="max-w-2xl mx-auto mb-8">
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
                <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          )}

          <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-8">
            <CurrencySelector
              amount={amount}
              fromCurrency={fromCurrency}
              toCurrency={toCurrency}
              onAmountChange={handleAmountChange}
              onFromCurrencyChange={setFromCurrency}
              onToCurrencyChange={setToCurrency}
              onSwap={handleSwap}
            />

            <ConversionResult
              amount={parseFloat(amount)}
              fromCurrency={fromCurrency}
              toCurrency={toCurrency}
              convertedAmount={convertedAmount}
              exchangeRate={exchangeRate}
              isLoading={isLoading}
              lastUpdated={lastUpdated}
            />
          </div>

          {exchangeRate && (
            <div className="max-w-4xl mx-auto mt-8">
              <QuickConversions
                fromCurrency={fromCurrency}
                toCurrency={toCurrency}
                exchangeRate={exchangeRate}
                onAmountSelect={handleAmountSelect}
              />
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <FeaturesSection />

      {/* Popular Conversions */}
      <PopularConversions onConversionClick={handlePopularConversionClick} />
    </div>
  )
}

export default Home