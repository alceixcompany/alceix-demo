import type { Metadata } from 'next';
import '@fontsource/inter/latin-ext-400.css'; import '@fontsource/inter/latin-ext-500.css'; import '@fontsource/inter/latin-ext-600.css';
import '@fontsource/inter/latin-400.css'; import '@fontsource/inter/latin-500.css'; import '@fontsource/inter/latin-600.css';
import '@fontsource/space-grotesk/latin-ext-700.css'; import '@fontsource/space-grotesk/latin-700.css';
import '@fontsource/cormorant-garamond/latin-ext-700.css'; import '@fontsource/cormorant-garamond/latin-700.css'; import '@fontsource/cormorant-garamond/latin-ext-700-italic.css'; import '@fontsource/cormorant-garamond/latin-700-italic.css';
import '@fontsource/playfair-display/latin-ext-700.css'; import '@fontsource/playfair-display/latin-700.css'; import '@fontsource/playfair-display/latin-ext-700-italic.css'; import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/oswald/latin-ext-600.css'; import '@fontsource/oswald/latin-600.css';
import '@fontsource/fraunces/latin-ext-700.css'; import '@fontsource/fraunces/latin-700.css'; import '@fontsource/fraunces/latin-ext-700-italic.css'; import '@fontsource/fraunces/latin-700-italic.css';
import '@fontsource/dm-serif-display/latin-ext-400.css'; import '@fontsource/dm-serif-display/latin-400.css'; import '@fontsource/dm-serif-display/latin-ext-400-italic.css'; import '@fontsource/dm-serif-display/latin-400-italic.css';
import './demo.css';
import './temalar.css';

export const metadata: Metadata = {
  title: 'ALCEIX Demo',
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="tr"><body>{children}</body></html>;
}
