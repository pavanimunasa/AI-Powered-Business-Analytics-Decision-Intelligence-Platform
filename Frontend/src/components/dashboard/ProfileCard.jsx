import { BsCalendar3, BsEnvelope } from 'react-icons/bs';
import Card from '../common/Card/Card';
import { USER_PROFILE_DATA } from './dashboardData';
import './ProfileCard.css';

function ProfileCard() {
  return (
    <Card className="profile-card">
      <div className="profile-card-top">
        <div className="profile-avatar" aria-hidden="true">
          {USER_PROFILE_DATA.initials}
        </div>
        <div className="profile-identity">
          <h3 className="profile-name">{USER_PROFILE_DATA.name}</h3>
          <span className="profile-role-badge">{USER_PROFILE_DATA.role}</span>
        </div>
      </div>

      <div className="profile-details">
        <div className="profile-detail-row">
          <BsEnvelope className="profile-detail-icon" aria-hidden="true" />
          <span>{USER_PROFILE_DATA.email}</span>
        </div>
        <div className="profile-detail-row">
          <BsCalendar3 className="profile-detail-icon" aria-hidden="true" />
          <span>Member Since {USER_PROFILE_DATA.memberSince}</span>
        </div>
      </div>
    </Card>
  );
}

export default ProfileCard;
