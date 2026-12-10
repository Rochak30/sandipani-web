import Link from 'next/link';
import { PageShell } from '@/components/site-chrome';

export default function NotFound() {
  return (
    <PageShell title="This page isn’t here" intro={<p>The link may be old or mistyped.</p>}>
      <div className="mt-8">
        <Link href="/" className="btn-primary inline-flex min-h-14 items-center px-7 text-[17px] font-bold">
          Go to the home page
        </Link>
      </div>
    </PageShell>
  );
}
