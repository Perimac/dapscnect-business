'use client';

import { motion } from 'framer-motion';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const invoices = [
  { id: 'inv_001', amount: 'GH₵499.00', status: 'Paid', date: 'April 1, 2024' },
  { id: 'inv_002', amount: 'GH₵612.50', status: 'Paid', date: 'March 1, 2024' },
  { id: 'inv_003', amount: 'GH₵530.00', status: 'Past due', date: 'February 1, 2024' }
];

export function InvoiceList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Invoices</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {invoices.map((invoice, index) => (
          <motion.div
            key={invoice.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-100 p-4 text-sm dark:border-slate-800"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.05 }}
            whileHover={{ scale: 1.01 }}
          >
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">{invoice.id}</p>
              <p className="text-slate-500">{invoice.date}</p>
            </div>
            <p className="font-semibold">{invoice.amount}</p>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-200">
              {invoice.status}
            </span>
            <Button variant="ghost">Download PDF</Button>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
}
