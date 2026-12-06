import Link from 'next/link';
import Icon from '@/components/Icon';

export const metadata = {
  title: { absolute: 'DigitaLizard | Page Not Found (404)' },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="not-found__code" aria-hidden="true">4<span><Icon name="tv" /></span>4</p>
      <h1>This channel is not in the line-up</h1>
      <p className="lead">The address may be old or mistyped. Tune back in from one of these pages.</p>
      <div className="btn-row btn-row--center" style={{ marginTop: 28 }}>
        <Link href="/" className="btn btn--primary">DigitaLizard home <Icon name="arrow" /></Link>
        <Link href="/pricing/" className="btn btn--secondary">Pricing</Link>
        <Link href="/support/" className="btn btn--ghost">Support centre</Link>
      </div>
    </section>
  );
}
