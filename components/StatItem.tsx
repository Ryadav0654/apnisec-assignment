import { cn } from "@/lib/utils";

interface StatItemProps {
    value: string;
    label: string;
    className?: string;
}

export function StatItem({ value, label, className }: StatItemProps) {
    return (
        <div className={cn("text-center p-4", className)}>
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
                {value}
            </div>
            <div className="text-sm md:text-base text-zinc-400 font-medium uppercase tracking-wider">
                {label}
            </div>
        </div>
    );
}
