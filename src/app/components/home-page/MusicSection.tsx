import Image from "next/image";
import bg from "../../../assets/images/music-bg.jpg";
import { HeaderStyleComponent } from "./HeroSection";
import spotify from "@/assets/images/icons/spotify.png";
import youtube from "@/assets/images/icons/youtube.png";
// Direct import: from a server component, "antd" would ship the whole library.
import Empty from "antd/es/empty";

const MusicSection = () => {
  return (
    <section className="py-12 flex justify-center items-center relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <Image src={bg} alt="" sizes="100vw" className="w-full h-full object-cover" />
      </div>
      <div className="space-y-2 relative z-10">
        <HeaderStyleComponent variant="white" title="Music" />
        <p className="text-center text-white">
          Get all my albums and singles on Spotify and YouTube
        </p>
        <div>
          <Empty
            image="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
            styles={{
              //   image: { height: 60, },
              description: { color: "white" },
            }}
            className="flex justify-center flex-col items-center"
            description={"No Musics published"}
          />
        </div>
        <div className="flex items-center justify-center gap-4 mt-8">
          <a
            href="https://www.youtube.com/@AyodejiAnifowoseMusic"
            aria-label="Ayodeji Anifowose Music on YouTube"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image src={youtube} alt="" className="" />
          </a>
          <a
            href="https://open.spotify.com/artist/5MlFGqT2jAHgt9Zc95TImb/discography"
            aria-label="Ayodeji Anifowose on Spotify"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image src={spotify} alt="" className="" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default MusicSection;
