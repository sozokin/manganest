import Link from 'next/link';

const Footer = () => (
  <div className="mt-auto flex w-screen justify-center bg-secondary_bg1 px-5 py-1">
    <p className="text-center font-body text-sm text-foreground_tint_30 xl:text-base">
      © 2025{' '}
      <Link
        href="https://sozokin.com"
        target="_blank"
        className="text-foreground_tint_30 underline transition-colors hover:text-accent"
      >
        @sozo_kin
      </Link>{' '}
      <span className="hidden text-foreground_tint_60 xl:inline">·</span> All rights reserved{' '}
      <span className="hidden text-foreground_tint_60 xl:inline">·</span>{' '}
      <br className="md:hidden" /> Powered by{' '}
      <Link
        href="https://mangadex.org"
        target="_blank"
        className="text-foreground_tint_30 underline transition-colors hover:text-accent"
      >
        MangaDex
      </Link>
    </p>
  </div>
);

export default Footer;
