import { Link } from "react-router-dom";
import { WORKSHOPS } from "../content/company";
import { Colleges, ConsultCta, PageHero, Related, Rule, Section, SignupButton } from "../Components/blocks";

export default function Training() {
  return (
    <div className="page">
      <PageHero
        tone="labs"
        kicker="Labs & Training"
        title="Hands-on cybersecurity workshops for colleges and teams"
        lead="Ethical hacking workshops for engineering and polytechnic colleges, and secure-coding training for development teams. Students attack real vulnerable labs, not slides, and the content comes from our client engagements."
      >
        <SignupButton kind="training">Bring a workshop to your college →</SignupButton>
        <a className="ul" href="#companies">
          Training for companies
        </a>
      </PageHero>

      <div className="facts">
        <div className="wrap">
          <dl>
            <div>
              <dt>600+</dt>
              <dd>Students trained</dd>
            </div>
            <div>
              <dt>9</dt>
              <dd>Partner colleges</dd>
            </div>
            <div>
              <dt>3</dt>
              <dd>States: Tamil Nadu, Kerala, Andhra Pradesh</dd>
            </div>
          </dl>
        </div>
      </div>

      <Section id="workshops" title={<>Workshops we <span className="o">run</span></>}>
        <div className="need two-col">
          {WORKSHOPS.map(([title, text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <section id="colleges" className="tone-labs">
        <div className="wrap">
          <div className="narrow">
            <Rule />
            <h2 className="h2s big">
              For <span className="o">colleges</span>
            </h2>
            <p>
              A hands-on workshop on your campus. Students leave having found and exploited real vulnerabilities themselves. We also run faculty development programmes, so the labs can continue in class.
            </p>
            <h3 className="sub-h">Our 9 partner colleges</h3>
            <Colleges />
            <div className="ctas">
              <SignupButton kind="training">Book a workshop →</SignupButton>
            </div>
          </div>
        </div>
      </section>

      <Section
        id="companies"
        title={<>For <span className="o">companies</span></>}
        lead="Secure-coding training for your developers, built around the flaws behind the OWASP Top 10."
      >
        <div className="ctas spaced">
          <SignupButton kind="training">Ask about training for your team →</SignupButton>
        </div>
      </Section>

      <Section
        id="students"
        title={<>For <span className="o">students</span></>}
        lead="Want to hear when the next open workshop or bootcamp is announced? Join the list at the bottom of this page, or ask your college's training and placement cell to get in touch."
      >
        <div className="ctas spaced">
          <a className="pill" href="#newsletter">
            Join the list →
          </a>
        </div>
      </Section>

      <ConsultCta
        title="Bring Labs & Training to your campus or team"
        text="Tell us who the training is for and roughly how many people. We reply within one working day."
      >
        <SignupButton kind="training">Send a training enquiry →</SignupButton>
        <Link className="ul" to="/contact/">
          Or contact us
        </Link>
      </ConsultCta>

      <Related
        links={[
          ["/services/vapt/", "VAPT services", "The client work our labs come from"],
          ["/vapt-services-coimbatore/", "Coimbatore", "Three partner colleges, office opening soon"],
          ["/about/", "About XecureOne", "Products, services and training"],
        ]}
      />
    </div>
  );
}
