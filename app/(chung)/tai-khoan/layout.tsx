export default function AccountLayout({ children }: LayoutProps<"/tai-khoan">) {
  return <div className="page-top min-h-svh bg-ice pb-16 lg:pb-24"><div className="shell">{children}</div></div>;
}
