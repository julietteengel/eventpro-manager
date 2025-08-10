interface DashboardData {
  totalRevenue: number;
  totalBookings: number;
  averagePrice: number;
  topProduct: string;
  revenueOverTime: Array<{ date: string; revenue: number; bookings: number }>;
  productComparison: Array<{ name: string; revenue: number; bookings: number; change: number }>;
  productTrends: Array<{ 
    id: string; 
    name: string; 
    currentPrice: number; 
    bookingsToday: number; 
    trend: 'up' | 'down' | 'stable';
    trendValue: number;
    sparklineData: number[];
  }>;
  recentBookings: Array<{
    id: string;
    productName: string;
    customerName: string;
    price: number;
    time: string;
    status: 'confirmed' | 'pending' | 'cancelled';
  }>;
}

export const generateMockDashboardData = (timeRange: 'day' | 'week' | 'month'): DashboardData => {
  const products = [
    { id: '1', name: 'Trampoline Session', basePrice: 25 },
    { id: '2', name: 'Beach Tennis Court', basePrice: 45 },
    { id: '3', name: 'Padel Court', basePrice: 42 },
    { id: '4', name: 'Football Field', basePrice: 88 },
    { id: '5', name: 'Rooftop Event Space', basePrice: 165 }
  ];

  const getDateRange = (range: 'day' | 'week' | 'month') => {
    const dates = [];
    const now = new Date();
    
    switch (range) {
      case 'day':
        for (let i = 23; i >= 0; i--) {
          const date = new Date(now);
          date.setHours(now.getHours() - i);
          dates.push(date.toISOString().split('T')[1].slice(0, 5));
        }
        break;
      case 'week':
        for (let i = 6; i >= 0; i--) {
          const date = new Date(now);
          date.setDate(now.getDate() - i);
          dates.push(date.toLocaleDateString('en-US', { weekday: 'short' }));
        }
        break;
      case 'month':
        for (let i = 29; i >= 0; i--) {
          const date = new Date(now);
          date.setDate(now.getDate() - i);
          dates.push(date.getDate().toString());
        }
        break;
    }
    return dates;
  };

  const dates = getDateRange(timeRange);
  
  // Generate revenue over time data
  const revenueOverTime = dates.map((date) => ({
    date,
    revenue: Math.floor(Math.random() * 2000) + 500,
    bookings: Math.floor(Math.random() * 20) + 5
  }));

  // Generate product comparison data
  const productComparison = products.map(product => ({
    name: product.name,
    revenue: Math.floor(Math.random() * 5000) + 1000,
    bookings: Math.floor(Math.random() * 50) + 10,
    change: (Math.random() - 0.5) * 40 // -20% to +20%
  }));

  // Generate product trends
  const productTrends = products.map(product => ({
    id: product.id,
    name: product.name,
    currentPrice: product.basePrice + Math.floor(Math.random() * 20) - 10,
    bookingsToday: Math.floor(Math.random() * 15) + 1,
    trend: Math.random() > 0.5 ? 'up' : Math.random() > 0.25 ? 'down' : 'stable' as 'up' | 'down' | 'stable',
    trendValue: Math.floor(Math.random() * 30) + 5,
    sparklineData: Array.from({ length: 7 }, () => Math.floor(Math.random() * 100) + 20)
  }));

  // Generate recent bookings
  const customerNames = ['Alice Johnson', 'Bob Smith', 'Carol Davis', 'David Wilson', 'Emma Brown', 'Frank Miller'];
  const recentBookings = Array.from({ length: 10 }, (_, i) => {
    const product = products[Math.floor(Math.random() * products.length)];
    const baseTime = new Date();
    baseTime.setMinutes(baseTime.getMinutes() - (i * 15));
    
    return {
      id: `booking-${i + 1}`,
      productName: product.name,
      customerName: customerNames[Math.floor(Math.random() * customerNames.length)],
      price: product.basePrice + Math.floor(Math.random() * 20) - 10,
      time: baseTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      status: Math.random() > 0.8 ? 'pending' : Math.random() > 0.95 ? 'cancelled' : 'confirmed' as 'confirmed' | 'pending' | 'cancelled'
    };
  });

  // Calculate totals
  const totalRevenue = revenueOverTime.reduce((sum, day) => sum + day.revenue, 0);
  const totalBookings = revenueOverTime.reduce((sum, day) => sum + day.bookings, 0);
  const averagePrice = totalBookings > 0 ? Math.round(totalRevenue / totalBookings) : 0;
  const topProduct = productComparison.sort((a, b) => b.revenue - a.revenue)[0]?.name || 'N/A';

  return {
    totalRevenue,
    totalBookings,
    averagePrice,
    topProduct,
    revenueOverTime,
    productComparison,
    productTrends,
    recentBookings
  };
};

export type { DashboardData };