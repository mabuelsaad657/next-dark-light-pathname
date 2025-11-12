export const metadata = { title: 'Dark/Light Mode by Pathname' };

import '../styles/globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}