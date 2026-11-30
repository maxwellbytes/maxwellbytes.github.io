import './globals.css';
import { DesktopProvider } from "@/context/DesktopContext";
import { ThemeProvider } from './components/hooks/themeManager';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark_blue" suppressHydrationWarning>
      <head>
        <title>Maxwell Brown - Software Engineer</title>
        <meta  name="viewport" content="width=device-width, initial-scale=1.0"></meta>
        <script dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('theme');
                if (t) document.documentElement.setAttribute('data-theme', t);
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
        <DesktopProvider>{children}</DesktopProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}