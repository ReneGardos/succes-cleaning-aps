import AdminNav from "@/components/admin-nav"
import "./admin-theme.css"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-frame">
      <AdminNav />
      <div className="adm-content">{children}</div>
    </div>
  )
}
