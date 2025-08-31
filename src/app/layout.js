import './globals.css';

export const metadata = {
  title: 'Code Bash Juniors',
  description: 'Multi-language + File Upload Demo'
};

export default function RootLayout({ children })
{
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
