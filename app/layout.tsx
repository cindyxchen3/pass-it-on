export const metadata = { title: 'Pass It On', description: 'An opportunity exchange for Stanford students.' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
