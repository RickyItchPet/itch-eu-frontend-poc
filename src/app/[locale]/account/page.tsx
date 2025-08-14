import { redirect } from "next/navigation";

export default function SignupEntryPoint() {
  redirect("account/sign-in");
}
