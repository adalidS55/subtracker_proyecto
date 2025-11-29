export type Currency = 'HNL' | 'USD'
export type Frequency = 'MONTHLY' | 'ANNUAL'

export interface Subscription {
  id: string
  name: string
  price: number
  currency: Currency
  frequency: Frequency
  nextPayment?: string // Optional ISO date string
}
