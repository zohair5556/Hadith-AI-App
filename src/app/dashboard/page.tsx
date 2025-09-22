'use client';

import {Header} from '@/components/header';
import {hadiths} from '@/lib/hadith-data';
import {categories} from '@/lib/categories';
import {narrators} from '@/lib/narrators';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useMemo } from 'react';

export default function DashboardPage() {

    const hadithCountByCategory = useMemo(() => {
        return categories.map(cat => ({
            name: cat.name,
            count: hadiths.filter(h => h.categorySlug === cat.slug).length
        }));
    }, []);

    const hadithCountByNarrator = useMemo(() => {
        const counts = narrators.map(narrator => ({
            name: narrator.name,
            count: hadiths.filter(h => h.narrator === narrator.name).length
        })).sort((a,b) => b.count - a.count).slice(0, 10); // Top 10 narrators
        return counts;
    }, []);

    const PIE_COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF'];


  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <section className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-2">
              Hadith Collection Dashboard
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Visual insights into your collection of prophetic traditions.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Hadiths by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={hadithCountByCategory} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                        {
                            hadithCountByCategory.map((entry, index) => <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />)
                        }
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top 10 Narrators by Hadith Count</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={hadithCountByNarrator} layout="vertical" margin={{ top: 5, right: 30, left: 50, bottom: 5 }}>
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={100} />
                    <Tooltip cursor={{fill: 'hsl(var(--muted))'}}/>
                    <Bar dataKey="count" fill="hsl(var(--primary))" barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
