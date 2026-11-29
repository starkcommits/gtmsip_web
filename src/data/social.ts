import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  XIcon,
} from "../components/icons";

export interface SocialChannel {
  id: "facebook" | "instagram" | "linkedin" | "x";
  name: string;
  href: string;
  label: string;
  icon: typeof InstagramIcon;
}

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: "facebook",
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61596823227903",
    label: "Follow GTMSip on Facebook",
    icon: FacebookIcon,
  },
  {
    id: "instagram",
    name: "Instagram",
    href: "https://www.instagram.com/gtmsip/?hl=en",
    label: "Follow GTMSip on Instagram",
    icon: InstagramIcon,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/gtmsip/posts/?viewAsMember=true",
    label: "Connect with GTMSip on LinkedIn",
    icon: LinkedinIcon,
  },
  {
    id: "x",
    name: "X (Twitter)",
    href: "https://x.com/gtmsip",
    label: "Follow GTMSip on X",
    icon: XIcon,
  },
];
