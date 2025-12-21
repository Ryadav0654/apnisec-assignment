import { Text, Button } from "@react-email/components";
import { BaseLayout } from "./components/BaseLayout";

export function WelcomeEmail({ name }: { name?: string }) {
  return (
    <BaseLayout title="Welcome to ApniSec 👋">
      <Text>
        Hi {name ?? "there"}, <br />
        Welcome to <strong>ApniSec</strong>! We’re excited to have you on board.
      </Text>

      <Text>
        You can now access your dashboard and start managing security issues
        like Cloud Security, Red Team Assessments, and VAPT.
      </Text>

      <Button
        href="https://your-app-url.vercel.app/dashboard"
        style={button}
      >
        Go to Dashboard
      </Button>
    </BaseLayout>
  );
}

const button = {
  backgroundColor: "#2563eb",
  color: "#ffffff",
  padding: "12px 16px",
  borderRadius: "6px",
  textDecoration: "none",
  marginTop: "16px",
};
