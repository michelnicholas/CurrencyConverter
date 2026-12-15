import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

export default function Page() {
  const [amount, setAmount] = useState('1');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [exchangeRate, setExchangeRate] = useState(null);
  const [lastUpdated, setLastUpdated] = useState('');

  const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'CNY', 'INR', 'MXN', 'BRL', 'ZAR'];

  const convertCurrency = async () => {
    if (!amount || isNaN(amount)) {
      alert('Please enter a valid amount');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`
      );
      const data = await response.json();

      const rate = data.rates[toCurrency];
      const convertedAmount = (parseFloat(amount) * rate).toFixed(2);

      setResult(convertedAmount);
      setExchangeRate(rate);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (error) {
      console.error('Error fetching exchange rate:', error);
      alert('Failed to fetch exchange rate. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>💱 Currency Converter</Text>
          <Text style={styles.subtitle}>Real-time exchange rates</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.section}>
            <Text style={styles.label}>From</Text>
            <View style={styles.inputGroup}>
              <TextInput
                style={styles.amountInput}
                placeholder="Enter amount"
                value={amount}
                onChangeText={setAmount}
                keyboardType="decimal-pad"
                placeholderTextColor="#999"
              />
              <View style={styles.currencyDropdown}>
                <Text style={styles.currencyText}>{fromCurrency}</Text>
              </View>
            </View>

            <View style={styles.currencyGrid}>
              {currencies.slice(0, 6).map((currency) => (
                <TouchableOpacity
                  key={currency}
                  style={[
                    styles.currencyButton,
                    fromCurrency === currency && styles.currencyButtonActive,
                  ]}
                  onPress={() => setFromCurrency(currency)}
                >
                  <Text
                    style={[
                      styles.currencyButtonText,
                      fromCurrency === currency && styles.currencyButtonTextActive,
                    ]}
                  >
                    {currency}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity style={styles.swapButton} onPress={swapCurrencies}>
            <Text style={styles.swapButtonText}>⇅</Text>
          </TouchableOpacity>

          <View style={styles.section}>
            <Text style={styles.label}>To</Text>
            <View style={styles.inputGroup}>
              <TextInput
                style={[styles.amountInput, styles.resultInput]}
                placeholder="Result"
                value={result}
                editable={false}
              />
              <View style={styles.currencyDropdown}>
                <Text style={styles.currencyText}>{toCurrency}</Text>
              </View>
            </View>

            <View style={styles.currencyGrid}>
              {currencies.slice(0, 6).map((currency) => (
                <TouchableOpacity
                  key={currency}
                  style={[
                    styles.currencyButton,
                    toCurrency === currency && styles.currencyButtonActive,
                  ]}
                  onPress={() => setToCurrency(currency)}
                >
                  <Text
                    style={[
                      styles.currencyButtonText,
                      toCurrency === currency && styles.currencyButtonTextActive,
                    ]}
                  >
                    {currency}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.moreCurrencies}>
            <Text style={styles.moreLabel}>More currencies:</Text>
            <View style={styles.currencyGridSmall}>
              {currencies.slice(6).map((currency) => (
                <TouchableOpacity
                  key={currency}
                  style={[
                    styles.currencyButtonSmall,
                    (fromCurrency === currency || toCurrency === currency) && styles.currencyButtonActive,
                  ]}
                  onPress={() => {
                    if (fromCurrency !== currency) setFromCurrency(currency);
                    else setToCurrency(currency);
                  }}
                >
                  <Text
                    style={[
                      styles.currencyButtonTextSmall,
                      (fromCurrency === currency || toCurrency === currency) && styles.currencyButtonTextActive,
                    ]}
                  >
                    {currency}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={[styles.convertButton, loading && styles.convertButtonDisabled]}
            onPress={convertCurrency}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="large" color="#fff" />
            ) : (
              <Text style={styles.convertButtonText}>Convert</Text>
            )}
          </TouchableOpacity>

          {exchangeRate && (
            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                1 {fromCurrency} = {exchangeRate.toFixed(4)} {toCurrency}
              </Text>
              <Text style={styles.timestamp}>Updated: {lastUpdated}</Text>
            </View>
          )}

          <View style={styles.adBanner}>
            <Text style={styles.adText}>📢 Ad Space (Google AdMob)</Text>
            <Text style={styles.adSubtext}>Add your AdMob IDs to monetize</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1e88e5',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  amountInput: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
    marginRight: 10,
  },
  resultInput: {
    backgroundColor: '#f9f9f9',
    color: '#1e88e5',
    fontWeight: '600',
  },
  currencyDropdown: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 70,
    alignItems: 'center',
  },
  currencyText: {
    fontWeight: '700',
    color: '#333',
    fontSize: 14,
  },
  currencyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  currencyButton: {
    flex: 0.48,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    alignItems: 'center',
    backgroundColor: '#fafafa',
  },
  currencyButtonSmall: {
    flex: 0.3,
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    alignItems: 'center',
    backgroundColor: '#fafafa',
  },
  currencyButtonActive: {
    borderColor: '#1e88e5',
    backgroundColor: '#e3f2fd',
  },
  currencyButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  currencyButtonTextSmall: {
    fontSize: 11,
    fontWeight: '600',
    color: '#666',
  },
  currencyButtonTextActive: {
    color: '#1e88e5',
  },
  swapButton: {
    alignSelf: 'center',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1e88e5',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
  },
  swapButtonText: {
    fontSize: 24,
    color: '#fff',
  },
  moreCurrencies: {
    marginVertical: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  moreLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  currencyGridSmall: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  convertButton: {
    backgroundColor: '#1e88e5',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  convertButtonDisabled: {
    backgroundColor: '#90caf9',
  },
  convertButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  infoBox: {
    backgroundColor: '#e3f2fd',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginTop: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#1e88e5',
  },
  infoText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e88e5',
  },
  timestamp: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  adBanner: {
    backgroundColor: '#fce4ec',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#f06292',
    borderStyle: 'dashed',
  },
  adText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#c2185b',
  },
  adSubtext: {
    fontSize: 12,
    color: '#d81b60',
    marginTop: 4,
  },
});
