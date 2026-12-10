import './globals.css';

export const metadata = {
  title: 'Jagadeesh Barbari | Lead Full-Stack Engineer & Full IRONMAN 140.6 Finisher',
  description:
    'Portfolio of Jagadeesh Barbari — 14+ years in Full-Stack & AWS Cloud Architecture, Ruby on Rails, Node.js, NestJS, TypeScript, Go, and IRONMAN 140.6 Endurance Athlete & Coach.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
