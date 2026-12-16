import { Users, HandHeart, HeartPulse, CalendarDays } from 'lucide-react'
export const categories = [
  {
    id:'children-and-families',
    label: 'Children and families',
    href: '/services?category=children-and-families',
    Icon: Users,
  },
  {
    id:'adult-services',
    label: 'Adult services',
    href: '/services?category=adult-services',
    Icon: HandHeart,
  },
  {
    id:'health-and-wellbeing',
    label: 'Health and wellbeing',
    href: '/services?category=health-and-wellbeing',
    Icon: HeartPulse,
  },
  {
    id:'community-activities',
    label: 'Community activities',
    href: '/services?category=community-activities',
    Icon: CalendarDays,
  },
]