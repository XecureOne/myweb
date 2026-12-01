import { Link } from "react-router-dom";
import { PageHero, Related } from "../Components/blocks";

export default function NotFound() {
  return (
    <div className="page">
      <PageHero
        kicker="404"
        title="Page not found"
        lead="This page doesn't exist or has moved. Try one of the pages below, or get in touch and we'll point you to the right place."
      >
        <Link className="pill" to="/">
          Go to the home page →
        </Link>
        <Link className="ul" to="/contact/">
          Contact us
        </Link>
      </PageHero>
      <Related
        links={[
          ["/services/vapt/", "VAPT services", "Web, mobile, API, network and cloud"],
          ["/products/vaptpal/", "VaptPal", "Vulnerability prioritisation"],
          ["/training/", "Labs & Training", "Workshops for colleges and teams"],
        ]}
      />
    </div>
  );
}
