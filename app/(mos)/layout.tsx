import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

export default function MosLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header variant="mos" />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
