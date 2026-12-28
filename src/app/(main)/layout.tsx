import MainNav from "@/components/main-nav";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <>
      <MainNav />
      {children}
    </>
  );
}
