import { ArrowRight, LucideIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    href?: string;
    className?: string;
}

export function ServiceCard({ title, description, icon: Icon, href = "#", className }: ServiceCardProps) {
    return (
        <div className={cn(
            "group relative p-6 rounded-xl glass-card transition-all duration-300 hover:-translate-y-1",
            className
        )}>
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="h-5 w-5 text-brand-blue" />
            </div>

            <div className="mb-4 inline-flex p-3 rounded-lg bg-brand-blue/10 text-brand-blue group-hover:text-brand-purple group-hover:bg-brand-purple/10 transition-colors">
                <Icon className="h-6 w-6" />
            </div>

            <h3 className="text-xl font-bold mb-2 text-white group-hover:text-brand-blue transition-colors">
                {title}
            </h3>

            <p className="text-zinc-400 text-sm mb-4 line-clamp-3">
                {description}
            </p>

            <Link href={href} className="inline-flex items-center text-sm font-medium text-brand-blue hover:text-brand-purple transition-colors">
                Learn More <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
        </div>
    );
}
