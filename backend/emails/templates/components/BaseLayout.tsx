import {
    Html,
    Head,
    Body,
    Container,
    Section,
    Text,
    Hr,
  } from "@react-email/components";
  
  export function BaseLayout({
    title,
    children,
  }: {
    title: string;
    children: React.ReactNode;
  }) {
    return (
      <Html>
        <Head />
        <Body style={body}>
          <Container style={container}>
            <Section>
              <Text style={logo}>ApniSec</Text>
              <Text style={titleStyle}>{title}</Text>
              {children}
              <Hr style={hr} />
              <Text style={footer}>
                © {new Date().getFullYear()} ApniSec · Cybersecurity Simplified
              </Text>
            </Section>
          </Container>
        </Body>
      </Html>
    );
  }
  
  /* Styles */
  const body = {
    backgroundColor: "#0b1220",
    fontFamily: "Inter, Arial, sans-serif",
  };
  
  const container = {
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    padding: "32px",
    maxWidth: "480px",
  };
  
  const logo = {
    fontSize: "20px",
    fontWeight: "700",
    color: "#2563eb",
  };
  
  const titleStyle = {
    fontSize: "22px",
    fontWeight: "600",
    marginTop: "16px",
  };
  
  const hr = {
    margin: "24px 0",
  };
  
  const footer = {
    fontSize: "12px",
    color: "#6b7280",
  };
  