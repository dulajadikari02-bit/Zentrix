import { PulseLine } from "@/components/brand/PulseLine";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/layout";

export default function NotFoundPage() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="glow-azure pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative text-center">
        <p className="label-caps text-accent">Error 404</p>
        <h1 className="mt-4 text-[40px] font-bold sm:text-[56px]">No pulse on this page.</h1>
        <p className="mx-auto mt-4 max-w-md text-[17px] text-text-2">
          The page you are looking for does not exist or has moved.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink to="/">Back to home</ButtonLink>
          <ButtonLink to="/docs" variant="ghost">
            Read the docs
          </ButtonLink>
        </div>
      </Container>
      <PulseLine height={60} className="relative mt-16" amplitude={0.15} speed={90} baseOpacity={0.2} />
    </section>
  );
}
