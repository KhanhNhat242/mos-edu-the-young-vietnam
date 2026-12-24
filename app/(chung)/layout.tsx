import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header variant="main" />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
