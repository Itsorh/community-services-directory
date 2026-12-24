import {
    Users,
    HandHeart,
    HeartPulse,
    CalendarDays,
    Palette,
    Bike,
    Baby,
    HeartHandshake,
    Stethoscope,
    Brain,
    LifeBuoy,
    Accessibility,
    House,
    BusFront,
    Wallet,
    KeyRound,
    MessagesSquare,
    GraduationCap,
    Handshake
} from 'lucide-react'

   // Category icons
    const iconMap = {
    Users,
    HandHeart,
    HeartPulse,
    CalendarDays,
    Palette,
    Bike,
    Baby,
    HeartHandshake,
    Stethoscope,
    Brain,
    LifeBuoy,
    Accessibility,
    House,
    BusFront,
    Wallet,
    KeyRound,
    MessagesSquare,
    GraduationCap,
    Handshake
    }

export default function CategoryIcon({ name }) {

        const Icon = iconMap [name]
    if (!Icon) {
        return null
    }

    return <Icon className="category-icon" aria-hidden="true" />
}
