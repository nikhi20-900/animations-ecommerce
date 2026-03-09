import AdminSidebar from '@/components/admin/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-background pt-20">
            <AdminSidebar />
            <div className="lg:ml-64 px-4 md:px-8 pb-12">
                {children}
            </div>
        </div>
    );
}
