import AppSidebar from "./AppSidebar";

export default function DashboardLayout({ connected, children }) {
  return (
    <div className="min-h-screen bg-[#080d18] text-slate-200">
      <AppSidebar connected={connected} />
      <main className="min-w-0 md:ml-64">{children}</main>
    </div>
  );
}