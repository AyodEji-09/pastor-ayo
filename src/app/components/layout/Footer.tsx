import Image from "next/image";
import bg from "@/assets/images/footer-bg.jpg";
import logo from "@/assets/images/logo/logo3.png";
import Link from "next/link";
import { GoDot } from "react-icons/go";
import spotify from "@/assets/images/icons/spotify.png";
import youtube from "@/assets/images/icons/youtube.png";
import { FaFacebook, FaXTwitter } from "react-icons/fa6";
import { IoLogoInstagram } from "react-icons/io";

const Footer = () => {
  return (
    <footer className="relative p-8">
      <div className="absolute inset-0 bg-black/90 z-10"></div>
      <div className="absolute inset-0">
        <Image src={bg} alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="relative z-20">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 px-4">
            <div>
              <Image src={logo} alt="" className="w-3/5" />
            </div>
            <div className="grid sm:grid-cols-2 gap-16 text-white">
              <article>
                <h4 className="font-semibold text-secondary">Useful Links</h4>
                <div className="flex w-full">
                  <div className="w-1/5 h-0.5 bg-primary"></div>
                  <div className="w-4/5 h-0.5 bg-secondary"></div>
                </div>
                <div className="grid xl:grid-cols-2 gap-2 whitespace-nowrap">
                  <ul className="mt-4">
                    <LinkItem href="/" text="Home" />
                    <LinkItem href="/about" text="About Us" />
                    <LinkItem href="/bookings" text="Contact Us" />
                    <LinkItem href="/bookings" text="Bookings" />
                    <LinkItem href="/support" text="Support" />
                    <LinkItem href="/" text="Birthday Celebration" />
                  </ul>
                  <ul className="mt-4">
                    <LinkItem href="/events" text="Events" />
                    <LinkItem href="/ministry/music" text="Music Ministry" />
                    <LinkItem
                      href="/ministry/marriage"
                      text="Marriage Ministry"
                    />
                    <LinkItem href="/blogs" text="Blogs" />
                  </ul>
                </div>
              </article>
              <article>
                <h4 className="font-semibold text-secondary">Useful Links</h4>
                <div className="flex w-full">
                  <div className="w-1/5 h-0.5 bg-primary"></div>
                  <div className="w-4/5 h-0.5 bg-secondary"></div>
                </div>
                <ul className="mt-4">
                  <li className="flex items-center gap-2 my-2 text-gray-400 text-sm">
                    <GoDot />
                    Music Ministry
                  </li>
                  <li>
                    <div className="flex items-center gap-4">
                      <SocialLink
                        href="https://www.youtube.com/@AyodejiAnifowoseMusic"
                        label="Ayodeji Anifowose Music on YouTube"
                      >
                        <Image src={youtube} alt="" className="h-4 w-auto" />
                      </SocialLink>
                      <SocialLink
                        href="https://open.spotify.com/artist/5MlFGqT2jAHgt9Zc95TImb/discography"
                        label="Ayodeji Anifowose on Spotify"
                      >
                        <Image src={spotify} alt="" className="h-4 w-auto" />
                      </SocialLink>
                    </div>
                  </li>
                </ul>
                <ul className="mt-4">
                  <li className="flex items-center gap-2 my-2 text-gray-400 text-sm">
                    <GoDot />
                    Marriage Ministry
                  </li>
                  <li>
                    <div className="flex items-center gap-4">
                      <SocialLink
                        href="https://twitter.com/GFatherGHusband"
                        label="Great Father Great Husband on X"
                      >
                        <FaXTwitter className="h-4 w-auto" />
                      </SocialLink>
                      <SocialLink
                        href="https://youtube.com/@GreatFatherGreatHusband"
                        label="Great Father Great Husband on YouTube"
                      >
                        <Image src={youtube} alt="" className="h-4 w-auto" />
                      </SocialLink>
                      <SocialLink
                        href="https://www.facebook.com/greatfathergreathusband"
                        label="Great Father Great Husband on Facebook"
                      >
                        <FaFacebook className="h-4 w-auto text-blue-800" />
                      </SocialLink>
                      <SocialLink
                        href="https://instagram.com/gfather_ghusband"
                        label="Great Father Great Husband on Instagram"
                      >
                        <IoLogoInstagram className="h-4 w-auto" />
                      </SocialLink>
                    </div>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </div>
        <div className="container mx-auto text-center text-sm text-gray-500 mt-12">
          <p>
            Copyright © {new Date().getFullYear()} Ayodeji Anifowose. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

const LinkItem = ({ href, text }: { href: string; text: string }) => (
  <li className="flex items-center gap-2 my-2 text-gray-400 text-sm">
    <GoDot />
    <Link href={href} className="hover:text-secondary">
      {text}
    </Link>
  </li>
);

const SocialLink = ({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) => (
  <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);
