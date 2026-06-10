import { Users } from 'lucide-react';
import DataTable from '@/components/DataTable';
import { initialData, columns } from '@/lib/data';

export default function TablePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-indigo-50 to-purple-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-700 to-purple-700 bg-clip-text text-transparent">
              Team Directory
            </h1>
          </div>
          <p className="text-gray-500 ml-14 text-sm">
            8 members &mdash; click column headers to sort
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Members', value: '8', color: 'from-indigo-500 to-indigo-600' },
            { label: 'Active', value: initialData.filter((d) => d.status === 'Active').length.toString(), color: 'from-emerald-500 to-emerald-600' },
            { label: 'Inactive', value: initialData.filter((d) => d.status === 'Inactive').length.toString(), color: 'from-red-400 to-red-500' },
            { label: 'Pending', value: initialData.filter((d) => d.status === 'Pending').length.toString(), color: 'from-amber-400 to-amber-500' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl overflow-hidden shadow-md"
            >
              <div className={`bg-gradient-to-r ${stat.color} px-5 py-4`}>
                <p className="text-white/80 text-xs font-medium uppercase tracking-wide">{stat.label}</p>
                <p className="text-white text-3xl font-bold mt-0.5">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <DataTable data={initialData} columns={columns} />

        {/* Footer */}
        <p className="text-center text-gray-400 text-xs mt-6">
          Showing all 8 records &bull; Sort by clicking any sortable column header
        </p>
      </div>
    </div>
  );
}
