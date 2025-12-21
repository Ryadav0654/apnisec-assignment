import { Resend } from "resend";
import { WelcomeEmail } from "../emails/templates/WelcomeEmail";
import { IssueCreatedEmail } from "../emails/templates/IssueCreated";
import { PasswordResetEmail } from "../emails/templates/PasswordReset";
import { ProfileUpdatedEmail } from "../emails/templates/ProfileUpdated";

export class EmailService {
  private resend: Resend;

  constructor() {
    this.resend = new Resend(process.env.RESEND_API_KEY!);
  }

  async sendWelcomeEmail(email: string, name?: string) {
    await this.resend.emails.send({
      from: "ApniSec <noreply@apnisec.com>",
      to: email,
      subject: "Welcome to ApniSec",
      react: WelcomeEmail({ name }),
    });
  }

  async sendIssueCreatedEmail(
    email: string,
    issue: {
      type: string;
      title: string;
      description: string;
    }
  ) {
    await this.resend.emails.send({
      from: "ApniSec <alerts@apnisec.com>",
      to: email,
      subject: "New Security Issue Created",
      react: IssueCreatedEmail(issue),
    });
  }

  async sendPasswordResetEmail(email: string, resetLink: string) {
    await this.resend.emails.send({
      from: "ApniSec <security@apnisec.com>",
      to: email,
      subject: "Reset Your Password",
      react: PasswordResetEmail({ resetLink }),
    });
  }

  async sendProfileUpdatedEmail(email: string) {
    await this.resend.emails.send({
      from: "ApniSec <security@apnisec.com>",
      to: email,
      subject: "Profile Updated",
      react: ProfileUpdatedEmail(),
    });
  }
}
