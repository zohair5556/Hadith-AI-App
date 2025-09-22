import type { Category } from './types';
import { BookOpen, HandHeart, Heart, Lightbulb, Scale } from 'lucide-react';

export const categories: Category[] = [
  { slug: 'faith', name: 'Faith & Belief', icon: Heart },
  { slug: 'knowledge', name: 'Knowledge', icon: Lightbulb },
  { slug: 'prayer', name: 'Prayer & Worship', icon: BookOpen },
  { slug: 'charity', name: 'Charity & Manners', icon: HandHeart },
  { slug: 'justice', name: 'Justice & Law', icon: Scale },
];
