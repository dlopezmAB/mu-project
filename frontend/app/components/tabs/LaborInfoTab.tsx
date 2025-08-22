import ProfileCard from '../ProfileCard';

interface LaborInfoTabProps {
  userProfiles: any[];
}

export default function LaborInfoTab({ userProfiles }: LaborInfoTabProps) {
  return (
    <div className="space-y-6">
      {/* Información Laboral Detallada */}
      <ProfileCard profiles={userProfiles} showExpandButton={false} />
    </div>
  );
}
