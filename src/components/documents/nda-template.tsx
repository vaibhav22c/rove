import { Document, Page, Text, View, StyleSheet, Font } from "@react-pdf/renderer";
import { formatPersonName } from "@/lib/document-format";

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
    paddingBottom: 70,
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
    flexDirection: "column" as const,
  },
  logoRow: {
    marginBottom: 8,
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
    letterSpacing: 1.2,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center" as const,
    marginBottom: 24,
    marginTop: 10,
    textTransform: "uppercase" as const,
    letterSpacing: 2,
  },
  date: {
    fontSize: 10,
    color: "#666",
    marginBottom: 20,
  },
  paragraph: {
    marginBottom: 12,
    textAlign: "justify" as const,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
  },
  listItem: {
    marginBottom: 6,
    paddingLeft: 16,
  },
  signatureSection: {
    marginTop: 40,
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
  },
  signatureBlock: {
    width: "45%",
  },
  signatureLine: {
    borderTopWidth: 1,
    borderTopColor: "#999",
    paddingTop: 8,
    marginTop: 50,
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
  footer: {
    position: "absolute" as const,
    bottom: 36,
    left: 50,
    right: 50,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    paddingTop: 10,
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
  },
  footerText: {
    fontSize: 8,
    color: "#999",
  },
});

interface NDAProps {
  candidateName: string;
  date: string;
}

export function NDATemplate({ candidateName, date }: NDAProps) {
  const displayName = formatPersonName(candidateName);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <Text style={styles.logo}>ROVE</Text>
          </View>
          <Text style={styles.subtitle}>DASHCAM TECHNOLOGIES PVT. LTD.</Text>
        </View>

        <Text style={styles.title}>Non-Disclosure Agreement</Text>

        <Text style={styles.date}>Effective Date: {date}</Text>

        <Text style={styles.paragraph}>
          This Non-Disclosure Agreement (the &quot;Agreement&quot;) is entered into by
          and between ROVE Dashcam Technologies Pvt. Ltd., a company incorporated under
          the laws of India, having its registered office at Bangalore, Karnataka
          (hereinafter referred to as the &quot;Company&quot;), and {displayName}{" "}
          (hereinafter referred to as the &quot;Recipient&quot;).
        </Text>

        <Text style={styles.sectionTitle}>1. Definition of Confidential Information</Text>
        <Text style={styles.paragraph}>
          &quot;Confidential Information&quot; means any and all non-public information,
          including but not limited to: trade secrets, proprietary data, technical
          specifications, product designs, business strategies, customer lists, financial
          data, marketing plans, source code, algorithms, research and development
          activities, and any other information disclosed by the Company to the Recipient,
          whether disclosed orally, in writing, electronically, or by inspection of
          tangible objects.
        </Text>

        <Text style={styles.sectionTitle}>2. Obligations of the Recipient</Text>
        <Text style={styles.paragraph}>The Recipient agrees to:</Text>
        <Text style={styles.listItem}>
          a) Hold all Confidential Information in strict confidence and not disclose it
          to any third party without prior written consent from the Company.
        </Text>
        <Text style={styles.listItem}>
          b) Use the Confidential Information solely for the purpose of performing duties
          as an employee or prospective employee of the Company.
        </Text>
        <Text style={styles.listItem}>
          c) Take all reasonable measures to protect the secrecy of the Confidential
          Information, using at least the same degree of care as for their own
          confidential information.
        </Text>
        <Text style={styles.listItem}>
          d) Promptly notify the Company if they become aware of any unauthorized use or
          disclosure of Confidential Information.
        </Text>

        <Text style={styles.sectionTitle}>3. Exclusions</Text>
        <Text style={styles.paragraph}>
          This Agreement does not apply to information that: (a) is or becomes publicly
          available through no fault of the Recipient; (b) was known to the Recipient
          prior to disclosure; (c) is independently developed by the Recipient without
          use of Confidential Information; or (d) is disclosed pursuant to a court order
          or legal requirement, provided the Recipient gives prompt notice to the Company.
        </Text>

        <Text style={styles.sectionTitle}>4. Return of Materials</Text>
        <Text style={styles.paragraph}>
          Upon termination of employment or upon request by the Company, the Recipient
          shall promptly return or destroy all Confidential Information in their
          possession, including all copies, notes, and derivative materials.
        </Text>

        <Text style={styles.sectionTitle}>5. Term</Text>
        <Text style={styles.paragraph}>
          This Agreement shall remain in effect for a period of two (2) years from the
          date of signing, or for the duration of employment plus one (1) year, whichever
          is longer.
        </Text>

        <Text style={styles.sectionTitle}>6. Governing Law</Text>
        <Text style={styles.paragraph}>
          This Agreement shall be governed by and construed in accordance with the laws
          of India. Any disputes arising out of this Agreement shall be subject to the
          exclusive jurisdiction of the courts of Bangalore, Karnataka.
        </Text>

        <View style={styles.signatureSection}>
          <View style={styles.signatureBlock}>
            <View style={styles.signatureLine}>
              <Text style={styles.signatureName}>ROVE Dashcam Technologies</Text>
              <Text style={styles.signatureTitle}>Authorized Signatory</Text>
            </View>
          </View>
          <View style={styles.signatureBlock}>
            <View style={styles.signatureLine}>
              <Text style={styles.signatureName}>{displayName}</Text>
              <Text style={styles.signatureTitle}>Recipient</Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>ROVE Dashcam Technologies Pvt. Ltd.</Text>
          <Text style={styles.footerText}>Confidential — Page 1 of 1</Text>
        </View>
      </Page>
    </Document>
  );
}
