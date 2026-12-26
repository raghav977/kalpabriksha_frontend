import { Clock } from 'lucide-react';
import type { TeamMember } from '@/lib/api';
import { getMediaUrl } from '@/utils/helper';

const groups = [
  { type: 'assistant', title: 'Assistants' },
  { type: 'intern', title: 'Interns' },
  { type: 'volunteer', title: 'Volunteers' },
] as const;

export function SupportingTeam({ members }: { members: TeamMember[] }) {
  return groups.map(({ type, title }) => {
    const groupMembers = members.filter((member) => member.memberType === type);
    if (groupMembers.length === 0) return null;

    return (
      <div key={type} className="mt-16 first:mt-0">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">{title}</h2>
          <div className="w-20 h-1 bg-yellow-400 mx-auto mt-4" />
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          {groupMembers.map((member) => (
            <div
              key={member.id}
              className="w-full sm:w-64 bg-white rounded-2xl shadow-lg border border-slate-100 p-6 text-center"
            >
              {member.image ? (
                <img
                  src={getMediaUrl(member.image)}
                  alt={member.name}
                  className="w-28 h-28 mx-auto mb-4 rounded-full object-cover"
                />
              ) : (
                <div className="w-28 h-28 mx-auto mb-4 rounded-full flex items-center justify-center bg-slate-800 text-4xl font-bold text-white/40">
                  {member.name.charAt(0)}
                </div>
              )}
              <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
              {member.duration && (
                <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-yellow-600 font-medium">
                  <Clock className="w-4 h-4 shrink-0" />
                  {member.duration}
                </p>
              )}
              {member.bio && <p className="mt-3 text-sm text-slate-600 whitespace-pre-line">{member.bio}</p>}
            </div>
          ))}
        </div>
      </div>
    );
  });
}
