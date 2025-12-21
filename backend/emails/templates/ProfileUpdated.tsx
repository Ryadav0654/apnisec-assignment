import { Text } from "@react-email/components";
import { BaseLayout } from "./components/BaseLayout";

export function ProfileUpdatedEmail() {
  return (
    <BaseLayout title="Profile Updated ✅">
      <Text>
        Your profile information has been successfully updated.
      </Text>

      <Text>
        If this wasn’t you, please contact support immediately.
      </Text>
    </BaseLayout>
  );
}
