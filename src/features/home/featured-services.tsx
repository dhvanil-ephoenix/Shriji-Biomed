import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Container, Grid } from "@/components/ui/container";
import { SERVICES } from "@/config/site";
import { ServiceCard } from "@/features/services/service-card";

const FEATURED = ["glp", "tox", "pde"] as const;

/**
 * The approved product row, carrying three featured services. Its top padding
 * (24px / 40px) is larger than the hero's bottom gap, keeping it below the fold
 * on the first screen.
 */
export function FeaturedServices({ showImages = true }: { showImages?: boolean }) {
  const services = FEATURED.map((id) => SERVICES.find((s) => s.id === id)!);

  return (
    <section className="pb-10 pt-6 lg:pb-14 lg:pt-10">
      <Container>
        <RevealGroup>
          <Grid>
            {services.map((service) => (
              <RevealItem key={service.id}>
                <ServiceCard service={service} showImage={showImages} />
              </RevealItem>
            ))}
          </Grid>
        </RevealGroup>
      </Container>
    </section>
  );
}
