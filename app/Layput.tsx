// app/layout.tsx
import './globals.css';
import 'bootstrap/dist/css/bootstrap.min.css';

export const metadata = { title: 'Leave Management' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <main style={{ padding: 20 }}>
          {children}
        </main>
      </body>
    </html>
  );
}
