import { Box, Button, Container, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Link } from "react-router-dom";

export default function Privacy() {
  const { t } = useTranslation();
  return (
    <main>
      <Box sx={{ position: "relative", py: { xs: 12, md: 17 }, overflow: "hidden", background: "#ffffff" }}>
        <Box
          component="img"
          src="/images/about-lines.svg"
          alt=""
          sx={{
            position: "absolute",
            left: 0,
            bottom: 0,
            width: { xs: 170, md: 280 },
            opacity: 0.4,
            pointerEvents: "none",
          }}
        />
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <Typography sx={{ color: "var(--accent)", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", fontSize: "0.78rem", mb: 2 }}>
            {t('legal.legal')}
          </Typography>
          <Typography variant="h1" sx={{ fontSize: { xs: "2.5rem", sm: "3.8rem", md: "4.8rem" }, lineHeight: 1.03, mb: 2.2 }}>
            {t('legal.privacy')}
          </Typography>
          <Typography sx={{ color: "#475569", maxWidth: 760, mx: "auto", fontSize: { xs: "1rem", md: "1.12rem" }, lineHeight: 1.65 }}>
            {t('legal.privacyDescription')}
          </Typography>
        </Container>
      </Box>

      <Box sx={{ px: { xs: 2, md: 3 }, py: { xs: 3, md: 5 }, background: "#ffffff" }}>
        <Container maxWidth="lg">
          <Box sx={{ bgcolor: "#fff4ee", borderRadius: { xs: 4, md: 5 }, px: { xs: 2.5, md: 6 }, py: { xs: 4, md: 5 } }}>
            <Typography sx={{ fontWeight: 800, color: "#1a1a1a", mb: 1 }}>At a glance</Typography>
            <Box component="ul" sx={{ m: 0, pl: 2.5, color: "#3d3830", lineHeight: 1.8 }}>
              <Typography component="li">We use Vercel Web Analytics to understand website visits.</Typography>
              <Typography component="li">Browser storage remembers your privacy notice acknowledgement and language preference.</Typography>
              <Typography component="li">We collect data you submit through forms or direct contact.</Typography>
              <Typography component="li">Requests can be sent to info@guecyber.com.</Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 9, md: 13 }, background: "#ffffff" }}>
        <Container maxWidth="lg">
          <Box sx={{ p: { xs: 3, md: 5 }, border: "1px solid var(--border)", borderRadius: 4, boxShadow: "var(--shadow-sm)" }}>
            <Typography variant="h4" sx={{ mb: 2 }}>Who handles your information</Typography>
            <Typography sx={{ color: "var(--text-muted)", mb: 3 }}>
              GUE CYBER LIMITED, 1 McElwain Terrace, Newbridge, Co. Kildare, W12 C434, Ireland, is responsible for
              information collected through this website. Contact us at info@guecyber.com with privacy questions.
            </Typography>

            <Typography variant="h4" sx={{ mb: 2 }}>Information we collect</Typography>
            <Typography sx={{ color: "var(--text-muted)", mb: 3 }}>
              We collect personal information you choose to provide, including name, email address, organization details,
              service preferences, preferred meeting time, and message content submitted through our contact or assessment
              forms. Job applications may include contact details, a cover letter and a CV. Website usage information is
              also collected through analytics.
            </Typography>

            <Typography variant="h5" sx={{ mb: 1.2 }}>How we use your data</Typography>
            <Typography sx={{ color: "var(--text-muted)", mb: 3 }}>
              We use this information to respond to enquiries and applications, provide requested services,
              and support business operations.
            </Typography>

            <Typography variant="h5" sx={{ mb: 1.2 }}>Sharing and processors</Typography>
            <Typography sx={{ color: "var(--text-muted)", mb: 3 }}>
              We use Vercel for hosting and website analytics, Supabase for database and file storage, and email
              services to handle submissions. Where configured, EmailJS may also be used for application alerts.
            </Typography>

            <Typography variant="h5" sx={{ mb: 1.2 }}>Retention and rights</Typography>
            <Typography sx={{ color: "var(--text-muted)", mb: 3 }}>
              Retention is determined by the time needed to handle your enquiry or application, any ongoing relationship,
              and applicable legal obligations or claims. You can contact info@guecyber.com to request access, correction,
              deletion, restriction, or objection; portability and withdrawal of consent may also apply. You have the right
              to complain to the <a href="https://www.dataprotection.ie/">Irish Data Protection Commission</a> or another
              applicable supervisory authority.
            </Typography>

            <Typography variant="h5" sx={{ mb: 1.2 }}>Lawful basis</Typography>
            <Typography sx={{ color: "var(--text-muted)", mb: 3 }}>
              Depending on the purpose, processing may be based on legitimate interests in handling enquiries and
              recruitment, steps taken at your request before entering a contract, consent, or legal obligations. If
              required form information is not supplied, we may be unable to handle your request or application.
            </Typography>

            <Typography variant="h5" sx={{ mb: 1.2 }}>International operations</Typography>
            <Typography sx={{ color: "var(--text-muted)" }}>
              Our service providers may process information in different jurisdictions. Contact us for information
              about international processing and applicable safeguards.
            </Typography>
          </Box>
        </Container>
      </Box>

      <Box sx={{ px: { xs: 2, md: 3 }, py: { xs: 3, md: 4 }, background: "#ffffff" }}>
        <Container maxWidth="xl">
          <Box
            sx={{
              position: "relative",
              overflow: "hidden",
              maxWidth: { xs: "100%", lg: 1200 },
              mx: "auto",
              borderRadius: { xs: 4, md: 5 },
              bgcolor: "#1a1a1a",
              px: { xs: 3, md: 10 },
              py: { xs: 5.5, md: 8.5 },
            }}
          >
            <Typography variant="h2" sx={{ color: "#fff", fontSize: { xs: "2rem", md: "2.9rem" }, mb: 1.2, lineHeight: 1.1 }}>
              Questions about privacy?
            </Typography>
            <Typography sx={{ color: "rgba(226,232,240,0.84)", maxWidth: 760, mb: 3.2 }}>
              Contact our team for any privacy request, clarification, or compliance concern.
            </Typography>
            <Button
              component={Link}
              to="/contact"
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              sx={{
                bgcolor: "#bd3500",
                color: "#fff",
                borderRadius: 999,
                px: 3.8,
                py: 1.2,
                fontWeight: 800,
                textTransform: "none",
                "&:hover": { bgcolor: "#9d2c00" },
              }}
            >
              Contact us
            </Button>
          </Box>
        </Container>
      </Box>
    </main>
  );
}
