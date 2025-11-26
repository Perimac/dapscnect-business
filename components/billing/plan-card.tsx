'use client';

import { motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface PlanCardProps {
  name: string;
  price: string;
  quota: string;
  features: string[];
  highlight?: boolean;
}

export function PlanCard({ name, price, quota, features, highlight }: PlanCardProps) {
  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <Card className={cn('h-full', highlight ? 'border-brand shadow-lg' : undefined)}>
        <CardHeader>
          <CardTitle>{name}</CardTitle>
          <CardDescription>{quota}</CardDescription>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{price}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <ul className="space-y-2 text-sm text-slate-500">
            {features.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                {feature}
              </li>
            ))}
          </ul>
          <Button className="w-full" variant={highlight ? 'default' : 'outline'}>
            {highlight ? 'Upgrade now' : 'Choose plan'}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
