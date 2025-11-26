import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva('inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold transition-colors', {
  variants: {
    variant: {
      default: 'bg-slate-900 text-white dark:bg-white dark:text-slate-900',
      success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200',
      warning: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-100',
      destructive: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-100',
      outline: 'border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200'
    }
  },
  defaultVariants: {
    variant: 'default'
  }
});

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
