import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/base-ui/avatar';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/base-ui/tooltip';

type Profile = {
  name: string;
  src: string;
};

const avatars: readonly Profile[] = [
  {
    src: '/media/assets/wm_ben.png',
    name: 'Mark',
  },
  {
    src: '/media/assets/wm_olivia.png',
    name: 'Olivia',
  },
  {
    src: '/media/assets/wm_josh.png',
    name: 'Josh',
  },
  {
    src: '/media/assets/wm_emma.png',
    name: 'Emma',
  },
] as const;

const getInitials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => word.slice(0, 1))
    .join('');

const Avatar18 = () => {
  return (
    <TooltipProvider>
      <div className="group flex">
        {avatars.map((avatar) => (
          <Tooltip key={avatar.name}>
            <TooltipTrigger className="-ml-2 transition-[margin] duration-300 ease-in-out group-hover:ml-1 first:ml-0">
              <Avatar className="ring-background ring-2 transition-all duration-300 ease-in-out">
                <AvatarImage src={avatar.src} alt={avatar.name} />
                <AvatarFallback className="text-xs">
                  {getInitials(avatar.name)}
                </AvatarFallback>
              </Avatar>
            </TooltipTrigger>
            <TooltipContent className="px-2 py-1 text-[11px]">
              {avatar.name}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
};

export default Avatar18;
