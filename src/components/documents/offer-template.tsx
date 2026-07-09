import { Document, Page, Text, View, StyleSheet, Font } from "@react-pdf/renderer";
import {
  formatLocation,
  formatPersonName,
  formatRoleTitle,
  formatSalary,
  formatStartDate,
} from "@/lib/document-format";

Font.register({
  family: "Helvetica",
  fonts: [
    { src: "Helvetica" },
    { src: "Helvetica-Bold", fontWeight: "bold" },
  ],
});

const styles = StyleSheet.create({
  page: {
    paddingTop: 50,
    paddingBottom: 10,
    paddingHorizontal: 50,
    fontFamily: "Helvetica",
    fontSize: 11,
    lineHeight: 1.5,
    color: "#1a1a1a",
  },
  header: {
    marginBottom: 24,
    borderBottomWidth: 2,
    borderBottomColor: "#1a1a1a",
    paddingBottom: 16,
  },
  logo: {
    fontSize: 26,
    fontWeight: "bold",
    letterSpacing: 3,
    color: "#1a1a1a",
  },
  subtitle: {
    fontSize: 9,
    color: "#666",
    marginTop: 8,
    letterSpacing: 1.2,
  },
  date: {
    fontSize: 10,
    color: "#666",
    marginBottom: 20,
  },
  greeting: {
    marginBottom: 14,
    fontSize: 11,
  },
  paragraph: {
    // marginBottom: 10,
    textAlign: "justify" as const,
  },
  detailsBox: {
    backgroundColor: "#f5f5f5",
    padding: 18,
    marginVertical: 14,
    borderLeftWidth: 3,
    borderLeftColor: "#1a1a1a",
  },
  detailRow: {
    flexDirection: "row" as const,
    marginBottom: 8,
    alignItems: "flex-start" as const,
  },
  detailLabel: {
    width: 130,
    fontWeight: "bold",
    fontSize: 10,
    color: "#444",
  },
  detailValue: {
    flex: 1,
    fontSize: 10,
    color: "#1a1a1a",
  },
  signatureSection: {
    // marginTop: 28,
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
  },
  signatureBlock: {
    width: "42%",
  },
  signatureSpace: {
    height: 36,
    marginBottom: 4,
  },
  signatureLine: {
    borderTopWidth: 1,
    borderTopColor: "#999",
    paddingTop: 6,
  },
  signatureName: {
    fontSize: 10,
    fontWeight: "bold",
  },
  signatureTitle: {
    fontSize: 9,
    color: "#666",
    marginTop: 2,
  },
  signatureDate: {
    fontSize: 9,
    color: "#666",
    marginTop: 10,
  },
  footer: {
    position: "absolute" as const,
    bottom: 36,
    left: 50,
    right: 50,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    paddingTop: 8,
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
  },
  footerText: {
    fontSize: 8,
    color: "#999",
  },
});

interface OfferLetterProps {
  candidateName: string;
  roleTitle: string;
  currency: string;
  salary: string;
  startDate: string;
  manager: string;
  location: string;
}

export function OfferLetterTemplate({
  candidateName,
  roleTitle,
  currency,
  salary,
  startDate,
  manager,
  location,
}: OfferLetterProps) {
  const displayName = formatPersonName(candidateName);
  const displayRole = formatRoleTitle(roleTitle);
  const displayManager = formatPersonName(manager);
  const displayLocation = formatLocation(location);
  const displayStartDate = formatStartDate(startDate);
  const displaySalary = formatSalary(salary, currency);

  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.logo}>ROVE</Text>
          <Text style={styles.subtitle}>DASHCAM TECHNOLOGIES PVT. LTD.</Text>
        </View>

        <Text style={styles.date}>{today}</Text>

        <Text style={styles.greeting}>Dear {displayName},</Text>

        <Text style={styles.paragraph}>
          We are delighted to extend this offer of employment for the position of{" "}
          {displayRole} at ROVE Dashcam Technologies. After careful consideration of your
          qualifications, experience, and the impression you made during our interview
          process, we believe you will be an excellent addition to our team.
        </Text>

        <Text style={styles.paragraph}>
          Please review the details of this offer below:
        </Text>

        <View style={styles.detailsBox} wrap={false}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Position</Text>
            <Text style={styles.detailValue}>{displayRole}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Compensation</Text>
            <Text style={styles.detailValue}>{displaySalary} per annum</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Start Date</Text>
            <Text style={styles.detailValue}>{displayStartDate}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Reporting Manager</Text>
            <Text style={styles.detailValue}>{displayManager}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Location</Text>
            <Text style={styles.detailValue}>{displayLocation}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Employment Type</Text>
            <Text style={styles.detailValue}>Full-time</Text>
          </View>
        </View>

        <Text style={styles.paragraph}>
          Your compensation will be subject to applicable tax deductions and statutory
          contributions as per the prevailing laws. Additional benefits including health
          insurance, paid time off, and professional development opportunities will be
          outlined in detail during your onboarding.
        </Text>

        <Text style={styles.paragraph}>
          This offer is contingent upon successful completion of background verification
          and reference checks. Please confirm your acceptance of this offer by signing
          below and returning a copy to us within 7 business days of receiving this letter.
        </Text>

        <Text style={styles.paragraph}>
          We are excited to welcome you to the ROVE team and look forward to the
          contributions you will bring. Should you have any questions, please do not
          hesitate to reach out to your hiring manager or our HR team.
        </Text>

        <View style={styles.signatureSection} wrap={false}>
          <View style={styles.signatureBlock}>
            <View style={styles.signatureSpace} />
            <View style={styles.signatureLine}>
              <Text style={styles.signatureName}>{displayManager}</Text>
              <Text style={styles.signatureTitle}>Hiring Manager, ROVE</Text>
              <Text style={styles.signatureDate}>Date</Text>
            </View>
          </View>
          <View style={styles.signatureBlock}>
            <View style={styles.signatureSpace} />
            <View style={styles.signatureLine}>
              <Text style={styles.signatureName}>{displayName}</Text>
              <Text style={styles.signatureTitle}>Candidate</Text>
              <Text style={styles.signatureDate}>Date</Text>
            </View>
          </View>
        </View>

        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>ROVE Dashcam Technologies Pvt. Ltd.</Text>
          <Text style={styles.footerText}>Confidential</Text>
        </View>
      </Page>
    </Document>
  );
}
