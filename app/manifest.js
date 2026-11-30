export default function manifest() {
  return {
    name: 'Amaiba Collection', short_name: 'Amaiba', start_url: '/', display: 'standalone',
    background_color: '#FBF7F2', theme_color: '#6B1A2E',
    icons: [{ src: '/icon.png', sizes: '512x512', type: 'image/png' }],
  }
}
