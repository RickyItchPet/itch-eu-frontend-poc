import { redirect } from "next/navigation";

export default function SignupEntryPoint() {
  redirect("signup/step-1");
}
