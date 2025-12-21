import { Text, Button } from "@react-email/components";
import { BaseLayout } from "./components/BaseLayout";

export function PasswordResetEmail({
  resetLink,
}: {
  resetLink: string;
}) {
  return (
    <BaseLayout title="Reset Your Password 🔐">
      <Text>
        We received a request to reset your password. Click the button below to
        set a new password.
      </Text>

      <Button href={resetLink} style={button}>
        Reset Password
      </Button>

      <Text>
        If you didn’t request this, you can safely ignore this email.
      </Text>
    </BaseLayout>
  );
}

const button = {
  backgroundColor: "#dc2626",
  color: "#ffffff",
  padding: "12px 16px",
  borderRadius: "6px",
  textDecoration: "none",
  marginTop: "16px",
};
