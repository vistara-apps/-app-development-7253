export const mockCampaigns = [
  {
    id: 1,
    name: 'Summer Sale Campaign',
    description: 'Promoting summer products with personalized video ads',
    status: 'active',
    budget: 10000,
    start_date: '2024-06-01',
    end_date: '2024-08-31',
    user_id: 1,
    created_at: '2024-05-15T10:00:00Z'
  },
  {
    id: 2,
    name: 'Product Launch Campaign',
    description: 'Introducing our new product line',
    status: 'draft',
    budget: 25000,
    start_date: '2024-07-01',
    end_date: '2024-09-30',
    user_id: 1,
    created_at: '2024-05-20T14:30:00Z'
  },
  {
    id: 3,
    name: 'Holiday Promotions',
    description: 'Special holiday offers and discounts',
    status: 'scheduled',
    budget: 15000,
    start_date: '2024-11-01',
    end_date: '2024-12-31',
    user_id: 1,
    created_at: '2024-05-25T09:15:00Z'
  }
]

export const mockVideoAds = [
  {
    id: 1,
    name: 'Summer Sale Hero Video',
    description: 'Main promotional video for summer sale',
    video_file: '/videos/summer-sale-hero.mp4',
    thumbnail: '/images/summer-sale-thumb.jpg',
    clickthrough_rate: 3.2,
    conversion_rate: 1.8,
    views: 15420,
    clicks: 493,
    conversions: 278,
    campaign_id: 1,
    created_at: '2024-05-16T12:00:00Z'
  },
  {
    id: 2,
    name: 'Product Feature Spotlight',
    description: 'Highlighting key product features',
    video_file: '/videos/product-features.mp4',
    thumbnail: '/images/product-features-thumb.jpg',
    clickthrough_rate: 2.8,
    conversion_rate: 1.5,
    views: 8730,
    clicks: 244,
    conversions: 131,
    campaign_id: 1,
    created_at: '2024-05-17T15:30:00Z'
  },
  {
    id: 3,
    name: 'Customer Testimonial',
    description: 'Real customer success stories',
    video_file: '/videos/testimonial.mp4',
    thumbnail: '/images/testimonial-thumb.jpg',
    clickthrough_rate: 4.1,
    conversion_rate: 2.3,
    views: 12100,
    clicks: 496,
    conversions: 278,
    campaign_id: 2,
    created_at: '2024-05-18T11:15:00Z'
  }
]

export const mockAssets = [
  {
    id: 1,
    name: 'Summer Background',
    type: 'video',
    file: '/assets/summer-bg.mp4',
    preview: '/images/summer-bg-preview.jpg',
    category: 'backgrounds',
    duration: 15,
    created_at: '2024-05-10T09:00:00Z'
  },
  {
    id: 2,
    name: 'Product Logo',
    type: 'image',
    file: '/assets/logo.png',
    preview: '/assets/logo.png',
    category: 'logos',
    created_at: '2024-05-10T09:15:00Z'
  },
  {
    id: 3,
    name: 'Call to Action',
    type: 'text',
    file: null,
    preview: '/images/cta-preview.jpg',
    category: 'text',
    content: 'Shop Now - Limited Time Offer!',
    created_at: '2024-05-10T09:30:00Z'
  },
  {
    id: 4,
    name: 'Upbeat Music',
    type: 'audio',
    file: '/assets/upbeat-music.mp3',
    preview: '/images/audio-preview.jpg',
    category: 'music',
    duration: 30,
    created_at: '2024-05-10T10:00:00Z'
  },
  {
    id: 5,
    name: 'Product Showcase',
    type: 'video',
    file: '/assets/product-showcase.mp4',
    preview: '/images/product-showcase-preview.jpg',
    category: 'product',
    duration: 10,
    created_at: '2024-05-10T10:30:00Z'
  }
]

export const mockTemplates = [
  {
    id: 1,
    name: 'Product Launch',
    description: 'Perfect for introducing new products',
    thumbnail: '/images/template-product-launch.jpg',
    category: 'product',
    assets: [1, 2, 3],
    duration: 30
  },
  {
    id: 2,
    name: 'Sale Promotion',
    description: 'Great for promotional campaigns',
    thumbnail: '/images/template-sale.jpg',
    category: 'promotional', 
    assets: [1, 2, 4],
    duration: 15
  },
  {
    id: 3,
    name: 'Brand Story',
    description: 'Tell your brand story effectively',
    thumbnail: '/images/template-brand.jpg',
    category: 'branding',
    assets: [2, 3, 5],
    duration: 45
  },
  {
    id: 4,
    name: 'Testimonial',
    description: 'Showcase customer reviews',
    thumbnail: '/images/template-testimonial.jpg',
    category: 'social-proof',
    assets: [2, 3],
    duration: 20
  }
]