
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ExternalLink,
} from "lucide-react";

import BrandIcon from "../components/BrandIcon";
import { portfolio } from "../data/portfolio";


function Contact() {
  const { contact } = portfolio;

  const contactItems = [
    {
      title: "Email",
      value: contact.email,
      link: `mailto:${contact.email}`,
      icon: <Mail size={22} />,
    },
    {
      title: "Phone",
      value: contact.phoneDisplay,
      link: `tel:${contact.phone}`,
      icon: <Phone size={22} />,
    },
    {
      title: "LinkedIn",
      value: "linkedin.com/in/akashsp2003",
      link: contact.linkedin,
      icon: <BrandIcon name="linkedin" />,
    },
    {
      title: "GitHub",
      value: "github.com/AKASH-22203",
      link: contact.github,
      icon: <BrandIcon name="github" />,
    },
    {
      title: "Portfolio",
      value: "akash-22203.github.io/profile",
      link: contact.website,
      icon: <Globe size={22} />,
    },
  ];

  return (
    <div className="section-content">
      <header className="section-header">
        <h2>Contact Me</h2>
        <span className="section-underline"></span>
      </header>

      <p className="contact-intro">
        Interested in working together or have a question?
        Feel free to reach out. I'd be happy to connect!
      </p>

      <div className="contact-grid">
        {contactItems.map((item) => (
          <a
            href={item.link}
            key={item.title}
            className="contact-card"
            target={
              item.link.startsWith("http") ? "_blank" : undefined
            }
            rel={
              item.link.startsWith("http")
                ? "noopener noreferrer"
                : undefined
            }
          >
            <div className="contact-symbol">
              {item.icon}
            </div>

            <div className="contact-details">
              <h3>{item.title}</h3>
              <p>{item.value}</p>
            </div>

            <ExternalLink
              className="contact-external-icon"
              size={15}
            />
          </a>
        ))}

        <div className="contact-card contact-location">
          <div className="contact-symbol">
            <MapPin size={22} />
          </div>

          <div className="contact-details">
            <h3>Location</h3>
            <p>{contact.location}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
