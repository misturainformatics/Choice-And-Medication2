import Link from 'next/link'
import React from 'react'
import AdminPageMenu from '../components/admin-page-menu'

const SideEffectDashboard = () => {
  return (
    <div className=" bg-gray-50 min-h-screen">
      <AdminPageMenu
          subtitle="Manage Side Effects"
          title="Side Effect Hub"
          actionHref="/mistura-admin/side-effects/new"
          actionLabel="Add New"
        />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card: Side-Effect List */}
        <Link
          href="/mistura-admin/side-effects/list"
          className="block bg-white rounded-lg shadow hover:shadow-lg transition"
        >
          <div className="p-6">
            <h2 className="text-lg font-semibold mb-2">Side-Effect List</h2>
            <p className="text-sm text-gray-600">
              Browse, search and manage the full catalogue of side effects linked to medications.
            </p>
          </div>
        </Link>

        {/* Card: Frequency Mapping */}
        <Link
          href="/mistura-admin/side-effects/frequency"
          className="block bg-white rounded-lg shadow hover:shadow-lg transition"
        >
          <div className="p-6">
            <h2 className="text-lg font-semibold mb-2">Frequency Mapping</h2>
            <p className="text-sm text-gray-600">
              Assign and review how often each side effect occurs per medication.
            </p>
          </div>
        </Link>

        {/* Card: Severity */}
        <Link
          href="/mistura-admin/side-effects/severity"
          className="block bg-white rounded-lg shadow hover:shadow-lg transition"
        >
          <div className="p-6">
            <h2 className="text-lg font-semibold mb-2">Severity</h2>
            <p className="text-sm text-gray-600">
              Define severity levels for every side effect.
            </p>
          </div>
        </Link>

        {/* Card: Actions */}
        <Link
          href="/mistura-admin/side-effects/actions"
          className="block bg-white rounded-lg shadow hover:shadow-lg transition"
        >
          <div className="p-6">
            <h2 className="text-lg font-semibold mb-2">Actions</h2>
            <p className="text-sm text-gray-600">
              Set recommended actions to take when a side effect occurs.
            </p>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default SideEffectDashboard