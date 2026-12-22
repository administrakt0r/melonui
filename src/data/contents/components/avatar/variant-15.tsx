import {
  Avatar,
  AvatarFallback,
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

const getInitials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => word.slice(0, 1))
    .join('');

const Avatar15 = () => {
  return (
    <div className="flex -space-x-2.5">
      {avatars.map((avatar) => (
        <Avatar
          key={avatar.name}
          className="ring-background size-12 shadow-sm ring-2"
        >
          <AvatarImage src={avatar.src} alt={avatar.name} />
          <AvatarFallback>{getInitials(avatar.name)}</AvatarFallback>
        </Avatar>
      ))}
    </div>
  );
};

export default Avatar15;
