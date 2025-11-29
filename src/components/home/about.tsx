import { AnimatedSection } from "@/components/shared/animated-section";

export default function About() {
    return (
        <AnimatedSection>
            <div className="container text-center">
                <h2 className="font-headline text-3xl font-bold md:text-4xl">
                    One Company. Three Pillars of Excellence.
                </h2>
                <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
                    XFUSE is a digital powerhouse unifying three specialized departments to offer a comprehensive suite of services. From crafting stunning websites with XFUSE Studio, to creating impactful marketing campaigns with XFUSE Marketing, and revolutionizing recruitment with CVEEEZ, we are your all-in-one partner for digital growth and innovation.
                </p>
            </div>
        </AnimatedSection>
    )
}
