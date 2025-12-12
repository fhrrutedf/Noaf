import {Link} from '@/i18n/navigation';

export default function NotFound() {
  return (
    <div style={{padding: 24}}>
      <h1>404</h1>
      <p>Page not found.</p>
      <Link href="/">Go to dashboard</Link>
    </div>
  );
}
