"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TeamCardEleven from '@/components/sections/team/TeamCardEleven';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="small"
        sizing="largeSmallSizeLargeTitles"
        background="none"
        cardStyle="outline"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Stickers",
          id: "products",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Stickery"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Stickers That Tell Your Story"
      description="High-quality, durable, and uniquely designed stickers to express yourself. From laptop covers to scrapbooks, find the perfect design for every surface."
      imageSrc="http://img.b2bpic.net/free-vector/pride-day-labels-collection_23-2148185586.jpg?_wi=1"
      showBlur={true}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-vector/colourful-happy-holi-banners_23-2147538937.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-vector/flat-jungle-birthday-party-labels-collection_23-2149334895.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-vector/hand-drawn-groovy-psychedelic-banners_23-2149095542.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-vector/gradient-holi-labels-collection_23-2149274964.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-woman-shopping_23-2147652127.jpg",
          alt: "Customer 5",
        },
      ]}
      avatarText="Join 50,000+ happy sticker lovers"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Waterproof & Durable",
          description: "Rain, spills, or sunlight - our vinyl stickers hold up in any condition.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-perforated-fabric_23-2149894560.jpg",
        },
        {
          title: "Eco-Friendly Material",
          description: "Printed on sustainable paper with non-toxic, biodegradable inks.",
          imageSrc: "http://img.b2bpic.net/free-photo/recycled-brown-paper_1409-1341.jpg",
        },
        {
          title: "Precision Die-Cut",
          description: "Each sticker is cut with perfect edge-to-edge accuracy.",
          imageSrc: "http://img.b2bpic.net/free-photo/circle-kaleidoscope-magnetic-metallic-shaving-design-white-backdrop_23-2148263555.jpg",
        },
      ]}
      title="Why Choose Our Stickers?"
      description="We use premium materials and precision printing to ensure every sticker looks great and lasts long."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Originals",
          name: "Floral Dreams",
          price: "$3.50",
          rating: 5,
          reviewCount: "128",
          imageSrc: "http://img.b2bpic.net/free-photo/cute-panda-bear-holding-watermelon_23-2152008613.jpg",
        },
        {
          id: "p2",
          brand: "Modern",
          name: "Abstract Shapes",
          price: "$3.00",
          rating: 4,
          reviewCount: "95",
          imageSrc: "http://img.b2bpic.net/free-vector/naive-psychedelic-stickers-colorful-illustration_52683-66218.jpg",
        },
        {
          id: "p3",
          brand: "Fun",
          name: "Kawaii Pets",
          price: "$4.00",
          rating: 5,
          reviewCount: "210",
          imageSrc: "http://img.b2bpic.net/free-vector/friends-stickers-collection-with-tomomi-cat_23-2150533845.jpg",
        },
        {
          id: "p4",
          brand: "Words",
          name: "Inspiring Quote",
          price: "$2.50",
          rating: 5,
          reviewCount: "88",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=kmo0dv",
        },
        {
          id: "p5",
          brand: "Retro",
          name: "Vintage Pop",
          price: "$3.75",
          rating: 4,
          reviewCount: "150",
          imageSrc: "http://img.b2bpic.net/free-vector/coloured-vintage-labels_1126-19.jpg",
        },
        {
          id: "p6",
          brand: "Travel",
          name: "Mountain Peaks",
          price: "$4.25",
          rating: 5,
          reviewCount: "112",
          imageSrc: "http://img.b2bpic.net/free-vector/naive-jungle-stickers_23-2149394338.jpg",
        },
      ]}
      title="Our Sticker Collection"
      description="Explore our curated designs and find your new favorite."
    />
  </div>

  <div id="about" data-section="about">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "50,000+",
          title: "Happy Customers",
          description: "Stickers shared globally.",
          imageSrc: "http://img.b2bpic.net/free-photo/customer-evaluation-feedback-smiley-emoticons_53876-125543.jpg",
        },
        {
          id: "m2",
          value: "100%",
          title: "Sustainable",
          description: "Completely plastic-free shipping.",
          imageSrc: "http://img.b2bpic.net/free-photo/recycle-symbol-3d-icon_460848-7999.jpg",
        },
        {
          id: "m3",
          value: "4.9/5",
          title: "Rating",
          description: "Over 10,000 verified reviews.",
          imageSrc: "http://img.b2bpic.net/free-vector/flat-star-rating-collection_23-2147729415.jpg",
        },
      ]}
      title="Our Impact"
      description="See why sticker lovers trust Stickery."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      groups={[
        {
          id: "team-g1",
          groupTitle: "Creative Team",
          members: [
            {
              id: "m1",
              title: "Elena Rossi",
              subtitle: "Lead Designer",
              detail: "Obsessed with floral aesthetics.",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-creating-home-office_329181-18126.jpg",
            },
            {
              id: "m2",
              title: "Mark Chen",
              subtitle: "Founder",
              detail: "Sticker enthusiast turned maker.",
              imageSrc: "http://img.b2bpic.net/free-photo/company-worker-browsing-internet-research-project-using-computer-create-business-report-with-charts-data-analyzing-network-information-web-presentation-handheld-shot_482257-50935.jpg",
            },
            {
              id: "m3",
              title: "Sarah Lee",
              subtitle: "Operations Lead",
              detail: "Ensuring quality in every pack.",
              imageSrc: "http://img.b2bpic.net/free-photo/young-cobbler-glasses-is-working-shoe-sole-his-dark-workplace_613910-12936.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-vector/pride-day-labels-collection_23-2148185586.jpg?_wi=2",
          imageAlt: "creative designer workspace photo",
        },
      ]}
      title="Meet the Makers"
      description="Behind every design is a team of artists and dreamers."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Alice Wong",
          handle: "@alice_craft",
          testimonial: "Amazing quality and vibrant colors!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-with-paper-bags_23-2147669698.jpg",
        },
        {
          id: "t2",
          name: "Ben Smith",
          handle: "@ben_stickers",
          testimonial: "These stickers transformed my laptop.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-beautiful-girl-wearing-brown-sweater-with-christmas-glasses-holding-points-toy-isolated-blue-wall_141793-102796.jpg",
        },
        {
          id: "t3",
          name: "Clara Davis",
          handle: "@clara_designs",
          testimonial: "Fast shipping and great service.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-young-man_158595-298.jpg",
        },
        {
          id: "t4",
          name: "David Kim",
          handle: "@david_stud",
          testimonial: "Durable and beautiful, truly worth it.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-craftswoman-looking-camera-while-working_23-2148188348.jpg",
        },
        {
          id: "t5",
          name: "Eva Lopez",
          handle: "@eva_l",
          testimonial: "Absolutely love the unique designs.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-indoor-portrait-lovable-charming-business-lady-with-collected-hair-wearing-dark-jacket-headphones-is-working-laptop-modern-stylish-light-office_291650-2481.jpg",
        },
      ]}
      showRating={true}
      title="Loved by You"
      description="Hear what our community says."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "Are these waterproof?",
          content: "Yes, our vinyl stickers are fully waterproof and weather-resistant.",
        },
        {
          id: "f2",
          title: "What's the shipping time?",
          content: "Typically 3-5 business days within the US.",
        },
        {
          id: "f3",
          title: "Can I request custom designs?",
          content: "We offer custom design services for bulk orders. Contact us!",
        },
      ]}
      title="Common Questions"
      description="Everything you need to know about our products."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Stay Updated"
      title="Join Our Newsletter"
      description="Get exclusive drops and design inspiration straight to your inbox."
      imageSrc="http://img.b2bpic.net/free-photo/sticky-note-with-writing-stationery_23-2147846323.jpg"
      mediaAnimation="slide-up"
      mediaPosition="right"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Stickery"
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "All Stickers",
              href: "#products",
            },
            {
              label: "New Arrivals",
              href: "#",
            },
            {
              label: "Sale",
              href: "#",
            },
          ],
        },
        {
          title: "About",
          items: [
            {
              label: "Our Story",
              href: "#about",
            },
            {
              label: " Sustainability",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQs",
              href: "#faq",
            },
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Shipping",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
