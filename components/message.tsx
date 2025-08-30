import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarStatus,
} from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { getAvatarUrl, getAvatarAlt } from '@/lib/avatars';
import type { UIMessage } from 'ai';
import type { ComponentProps, HTMLAttributes } from 'react';
import { User, Bot } from 'lucide-react';

export type MessageProps = HTMLAttributes<HTMLDivElement> & {
  from: UIMessage['role'];
};

export const Message = ({ className, from, children, ...props }: MessageProps) => (
  <div
    className={cn(
      'group flex w-full gap-2 py-4',
      from === 'user' ? 'justify-end' : 'justify-start',
      className
    )}
    {...props}
  >
    {from === 'assistant' && (
      <MessageAvatar 
        from={from}
        className="flex-shrink-0"
      />
    )}
    <div className="max-w-[80%]">
      {children}
    </div>
    {from === 'user' && (
      <MessageAvatar 
        from={from}
        className="flex-shrink-0"
      />
    )}
  </div>
);

export type MessageContentProps = HTMLAttributes<HTMLDivElement> & {
  from?: UIMessage['role'];
};

export const MessageContent = ({
  children,
  className,
  from = 'assistant',
  ...props
}: MessageContentProps) => (
  <div
    className={cn(
      'flex flex-col gap-2 overflow-hidden rounded-lg px-4 py-3 text-sm',
      from === 'user' 
        ? 'bg-blue-500 text-white' 
        : 'bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-100',
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export type MessageAvatarProps = ComponentProps<typeof Avatar> & {
  from: UIMessage['role'];
  userId?: string;
};

export const MessageAvatar = ({
  from,
  userId,
  className,
  ...props
}: MessageAvatarProps) => {
  const avatarSrc = getAvatarUrl(from, userId);
  const avatarAlt = getAvatarAlt(from);

  return (
    <Avatar className={cn('size-8 ring-1 ring-border relative', className)} {...props}>
      <AvatarImage 
        src={avatarSrc} 
        alt={avatarAlt}
        className="object-cover"
      />
      <AvatarFallback className={from === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-600 text-white'}>
        {from === 'user' ? <User className="size-4" /> : <Bot className="size-4" />}
      </AvatarFallback>
      {from === 'assistant' && (
        <AvatarStatus 
          status="online" 
          className="h-2.5 w-2.5 border border-white"
        />
      )}
    </Avatar>
  );
};
