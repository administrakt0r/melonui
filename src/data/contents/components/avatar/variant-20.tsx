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

const overflowCount = 3;

const getInitials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => word.slice(0, 1))
    .join('');

const Avatar20 = () => {
  return (
    <TooltipProvider>
      <div className="bg-background border-border/70 w-fit flex items-center rounded-full border px-1.5 py-1 shadow-md">
        <div className="flex -space-x-2.5">
          {avatars.map((avatar) => (
            <Tooltip key={avatar.name}>
              <TooltipTrigger>
                <Avatar className="ring-background shadow-sm ring-2">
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
        <Tooltip>
          <TooltipTrigger>
            <span className="text-muted-foreground bg-muted/50 flex items-center justify-center rounded-full px-2.5 py-1 text-xs shadow-none">
              +{overflowCount}
            </span>
          </TooltipTrigger>
          <TooltipContent className="px-2 py-1 text-[11px]">
            More teammates
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
};

export default Avatar20;
