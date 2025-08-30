// Avatar management utilities
export interface AvatarConfig {
  user: string[];
  assistant: string[];
}

// Professional avatar images from Unsplash
export const AVATARS: AvatarConfig = {
  user: [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&h=150&fit=crop&crop=face',
  ],
  assistant: [
    // Robot/Astronaut character for AI health assistant
    '/avatars/assistant-robot.png', // Robot/Astronaut character
  ],
};

// Generate a consistent avatar index based on user ID or session
export function getAvatarIndex(role: 'user' | 'assistant', userId?: string): number {
  if (role === 'assistant') {
    // Assistant always uses the first avatar for consistency
    return 0;
  }
  
  // For users, generate a consistent index based on userId or use a default
  if (userId) {
    // Simple hash function to generate consistent index
    let hash = 0;
    for (let i = 0; i < userId.length; i++) {
      const char = userId.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash) % AVATARS.user.length;
  }
  
  // Default to first user avatar if no userId
  return 0;
}

// Get avatar URL for a specific role and user
export function getAvatarUrl(role: 'user' | 'assistant', userId?: string): string {
  const index = getAvatarIndex(role, userId);
  return AVATARS[role][index];
}

// Get avatar alt text
export function getAvatarAlt(role: 'user' | 'assistant'): string {
  return role === 'user' ? 'User' : 'AI Health Assistant';
}
