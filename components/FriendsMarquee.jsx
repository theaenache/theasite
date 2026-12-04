'use client';

const friends = [
  { name: 'Cam',     href: 'https://cameron-lee.com',                        icon: '/friends/cam.gif' },
  { name: 'Camden',  href: 'https://www.camdenmho.com/',                      icon: '/friends/camden.gif' },
  { name: 'Bobby',   href: 'https://bobbyyf.github.io/',                      icon: '/friends/bobby.gif' },
  { name: 'Francis', href: 'https://francissanb.github.io/',                  icon: '/friends/francis.png' },
  { name: 'Jason',   href: 'https://jasonheflinger.com/',                     icon: '/friends/jason.gif' },
  { name: 'Jia',     href: 'https://jia-s-personal-portfolio.vercel.app/',    icon: '/friends/jia.png' },
  { name: 'Justin',  href: 'https://neonetizen.net/',                         icon: '/friends/justin.png' },
  { name: 'Noelle',  href: 'https://www.noelledaunch.com/',                         icon: '/friends/noelle.png' },
];

const doubled = [...friends, ...friends];

export default function FriendsMarquee() {
  return (
    <div style={{
      position: 'relative', zIndex: 51,
      width: '100%',
      background: 'linear-gradient(rgba(84,22,29,0.03), rgba(84,22,29,0.03)), var(--cream)',
      padding: '18px 0',
      overflow: 'hidden',
    }}>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          align-items: center;
          gap: 40px;
          width: max-content;
          animation: marquee 28s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
        .friend-item {
          display: flex;
          align-items: center;
          opacity: 0.65;
          transition: opacity 0.2s ease;
          cursor: pointer;
          text-decoration: none;
        }
        .friend-item:hover {
          opacity: 1;
        }
        .friend-item img {
          display: block;
          height: 36px;
          width: auto;
          object-fit: cover;
          border: 0.5px solid rgba(84,22,29,0.2);
        }
      `}</style>

      <div className="marquee-track">
        {doubled.map((friend, i) => (
          <a
            key={i}
            href={friend.href}
            target="_blank"
            rel="noopener noreferrer"
            className="friend-item"
            title={friend.name}
          >
            <img src={friend.icon} alt={friend.name} />
          </a>
        ))}
      </div>
    </div>
  );
}