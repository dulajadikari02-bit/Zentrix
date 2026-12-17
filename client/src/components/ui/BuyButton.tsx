import { ArrowRight } from "lucide-react";
import { CHECKOUT_PATH } from "@shared/site";
import { ButtonLink } from "./Button";

/** Every Buy button opens the checkout page. */
export function BuyButton({
  size = "lg",
  className,
  label = "Buy",
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}) {
  return (
    <ButtonLink to={CHECKOUT_PATH} size={size} className={className}>
      {label}
      <ArrowRight size={size === "sm" ? 16 : 18} aria-hidden="true" />
    </ButtonLink>
  );
}
