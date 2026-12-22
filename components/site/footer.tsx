import { Mail } from "lucide-react";
import { InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { BLENDN_URL, PITCH_URL } from "@/lib/site";
import { Brand } from "./brand";

const GROUPS: [string, [string, string][]][] = [
  ["Company", [["About", "#about"], ["Team", "#team"], ["FAQ", "#faq"], ["Contact", "#contact"], ["Investors", PITCH_URL]]],
  ["Blend’n", [["blendn.app", BLENDN_URL], ["For organizers", "https://organizers.blendn.app"], ["Organizer dashboard", "https://dashboard.blendn.app"], ["API docs", "https://api.blendn.app/api-docs"]]],
  ["Legal", [["Privacy", "https://www.blendn.app/privacy"], ["Terms", "https://www.blendn.app/terms"], ["Community guidelines", "https://www.blendn.app/community-guidelines"]]],
];

// Two of the pictures are the same: a handle beside them says whose each is.
const SOCIAL: [string, string, React.ComponentType<{ className?: string }>, string?][] = [
  ["https://www.linkedin.com/company/matrix-social-labs/", "Matrix Social Labs on LinkedIn", LinkedInIcon],
  ["https://www.instagram.com/matrix.social.labs/", "Matrix Social Labs on Instagram", InstagramIcon, "matrix.social.labs"],
  ["https://www.instagram.com/blendn.social/", "Blend’n on Instagram", InstagramIcon, "blendn.social"],
  ["mailto:contact@matrixsociallabs.com", "Email Matrix Social Labs", Mail],
];

/** `home`: see `SiteNav`. */
export function SiteFooter({ home = "" }: { home?: string }) {
  return (
    <footer className="bg-night pt-18 pb-8 text-body text-night-text">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="min-w-0">
            <Brand home={home} />
            <p className="mt-4 max-w-[22rem] text-quiet">A Bengaluru company building social discovery for the real world.</p>
            <ul role="list" className="mt-6 flex flex-wrap gap-3">
              {SOCIAL.map(([href, label, Icon, handle]) => (
                <li key={label} className="max-w-full">
                  <a href={href} aria-label={handle ? `${handle}, ${label}` : label} className={`link-icon ${handle ? "h-auto min-h-11 w-auto grid-flow-col gap-2 px-4 text-small wrap-anywhere" : ""}`}>
                    <Icon className="h-4 w-4" />
                    {handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))] gap-x-6 gap-y-8">
            {GROUPS.map(([title, links]) => (
              <div key={title}>
                <h2 className="font-bold">{title}</h2>
                <ul role="list">
                  {links.map(([label, href]) => (
                    <li key={label}>
                      <a href={href.startsWith("#") ? home + href : href} className="link-alone text-quiet hover:text-night-text">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-12 grid max-w-[62rem] gap-2 text-legal text-quiet">
          <p>
            © {new Date().getFullYear()} Matryx Social Labs Private Limited · CIN U62099KA2025PTC211108 · Registered office: No 12, 11th Cross, near Kittur Rani
            Chennamma Road, Bendre Nagar, Banashankari 2nd Stage, Bangalore South, Bengaluru, Karnataka 560070, India · Brand name: Matrix Social Labs
          </p>
          {/* Who made the map's data (ODbL, OpenFreeMap, OpenMapTiles): the one credit on a page, so all three names stay, as links. */}
          <p>
            Map:{" "}
            <a className="link" href="https://openfreemap.org">
              OpenFreeMap
            </a>{" "}
            ©{" "}
            <a className="link" href="https://www.openmaptiles.org/">
              OpenMapTiles
            </a>{" "}
            ©{" "}
            <a className="link" href="https://www.openstreetmap.org/copyright">
              OpenStreetMap
            </a>{" "}
            contributors
          </p>
        </div>
      </div>
    </footer>
  );
}
