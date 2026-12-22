export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  /** Path inside /public (e.g. "/certificates/my-cert.png") or external image URL */
  image?: string;
  /** Direct link to the certificate image, PDF (e.g. "/certificates/my-cert.pdf"), or verification page */
  certificateUrl: string;
  /** Optional hint for preview styling when no preview image is provided */
  fileType?: "image" | "pdf" | "link";
}

/**
 * Centralized list of certifications displayed in the Certifications section.
 *
 * Leave this array empty to show the "Certificates coming soon" placeholder.
 * To add a certificate:
 *  - Place local image/PDF files inside /public/certificates/
 *  - Append an entry below following the Certification interface.
 *
 * Example (image certificate):
 * {
 *   id: "example-image-cert",
 *   title: "Certificate Title",
 *   issuer: "Issuing Organization",
 *   issueDate: "Month YYYY",
 *   credentialId: "OPTIONAL-ID-1234",
 *   image: "/certificates/example.png",
 *   certificateUrl: "/certificates/example.png",
 *   fileType: "image",
 * }
 *
 * Example (PDF certificate):
 * {
 *   id: "example-pdf-cert",
 *   title: "Certificate Title",
 *   issuer: "Issuing Organization",
 *   issueDate: "Month YYYY",
 *   certificateUrl: "/certificates/example.pdf",
 *   fileType: "pdf",
 * }
 */
export const certifications: Certification[] = [
  {
    id: "cisco-intro-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    issueDate: "14 Oct 2026",
    image: "/certificates/thumb-cybersecurity.jpg",
    certificateUrl: "/certificates/introduction-to-cybersecurity.pdf",
    fileType: "pdf",
  },
  {
    id: "cisco-intro-data-science",
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    issueDate: "13 Oct 2026",
    image: "/certificates/thumb-data-science.jpg",
    certificateUrl: "/certificates/introduction-to-data-science.pdf",
    fileType: "pdf",
  },
  {
    id: "cisco-intro-modern-ai",
    title: "Introduction to Modern AI",
    issuer: "Cisco Networking Academy",
    issueDate: "10 Oct 2026",
    image: "/certificates/thumb-modern-ai.jpg",
    certificateUrl: "/certificates/introduction-to-modern-ai.pdf",
    fileType: "pdf",
  },
  {
    id: "cisco-python-essentials-1",
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy · Python Institute",
    issueDate: "10 Oct 2026",
    image: "/certificates/thumb-python-essentials.jpg",
    certificateUrl: "/certificates/python-essentials-1.pdf",
    fileType: "pdf",
  },
];
