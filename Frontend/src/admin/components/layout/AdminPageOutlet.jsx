import { Suspense } from 'react';

function AdminPageOutlet({ children }) {
  return (
    <Suspense fallback={<div className="admin-page-loading" role="status">Loading admin page…</div>}>
      {children}
    </Suspense>
  );
}

export default AdminPageOutlet;
