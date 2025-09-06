import Hero from "@/components/homepage/Hero";
import ImageCarousel from "@/components/homepage/ImageCarousel";
import ThreePillars from "@/components/homepage/ThreePillars";
import CurrentProjects from "@/components/homepage/CurrentProjects";
import WaysToJoin from "@/components/homepage/WaysToJoin";
import JournalPreview from "@/components/homepage/JournalPreview";

import {
  ArrowRight,
  Users,
  Leaf,
  Map,
  Library,
  MapPin,
  MessageCircle,
  Hand,
  Home as HomeIcon,
} from "lucide-react";

export default function Home() {
  // 🔹 Hero Data
  const heroData = {
    backgroundImage: "/images/Hero.png",
    title: (
      <>
        Build places where people and{" "}
        <span className="text-royal-green">planet thrive</span>
      </>
    ),
    subtitle:
      "We're a practical network for resilient living—connecting people, places, and skills.",
    ctas: [
      {
        text: "Join the newsletter",
        href: "#newsletter",
        icon: <Users size={20} />,
      },
      { text: "Get involved", href: "/join", icon: <ArrowRight size={20} /> },
      { text: "Explore our work", href: "/our-work", icon: <Leaf size={20} /> },
    ],
    secondaryCTA: { text: "Learn more", href: "/about" },
  };

  // 🔹 Carousel Data
  const carouselData = {
    sectionTitle: "Community Highlights",
    sectionSubtitle:
      "Snapshots from workshops, trainings, and projects building resilience together.",
    slides: [
      {
        image: "/carousel/community.png",
        caption: "Community garden workshop in Portland",
        credit: "Photo by Sarah Chen",
      },
      {
        image: "/carousel/building.png",
        caption: "Natural building techniques demonstration",
        credit: "Photo by Marcus Rivera",
      },
      {
        image: "/carousel/energy.png",
        caption: "Renewable energy system installation",
        credit: "Photo by Alex Thompson",
      },
      {
        image: "/carousel/skill-sharing.png",
        caption: "Skill-sharing circle gathering",
        credit: "Photo by Jordan Kim",
      },
      {
        image: "/carousel/permaculture.png",
        caption: "Permaculture design planning session",
        credit: "Photo by Taylor Brown",
      },
      {
        image: "/carousel/youth.png",
        caption: "Youth leadership training program",
        credit: "Photo by Casey Wilson",
      },
      {
        image: "/carousel/local-food.png",
        caption: "Local food system mapping",
        credit: "Photo by Morgan Davis",
      },
      {
        image: "/carousel/resilience.png",
        caption: "Resilience planning workshop",
        credit: "Photo by River Martinez",
      },
    ],
  };

  // 🔹 Three Pillars Data
  const pillarsData = {
    sectionTitle: "What we do",
    sectionSubtitle:
      "We focus on three interconnected areas that create the foundation for thriving communities.",
    pillars: [
      {
        icon: <Users size={48} className="text-white" />,
        title: "Community",
        description:
          "Organizing and governance templates that help groups make decisions, manage resources, and build lasting relationships.",
        backgroundImage: "/threepillars/Community.png",
      },
      {
        icon: <Leaf size={48} className="text-white" />,
        title: "Land",
        description:
          "Regenerative design, building, and energy prototypes that demonstrate practical paths to ecological restoration.",
        backgroundImage: "/threepillars/Land.png",
      },
      {
        icon: <Library size={48} className="text-white" />,
        title: "Learning",
        description:
          "Skills development, courses, and field visits that transfer knowledge for resilient living practices.",
        backgroundImage: "/threepillars/Learning.png",
      },
    ],
  };

  // 🔹 Current Projects Data
  const projectsData = {
    sectionTitle: "Current projects",
    sectionSubtitle:
      "We're actively developing tools and resources to support resilient communities.",
    projects: [
      {
        icon: <Map size={32} className="text-white" />,
        title: "Network Map",
        description:
          "Interactive directory connecting people, projects, and places across bioregions.",
        status: "Active",
        backgroundImage: "/projects/network.png",
      },
      {
        icon: <Library size={32} className="text-white" />,
        title: "Skill-Share Library",
        description:
          "Curated collection of practical knowledge for sustainable community building.",
        status: "Beta",
        backgroundImage: "/projects/library.png",
      },
      {
        icon: <MapPin size={32} className="text-white" />,
        title: "Pilot Sites",
        description:
          "Demonstration projects testing regenerative practices in real communities.",
        status: "Growing",
        backgroundImage: "/projects/sites.png",
      },
    ],
    ctaLink: "/our-work",
    ctaText: "Learn more",
  };

  // 🔹 Ways to Join Data
  const waysData = {
    sectionTitle: "Ways to join",
    sectionSubtitle:
      "Whether you're just starting or ready to lead, there's a place for you in our network.",
    ways: [
      {
        icon: <MessageCircle size={32} className="text-white" />,
        title: "Connect",
        description:
          "Join our network and connect with like-minded people in your area.",
        action: "Find your circle",
        href: "/join",
        bgColor: "bg-royal-green",
      },
      {
        icon: <Hand size={32} className="text-white" />,
        title: "Contribute",
        description:
          "Share your skills, knowledge, and resources with the community.",
        action: "Start contributing",
        href: "/join",
        bgColor: "bg-velvet-purple",
      },
      {
        icon: <HomeIcon size={32} className="text-white" />,
        title: "Host a Circle",
        description:
          "Organize gatherings and workshops in your local community.",
        action: "Become a host",
        href: "/join",
        bgColor: "bg-gray-800",
      },
    ],
  };

  // 🔹 Journal Preview Data
  const journalData = {
    sectionTitle: "Latest from the Journal",
    sectionSubtitle: "Stories, insights, and updates from our network.",
    posts: [
      {
        category: "Community",
        title: "Building Consensus: Lessons from Rural Organizing",
        excerpt:
          "How small communities are developing new approaches to collective decision-making.",
        author: "Sarah Chen",
        date: "Dec 15, 2024",
        readTime: "5 min read",
      },
      {
        category: "Land",
        title: "Regenerative Energy Systems for Community Resilience",
        excerpt:
          "Practical approaches to local energy independence using renewable technologies.",
        author: "Marcus Rivera",
        date: "Dec 12, 2024",
        readTime: "8 min read",
      },
      {
        category: "Learning",
        title: "Skills for the Future: Traditional Knowledge Meets Innovation",
        excerpt:
          "How ancient wisdom and modern techniques combine for sustainable practices.",
        author: "Jordan Kim",
        date: "Dec 8, 2024",
        readTime: "6 min read",
      },
    ],
    cta: { text: "View all", link: "/journal" },
    mobileCta: { text: "View all articles", link: "/journal" },
    newsletter: {
      title: "Stay updated",
      description:
        "Get our weekly digest of community stories, practical guides, and upcoming gatherings.",
      placeholder: "Enter your email",
      button: "Subscribe",
    },
  };

  return (
    <>
      <Hero data={heroData} />
      <ImageCarousel data={carouselData} />
      <ThreePillars data={pillarsData} />
      <CurrentProjects data={projectsData} />
      <WaysToJoin data={waysData} />
      <JournalPreview data={journalData} />
    </>
  );
}
