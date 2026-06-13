import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import { ComponentRenderer } from '@/app/components/ComponentRenderer'; // Import มาใช้

export default async function SitePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const { data: site, error } = await supabase
    .from('user_sites')
    .select('*')
    .eq('site_slug', slug)
    .single();

  if (error || !site) {
    notFound();
  }

  return (
    <div style={{ backgroundColor: site.settings?.backgroundColor || '#ffffff', minHeight: '100vh', padding: '20px' }}>
      <main className="max-w-md mx-auto flex flex-col gap-4">
        {site.components?.map((comp: any, index: number) => (
          <ComponentRenderer key={comp.id || index} comp={comp} index={index} />
        ))}
      </main>
    </div>
  );
}