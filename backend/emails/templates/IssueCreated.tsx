import { Text } from "@react-email/components";
import { BaseLayout } from "./components/BaseLayout";

export function IssueCreatedEmail({
  type,
  title,
  description,
}: {
  type: string;
  title: string;
  description: string;
}) {
  return (
    <BaseLayout title="New Security Issue Created 🚨">
      <Text>
        A new <strong>{type}</strong> issue has been created with the following
        details:
      </Text>

      <Text>
        <strong>Title:</strong> {title}
      </Text>

      <Text>
        <strong>Description:</strong> {description}
      </Text>

      <Text>
        Our security team will review this issue shortly.
      </Text>
    </BaseLayout>
  );
}
