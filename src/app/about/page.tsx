import Link from 'next/link';

import Image from '@/components/Image';
import LayoutWrapper from '@/components/LayoutWrapper';

import AboutImg from '@/assets/images/manganest_about.png';

const About = () => {
  return (
    <LayoutWrapper className="pb-14">
      <h1 className="mb-5">About Manganest</h1>
      <div className="mb-14 flex flex-col xl:mb-24 xl:flex-row">
        <Image
          src={AboutImg}
          alt="About Image"
          width={500}
          height={350}
          className="mb-12 xl:mr-5"
        />
        <div className="flex flex-col justify-center">
          <p className="mt-5 font-body text-base font-medium">
            Manganest is an ad-free manga reader built on the MangaDex API. I designed it in Figma
            and built it end to end. It was the first product I took from a blank canvas to a live
            URL.
          </p>
          <p className="mt-3 font-body text-base font-medium">
            ~{' '}
            <a
              href="https://sozokin.com"
              className="underline transition-colors hover:text-accent_tint"
            >
              {' '}
              @sozo_kin
            </a>
            , (Creator, Manganest)
          </p>
        </div>
      </div>

      <h2 className="mb-3 mt-14 text-2xl">The idea:</h2>
      <p className="font-body text-base font-medium">
        A reader that gets out of the way: no ads, no clutter, just the page. That meant a design
        system made from scratch, a reading view built for long sessions, and an interface that
        works on any screen from phone to desktop.
      </p>

      <h2 className="mb-3 mt-14 text-2xl">The build:</h2>
      <p className="font-body text-base font-medium">
        Next.js (App Router), React Server Components, TypeScript, Tailwind CSS, Radix/ShadCN and
        Framer Motion, deployed on Vercel.
      </p>

      <h2 className="mb-3 mt-14 text-2xl">Complete, as v1:</h2>
      <p className="font-body text-base font-medium">
        Manganest is a finished project. It does what it set out to do, and it stays live for anyone
        who wants to read.
      </p>

      <h2 className="mb-3 mt-14 text-2xl">Where it led:</h2>
      <p className="font-body text-base font-medium">
        Building Manganest is what made design the centre of my work. That thread continues in&nbsp;
        <a
          href="https://tenji.space"
          className="underline transition-colors hover:text-accent_tint"
        >
          tenji.space
        </a>
        , which presents manga the way an exhibition presents its objects.
      </p>

      {/* <h2 className="mb-3 mt-14 text-2xl">What&apos;s Coming Next?</h2>
      <p className="font-body text-base font-medium">
        In future updates, Manganest plans to support:
      </p>
      <ul className="mb-10 list-disc font-body text-base [&_li]:ml-5">
        <li>User login to save favorites and follow manga</li>
        <li>Personalized reading history</li>
        <li>Lightweight analytics to improve the experience</li>
        <li>Optional ad support to sustain the platform</li>
      </ul> */}

      <p className="font-body text-secondary_bg2">
        For legal and copyright information, view our full{' '}
        <Link
          href="/disclaimer"
          className="text-secondary_bg2 underline transition-colors hover:text-accent_tint"
        >
          disclaimer
        </Link>
        .
      </p>
    </LayoutWrapper>
  );
};

export default About;
