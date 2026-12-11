import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  Folder,
  ImagePlus,
  Inbox,
  Mail,
  ShoppingBag,
  Tag,
} from 'lucide-react';
import type { EvidencePlaceholder, ProjectCaseStudy } from '../data/projects';
import './ProjectVisualPreview.css';

interface EvidenceImageProps {
  item: EvidencePlaceholder;
}

const EvidenceImageSlot: React.FC<EvidenceImageProps> = ({ item }) => {
  const [missing, setMissing] = useState(false);

  return (
    <div className="evidence-slot">
      <div className="evidence-slot__frame">
        {!missing ? (
          <img
            src={item.imagePath}
            alt={item.label}
            className="evidence-slot__img"
            onError={() => setMissing(true)}
          />
        ) : (
          <div className="evidence-slot__placeholder">
            <ImagePlus size={22} aria-hidden="true" />
            <strong>{item.label}</strong>
            <span>Placeholder for user-supplied screenshot</span>
            <code>{item.caption}</code>
          </div>
        )}
      </div>
    </div>
  );
};

interface ProjectVisualPreviewProps {
  project: ProjectCaseStudy;
  compact?: boolean;
}

export const ProjectVisualPreview: React.FC<ProjectVisualPreviewProps> = ({
  project,
  compact = false,
}) => {
  const renderMockup = () => {
    switch (project.visualType) {
      case 'spreadsheet':
        return (
          <div className="mockup mockup--sheet">
            <div className="mockup__bar">
              <FileSpreadsheet size={14} />
              <span>Fictional_Customer_Database_Sample.xlsx</span>
              <span className="mockup__pill">Filtered: Active</span>
            </div>
            <table className="mockup__table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Contact Name</th>
                  <th>Company (Sample)</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>C-104</td>
                  <td>Nadia Patel</td>
                  <td>Meadow &amp; Co.</td>
                  <td><span className="tag tag--ok">Verified</span></td>
                </tr>
                <tr>
                  <td>C-105</td>
                  <td>Daniel Brooks</td>
                  <td>Oakridge Studio</td>
                  <td><span className="tag tag--ok">Verified</span></td>
                </tr>
                <tr>
                  <td>C-106</td>
                  <td>Claire Bennett</td>
                  <td>Linen House Goods</td>
                  <td><span className="tag tag--warn">Follow-Up</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        );

      case 'gmail-evidence':
        return (
          <div className="mockup mockup--gmail">
            <div className="mockup__bar">
              <Mail size={14} />
              <span>Gmail Inbox Structure — Fictional Online Store</span>
              <span className="mockup__pill">4 Filters Active</span>
            </div>
            <div className="gmail-layout">
              <div className="gmail-sidebar">
                <div className="gmail-label gmail-label--active">
                  <Inbox size={12} /> Priority / Action
                </div>
                <div className="gmail-label">
                  <Tag size={12} /> Customer Enquiries
                </div>
                <div className="gmail-label">
                  <Tag size={12} /> Orders &amp; Shipping
                </div>
                <div className="gmail-label">
                  <Tag size={12} /> Invoices &amp; Admin
                </div>
              </div>
              <div className="gmail-threads">
                <div className="gmail-thread">
                  <strong>Order #4082 Address Update</strong>
                  <span className="tag tag--warn">Action Today</span>
                </div>
                <div className="gmail-thread">
                  <strong>Supplier Packing Slip — May</strong>
                  <span className="tag tag--ok">Auto-Labelled</span>
                </div>
                <div className="gmail-thread">
                  <strong>Delivery Timeframe Question</strong>
                  <span className="tag tag--neutral">Template Ready</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'letterhead-doc':
        return (
          <div className="mockup mockup--doc">
            <div className="doc-sheet">
              <div className="doc-sheet__header">
                <div>
                  <strong>HARBOR &amp; LOOM STUDIO</strong>
                  <small>Fictional Demonstration Letterhead</small>
                </div>
                <span>Suite 12 · Demo Street</span>
              </div>
              <div className="doc-sheet__body">
                <p className="doc-sheet__date">14 October 2026 · Client Welcome Letter</p>
                <p>Dear Valued Client,</p>
                <p>
                  Thank you for confirming your onboarding schedule. Attached is your welcome
                  checklist and key point-of-contact details for our upcoming administrative review.
                </p>
                <p className="doc-sheet__sign">Warm regards, Administration Support</p>
              </div>
            </div>
          </div>
        );

      case 'research-table':
        return (
          <div className="mockup mockup--sheet">
            <div className="mockup__bar">
              <span>Vendor_Comparison_Research.gsheet</span>
              <span className="mockup__pill">Sources Verified</span>
            </div>
            <table className="mockup__table">
              <thead>
                <tr>
                  <th>Option (Sample)</th>
                  <th>Key Feature</th>
                  <th>Starting Tier</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Tool Option A</td>
                  <td>Shared Team Inbox</td>
                  <td>Free / Basic</td>
                  <td>Official Site</td>
                </tr>
                <tr>
                  <td>Tool Option B</td>
                  <td>Booking Links + Sync</td>
                  <td>Free Tier</td>
                  <td>Pricing Page</td>
                </tr>
                <tr>
                  <td>Tool Option C</td>
                  <td>Cloud Folders &amp; Docs</td>
                  <td>Standard Plan</td>
                  <td>Help Docs</td>
                </tr>
              </tbody>
            </table>
          </div>
        );

      case 'enquiry-tracker':
        return (
          <div className="mockup mockup--sheet">
            <div className="mockup__bar">
              <span>Customer_Enquiry_Tracker (Planned Demo)</span>
              <span className="mockup__pill">In Development</span>
            </div>
            <table className="mockup__table">
              <thead>
                <tr>
                  <th>Ticket</th>
                  <th>Enquiry Type</th>
                  <th>Template Used</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#ENQ-01</td>
                  <td>Order Status Check</td>
                  <td>Shipping Update</td>
                  <td><span className="tag tag--ok">Resolved</span></td>
                </tr>
                <tr>
                  <td>#ENQ-02</td>
                  <td>Damaged Parcel Note</td>
                  <td>Complaint Ack.</td>
                  <td><span className="tag tag--warn">Follow-Up</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        );

      case 'calendly-schedule':
        return (
          <div className="mockup mockup--calendar">
            <div className="mockup__bar">
              <Calendar size={14} />
              <span>Calendly + Weekly Coordination View</span>
              <span className="mockup__pill">15-min Buffers</span>
            </div>
            <div className="cal-grid">
              <div className="cal-slot cal-slot--busy">
                <small>09:30 – 10:00</small>
                <strong>Discovery Call (Confirmed)</strong>
              </div>
              <div className="cal-slot cal-slot--buffer">
                <small>10:00 – 10:15</small>
                <span>Prep &amp; Notes Buffer</span>
              </div>
              <div className="cal-slot cal-slot--open">
                <small>11:00 – 11:30</small>
                <strong>Calendly Open Window</strong>
              </div>
              <div className="cal-slot cal-slot--busy">
                <small>14:00 – 15:00</small>
                <strong>Admin Focus Block</strong>
              </div>
            </div>
          </div>
        );

      case 'internal-crm':
        return (
          <div className="mockup mockup--sheet">
            <div className="mockup__bar">
              <span>Internal Company CRM (Fictional Sample)</span>
              <span className="mockup__pill">Not HubSpot</span>
            </div>
            <table className="mockup__table">
              <thead>
                <tr>
                  <th>Account (Fictional)</th>
                  <th>Contact</th>
                  <th>Stage</th>
                  <th>Next Follow-Up</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Willow Bakery Ltd</td>
                  <td>Hannah Reid</td>
                  <td><span className="tag tag--ok">Active</span></td>
                  <td>Tue · Send Quote</td>
                </tr>
                <tr>
                  <td>Northside Florals</td>
                  <td>Samira Khan</td>
                  <td><span className="tag tag--warn">Check-In</span></td>
                  <td>Thu · Call Back</td>
                </tr>
              </tbody>
            </table>
          </div>
        );

      case 'trello-files':
        return (
          <div className="mockup mockup--trello">
            <div className="trello-cols">
              <div className="trello-col">
                <span className="trello-col__title">To Do</span>
                <div className="trello-card">Format monthly invoice PDF</div>
                <div className="trello-card">Verify supplier contact sheet</div>
              </div>
              <div className="trello-col">
                <span className="trello-col__title">In Progress</span>
                <div className="trello-card">Organise Q3 Drive folders</div>
              </div>
              <div className="trello-col">
                <span className="trello-col__title">Done</span>
                <div className="trello-card trello-card--done">
                  <CheckCircle2 size={12} /> Naming convention guide
                </div>
              </div>
            </div>
            <div className="drive-tree">
              <span><Folder size={13} /> 01_Client_Admin</span>
              <span><Folder size={13} /> 02_Correspondence</span>
              <span><Folder size={13} /> 03_Spreadsheets</span>
            </div>
          </div>
        );

      case 'ecommerce-live':
        return (
          <div className="mockup mockup--ecom">
            <div className="mockup__bar">
              <ShoppingBag size={14} />
              <span>Academic E-commerce Platform</span>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mockup__live-link"
                >
                  Live Site <ExternalLink size={12} />
                </a>
              )}
            </div>
            <div className="ecom-flow">
              <div className="ecom-step">
                <strong>01. Catalogue &amp; Search</strong>
                <small>Product cards, images, descriptions, prices &amp; search</small>
              </div>
              <div className="ecom-step">
                <strong>02. Shopping Bag</strong>
                <small>Add to bag, review items &amp; adjust quantities</small>
              </div>
              <div className="ecom-step">
                <strong>03. Checkout Summary</strong>
                <small>Shipping info, payment display, shipping &amp; tax totals</small>
              </div>
            </div>
          </div>
        );

      case 'social-calendar':
        return (
          <div className="mockup mockup--sheet">
            <div className="mockup__bar">
              <span>7-Day Social Content Plan (In Development)</span>
              <span className="mockup__pill">Canva + Calendar</span>
            </div>
            <div className="social-days">
              <div className="social-day">
                <strong>Mon</strong>
                <span>Behind-the-Scenes</span>
              </div>
              <div className="social-day">
                <strong>Wed</strong>
                <span>Product Spotlight</span>
              </div>
              <div className="social-day">
                <strong>Fri</strong>
                <span>Customer FAQ Graphic</span>
              </div>
              <div className="social-day">
                <strong>Sun</strong>
                <span>Weekly Tip Carousel</span>
              </div>
            </div>
          </div>
        );

      case 'expense-sheet':
        return (
          <div className="mockup mockup--sheet">
            <div className="mockup__bar">
              <span>Monthly_Expenses_Sample (In Development)</span>
              <span className="mockup__pill">=SUMIF(B2:B10)</span>
            </div>
            <table className="mockup__table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Category (Sample)</th>
                  <th>Vendor</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>03 May</td>
                  <td>Software</td>
                  <td>Cloud Workspace</td>
                  <td>$18.00</td>
                </tr>
                <tr>
                  <td>09 May</td>
                  <td>Office Supplies</td>
                  <td>Stationery Co.</td>
                  <td>$34.50</td>
                </tr>
                <tr>
                  <td colSpan={3}><strong>Sample Monthly Total</strong></td>
                  <td><strong>$52.50</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        );

      case 'va-week-sim':
        return (
          <div className="mockup mockup--trello">
            <div className="mockup__bar">
              <span>One-Week General VA Simulation (In Development)</span>
            </div>
            <div className="sim-week">
              <span>Mon: Inbox &amp; Priorities</span>
              <span>Tue: Data Entry &amp; CRM</span>
              <span>Wed: Bookings &amp; Research</span>
              <span>Thu: Enquiries &amp; Docs</span>
              <span>Fri: File Audit &amp; Summary</span>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`visual-preview ${compact ? 'visual-preview--compact' : ''}`}>
      {renderMockup()}

      {!compact && project.evidencePlaceholders && project.evidencePlaceholders.length > 0 && (
        <div className="evidence-gallery">
          <div className="evidence-gallery__header">
            <h4>Project Screenshot Evidence</h4>
            <p>
              Drop your actual screenshots into <code>public/evidence/</code> using the filenames
              below to display them automatically.
            </p>
          </div>
          <div className="evidence-gallery__grid">
            {project.evidencePlaceholders.map((item) => (
              <EvidenceImageSlot key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
