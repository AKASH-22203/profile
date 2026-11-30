
import { useState } from "react";
import { portfolio } from "../data/portfolio";
import { imagePath, resumePath } from "../data/assets";
import BrandIcon from "./BrandIcon";

function Sidebar() {
  const [expanded, setExpanded] = useState(false);
  const { contact } = portfolio;

  return (
    <aside className={`sidebar ${expanded ? "expanded" : ""}`}>
      <div className="sidebar-profile">
        <img
          src={imagePath(portfolio.image)}
          alt={portfolio.name}
          className="profile-image"
        />

        <h1>{portfolio.name}</h1>
        <p className="profile-role">
          Software Engineer | Backend Developer | DevOps Enthusiast
        </p>

        <button
          className="sidebar-expand"
          onClick={() => setExpanded(!expanded)}
          aria-label="Toggle contact details"
        >
          <span>{expanded ? "⌃" : "⌄"}</span>
        </button>
      </div>

      <div className="sidebar-details">
        <div className="sidebar-divider" />

        <div className="sidebar-contact">
          <div className="sidebar-icon">✉</div>
          <div>
            <span>Email</span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>

        <div className="sidebar-contact">
          <div className="sidebar-icon">☎</div>
          <div>
            <span>Phone</span>
            <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
          </div>
        </div>

        <div className="sidebar-contact">
          <div className="sidebar-icon">
            <BrandIcon name="linkedin" size={20} />
          </div>
          <div>
            <span>LinkedIn</span>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              linkedin.com/in/akashsp2003
            </a>
          </div>
        </div>

        <div className="sidebar-contact">
          <div className="sidebar-icon">↗</div>
          <div>
            <span>Portfolio</span>
            <a href={contact.website} target="_blank" rel="noopener noreferrer">
              View Portfolio
            </a>
          </div>
        </div>

        <div className="sidebar-contact">
          <div className="sidebar-icon">
            <BrandIcon name="github" size={20} />
          </div>
          <div>
            <span>GitHub</span>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              github.com/AKASH-22203
            </a>
          </div>
        </div>

        <div className="sidebar-contact">
          <div className="sidebar-icon">⌖</div>
          <div>
            <span>Location</span>
            <p>{contact.location}</p>
          </div>
        </div>

        <a
          href={resumePath(portfolio.resume)}
          className="resume-download"
          download
        >
          ↓ Download Resume
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;
