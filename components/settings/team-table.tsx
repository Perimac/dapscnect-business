import { Button } from '@/components/ui/button';

const team = [
  { id: '1', name: 'Sara Mensah', role: 'Institution admin', email: 'sara@acme.com', status: 'Active' },
  { id: '2', name: 'Kwame Boateng', role: 'Finance admin', email: 'kwame@acme.com', status: 'Active' },
  { id: '3', name: 'Linda Owusu', role: 'Institution user', email: 'linda@acme.com', status: 'Pending invite' }
];

export function TeamTable() {
  return (
    <div className="space-y-4 rounded-2xl border border-slate-100 p-5 dark:border-slate-800">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-lg font-semibold">Team members</p>
          <p className="text-sm text-slate-500">Manage invites and roles.</p>
        </div>
        <Button>Invite member</Button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-slate-500">
              <th className="pb-3">Name</th>
              <th className="pb-3">Role</th>
              <th className="pb-3">Email</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {team.map((member) => (
              <tr key={member.id}>
                <td className="py-3 font-medium">{member.name}</td>
                <td className="py-3">{member.role}</td>
                <td className="py-3 text-slate-500">{member.email}</td>
                <td className="py-3">{member.status}</td>
                <td className="py-3">
                  <Button size="sm" variant="outline">
                    Manage
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
