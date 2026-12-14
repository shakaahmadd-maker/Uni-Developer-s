import {
  CalendarCheck,
  ClipboardList,
  Clock,
  HandHeart,
  Heart,
  HeartHandshake,
  Shield,
  ShieldCheck,
  Sparkles,
  Sun,
  Utensils,
} from 'lucide-react';
import { CareService, TrustPillar } from '../data/careData';

export function ServiceIcon({
  name,
  className = 'w-6 h-6',
}: {
  name: CareService['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'heart-handshake':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className={className} aria-hidden="true" />;
    case 'hand-heart':
      return <HandHeart className={className} aria-hidden="true" />;
    case 'calendar-check':
      return <CalendarCheck className={className} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'sun':
      return <Sun className={className} aria-hidden="true" />;
  }
}

export function PillarIcon({
  name,
  className = 'w-6 h-6',
}: {
  name: TrustPillar['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'heart':
      return <Heart className={className} aria-hidden="true" />;
    case 'shield':
      return <Shield className={className} aria-hidden="true" />;
    case 'clock':
      return <Clock className={className} aria-hidden="true" />;
    case 'clipboard-list':
      return <ClipboardList className={className} aria-hidden="true" />;
  }
}
