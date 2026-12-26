import Footer from "./Footer";
import Header from "./Header";
import Newsletter from "./Newsletter";

export default function PageShell({
  current,
  children,
  newsletter = false,
}: {
  current?: string;
  children: React.ReactNode;
  newsletter?: boolean;
}) {
  return (
    <>
      <Header current={current} />
      <main>{children}</main>
      {newsletter ? <Newsletter /> : null}
      <Footer />
    </>
  );
}
