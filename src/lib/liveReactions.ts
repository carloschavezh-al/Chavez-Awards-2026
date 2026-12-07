import type { ReactionType } from '../types';

export interface ReactionOption {
  type: ReactionType;
  emoji: string;
  label: string;
}

export const LIVE_REACTION_OPTIONS: ReactionOption[] = [
  { type: 'clap', emoji: '👏', label: 'Aplausos' },
  { type: 'heart', emoji: '❤️', label: 'Me encanta' },
  { type: 'angry', emoji: '😠', label: 'Molesto' },
  { type: 'nervous', emoji: '😰', label: 'Nervioso' },
  { type: 'party', emoji: '🎉', label: '¡Fiesta!' },
];

export function getReactionOption(type: ReactionType): ReactionOption {
  return (
    LIVE_REACTION_OPTIONS.find((item) => item.type === type) ?? LIVE_REACTION_OPTIONS[0]
  );
}
