import Image from "next/image";

const socialIcons = [
  { label: "Facebook", src: "/icons/social/facebook_icon.svg" },
  { label: "Twitter", src: "/icons/social/twitter_icon.svg" },
  { label: "Instagram", src: "/icons/social/instagram_icon.svg" },
  { label: "YouTube", src: "/icons/social/youtube_icon.svg" },
  { label: "LinkedIn", src: "/icons/social/linkedin_icon.svg" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white px-6 py-4 mt-auto">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            {socialIcons.map((s) => (
              <div
                key={s.label}
                className="w-7 h-7 rounded-full  flex items-center justify-center overflow-hidden"
              >
                <Image src={s.src} alt={s.label} width={16} height={16} />
              </div>
            ))}
          </div>
            <Image
              src="/logo.svg"
              alt="UBA - United Bank for Africa"
              width={40}
              height={40}
              className="ml-2"
            />
        </div>

        <div className="text-[11px] text-[#c9c9c9] text-center md:text-right leading-relaxed">
          United Bank for Africa. Licensed by the Central Bank of Nigeria.{" "}
          <span className="mx-1">|</span>
          <a href="#" className="hover:text-white">Account Opening T&amp;C</a>
          <span className="mx-1">|</span>
          <a href="#" className="hover:text-white">Site Terms &amp; Conditions</a>
          <span className="mx-1">|</span>
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <span className="mx-1">|</span>
          © 2026. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}