import { AccountShell } from "@/components/account/account-shell";

export default function AccountMenuLayout({ children }: LayoutProps<"/tai-khoan">) {
  return <AccountShell>{children}</AccountShell>;
}
