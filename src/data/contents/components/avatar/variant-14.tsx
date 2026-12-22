import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@/components/base-ui/avatar';

type Profile = {
  name: string;
  src: string;
};
const avatars: readonly Profile[] = [
  {
    src: '/media/avatar-ben.svg',
    name: 'Mark',
  },
  {
    src: '/media/avatar-olivia.svg',
    name: 'Olivia',
  },
  {
    src: '/media/placeholder-preview.svg',
    name: 'Josh',
  },
  {
    src: '/media/avatar-emma.svg',
    name: 'Emma',
  },
] as const;

const overflowCount = 6;

const getInitials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => word.slice(0, 1))
    .join('');

const Avatar14 = () => {
  return (
    <AvatarGroup>
      {avatars.map((avatar) => (
        <Avatar key={avatar.name}>
          <AvatarImage src={avatar.src} alt={avatar.name} />
          <AvatarFallback className="text-xs">
            {getInitials(avatar.name)}
          </AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount className="text-xs">+{overflowCount}</AvatarGroupCount>
    </AvatarGroup>
  );
};

export default Avatar14;
