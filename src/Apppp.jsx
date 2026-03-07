import './Apppp.css';
import profilePics from './assets/images/profile-pic.jpg';
import ProfileCard from './ProfileCard';
import Button from './Button';

function Apppp() {
  const users = [
    {
      id: 1,
      name: 'Alex',
      pic: profilePics,
      role: 'Frontend Dev',
      bio: 'Passionate about building beautiful user interfaces.',
    },

    {
      id: 2,
      name: 'Bello',
      pic: profilePics,
      role: 'Backend Dev',
      bio: 'Passionate about building beautiful user interfaces.',
    },

    {
      id: 3,
      name: 'Richard',
      pic: profilePics,
      role: 'DevOps',
      bio: 'Passionate about building beautiful user interfaces.',
    },
  ];

  return (
    <div>
      <Button>Load users</Button>
      {/* <ProfileCard userProfile={userProfile} /> */}

      {/* {users.map(function (user, ind) {
        return (
          <ProfileCard
            key={user.id}
            name={user.name}
            pic={user.pic}
            role={user.role}
            bio={user.bio}
          />
        );
      })} */}

      {users.map((user) => (
        <ProfileCard
          key={user.id}
          name={user.name}
          pic={user.pic}
          // role={user.role}
          // bio={user.bio}
          {...user}
        />
      ))}

      <Button>Click Me</Button>

      {/* <ProfileCard
        name={userProfile.name}
        pic={userProfile.pic}
        role={userProfile.role}
        bio={userProfile.bio}
      /> */}
    </div>
  );
}

export default Apppp;
